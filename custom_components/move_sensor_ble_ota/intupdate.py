"""v1.35: обновление самой интеграции — со штатным переключателем «Создать резервную копию».

Окно обновления Marketplace (встроенный в HA магазин) бэкап не предлагает: его сущность не умеет
UpdateEntityFeature.BACKUP. Эта сущность — то же обновление, но с бэкапом, как у ядра и аддонов:
перед установкой HA делает резервную копию с настройками автоматических бэкапов (Настройки → Система →
Резервные копии), затем ставит версию тем же вызовом, что и Marketplace. Сущность Marketplace выключаем,
чтобы обновление не висело дважды; удалите интеграцию — включим обратно.
Без Marketplace (или если его внутренности поменялись) сущность недоступна, а Marketplace — как раньше.
"""
from __future__ import annotations

from datetime import timedelta
import logging
import time

from homeassistant.components import persistent_notification
from homeassistant.components.update import UpdateEntity, UpdateEntityFeature
from homeassistant.core import HomeAssistant, callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.event import async_track_time_interval
from homeassistant.helpers.storage import Store

from .const import DOMAIN

_LOGGER = logging.getLogger(__name__)

REPO = "daimonkor/move-sensor-ble-ota"
UNIQUE_ID = f"{DOMAIN}_integration_update"
_FLAG = f"{DOMAIN}_intupdate_added"
NOTIFY_ID = f"{DOMAIN}_restart_after_update"
SCAN_INTERVAL = timedelta(minutes=5)


def marketplace_repo(hass: HomeAssistant):
    """Запись нашего репозитория в Marketplace или None."""
    try:
        entries = hass.config_entries.async_loaded_entries("marketplace")
        return entries[0].runtime_data.repositories.get_by_full_name(REPO) if entries else None
    except Exception:  # noqa: BLE001 — внутренности Marketplace могут поменяться
        return None


def marketplace_entity_id(hass: HomeAssistant) -> str | None:
    repo = marketplace_repo(hass)
    if repo is None:
        return None
    try:
        return er.async_get(hass).async_get_entity_id("update", "marketplace", str(repo.data.id))
    except Exception:  # noqa: BLE001
        return None


def own_entity_id(hass: HomeAssistant) -> str | None:
    return er.async_get(hass).async_get_entity_id("update", DOMAIN, UNIQUE_ID)


def hide_marketplace_entity(hass: HomeAssistant, hide: bool) -> None:
    """Выключить (hide) или вернуть сущность обновления Marketplace. Выключенную пользователем не трогаем."""
    eid = marketplace_entity_id(hass)
    if eid is None:
        return
    reg = er.async_get(hass)
    ent = reg.async_get(eid)
    if ent is None:
        return
    if hide and ent.disabled_by is None:
        reg.async_update_entity(eid, disabled_by=er.RegistryEntryDisabler.INTEGRATION)
        _LOGGER.info("Marketplace update entity %s disabled: %s offers the same update with a backup",
                     eid, own_entity_id(hass))
    elif not hide and ent.disabled_by is er.RegistryEntryDisabler.INTEGRATION:
        reg.async_update_entity(eid, disabled_by=None)


def claim(hass: HomeAssistant) -> bool:
    """Только одна такая сущность на все датчики."""
    if hass.data.get(_FLAG):
        return False
    hass.data[_FLAG] = True
    return True


def release(hass: HomeAssistant) -> None:
    hass.data.pop(_FLAG, None)


# v1.35.5: a smooth percent instead of «Preparing». HA gives no percent for a backup, so the bar runs by time
# against the last backup's duration (0–85 %), then the install itself (85–100 %).
BACKUP_SHARE = 85
DEFAULT_BACKUP_S = 150.0


def backup_percentage(elapsed: float, expected: float) -> int:
    """0…BACKUP_SHARE-1 by time; past the expected duration it keeps creeping, never reaching the end."""
    expected = max(expected, 1.0)
    if elapsed <= expected:
        return int(BACKUP_SHARE * 0.95 * elapsed / expected)
    over = (elapsed - expected) / expected          # 0 → ∞
    return min(BACKUP_SHARE - 1, int(BACKUP_SHARE * (0.95 + 0.05 * over / (1 + over))))


class IntegrationUpdate(UpdateEntity):
    _attr_has_entity_name = False
    _attr_name = "Move Sensor BLE"
    _attr_title = "Move Sensor BLE"
    _attr_unique_id = UNIQUE_ID
    _attr_should_poll = True
    _attr_entity_picture = f"/api/brands/integration/{DOMAIN}/icon.png"
    _attr_supported_features = (UpdateEntityFeature.INSTALL | UpdateEntityFeature.BACKUP
                                | UpdateEntityFeature.PROGRESS | UpdateEntityFeature.RELEASE_NOTES)

    def __init__(self, hass: HomeAssistant) -> None:
        self.hass = hass
        self._repo = marketplace_repo(hass)

    async def async_added_to_hass(self) -> None:
        await super().async_added_to_hass()
        hide_marketplace_entity(self.hass, True)
        self.async_on_remove(lambda: release(self.hass))

    async def async_update(self) -> None:
        self._repo = marketplace_repo(self.hass)

    @property
    def available(self) -> bool:
        return self._repo is not None

    @property
    def installed_version(self) -> str | None:
        try:
            return self._repo.display_installed_version if self._repo else None
        except Exception:  # noqa: BLE001
            return None

    @property
    def latest_version(self) -> str | None:
        try:
            return self._repo.display_available_version if self._repo else None
        except Exception:  # noqa: BLE001
            return None

    @property
    def release_url(self) -> str | None:
        v = self.latest_version
        return f"https://github.com/{REPO}/releases/tag/{v}" if v else f"https://github.com/{REPO}/releases"

    async def async_release_notes(self) -> str | None:
        from . import selfupdate  # noqa: PLC0415

        v = self.latest_version
        body = await selfupdate.async_release_notes(self.hass, v) if v else None
        return selfupdate.localize_notes(body, self.hass.config.language) if body is not None else None

    async def async_install(self, version: str | None, backup: bool, **kwargs) -> None:
        repo = self._repo or marketplace_repo(self.hass)
        if repo is None:
            raise HomeAssistantError("Marketplace is not available — install the update there.")
        target = version or self.latest_version
        if not target or target == self.installed_version:
            raise HomeAssistantError(f"{target} is already installed.")
        self._attr_in_progress = True
        self._attr_update_percentage = 0 if backup else BACKUP_SHARE
        self.async_write_ha_state()
        unsub = None
        try:
            if backup:
                from homeassistant.components.backup import async_get_manager  # noqa: PLC0415

                store = Store(self.hass, 1, f"{DOMAIN}.integration_update")
                saved = await store.async_load() or {}
                expected = float(saved.get("backup_seconds") or DEFAULT_BACKUP_S)
                t0 = time.monotonic()

                @callback   # in the event loop: a plain function would run in a worker thread
                def tick(_now) -> None:
                    pct = backup_percentage(time.monotonic() - t0, expected)
                    if pct != self._attr_update_percentage:
                        self._attr_update_percentage = pct
                        self.async_write_ha_state()

                unsub = async_track_time_interval(self.hass, tick, timedelta(seconds=1))
                _LOGGER.info("Backup before Move Sensor BLE %s (about %.0f s)", target, expected)
                try:
                    await async_get_manager(self.hass).async_create_automatic_backup()
                except Exception as err:  # noqa: BLE001
                    raise HomeAssistantError(f"Backup failed, the update was not installed: {err}") from err
                finally:
                    unsub()
                    unsub = None
                await store.async_save({"backup_seconds": round(time.monotonic() - t0, 1)})
                self._attr_update_percentage = BACKUP_SHARE
                self.async_write_ha_state()
            _LOGGER.info("Installing Move Sensor BLE %s (installed %s)", target, self.installed_version)
            await repo.async_install_repository(ref=target)
            self._attr_update_percentage = 100
            self.async_write_ha_state()
        finally:
            if unsub is not None:
                unsub()
            self._attr_in_progress = False
            self._attr_update_percentage = None
            self.async_write_ha_state()
        persistent_notification.async_create(
            self.hass,
            f"Move Sensor BLE {target} is installed. Restart Home Assistant to start using it.",
            title="Move Sensor BLE updated",
            notification_id=NOTIFY_ID,
        )
