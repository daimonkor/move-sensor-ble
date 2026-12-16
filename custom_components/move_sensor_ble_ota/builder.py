"""Сборка прошивки в аддоне ESPHome Builder изнутри Home Assistant (2026-11-14).

Путь как у самого HA Core (components/hassio/ingress.py):
  клиент Supervisor из HA (get_supervisor_client) -> аддон ESPHome, его ingress-токен, ingress-сессия
  -> WebSocket http://supervisor/ingress/<token>/ws с кукой ingress_session и заголовками
     X-Hass-Source: core.ingress / X-Ingress-Path
  -> firmware/compile, firmware/get_job, firmware/download_token
  -> GET .../api/firmware/download?token=... -> firmware.ota.bin (образ ESP32, 0xE9).
Внешний токен и браузер не нужны. Работает только в HA под Supervisor (HAOS / Supervised).

1.33.1: запросы к Supervisor API идут через клиент HA (по Unix-сокету, где он есть), а не
напрямую с SUPERVISOR_TOKEN по TCP — так устарело с Supervisor 2026.12 и сломается в HA 2027.6
(Ремонт: «Deprecated use of the Supervisor API token»). Ingress-WebSocket авторизуется кукой
сессии, токен там не нужен.
"""

from __future__ import annotations

import asyncio
import logging
import os
import re
import time
from collections.abc import Callable

import aiohttp

from homeassistant.core import HomeAssistant
from homeassistant.helpers.aiohttp_client import async_get_clientsession

_LOGGER = logging.getLogger(__name__)

COMPILE_TIMEOUT_S = 30 * 60
POLL_S = 4


class BuildError(Exception):
    """Сборка не удалась (текст — для статуса и лога; log — строки ошибки из лога сборки)."""

    def __init__(self, msg: str, log: list[str] | None = None) -> None:
        super().__init__(msg)
        self.log = log or []


SV_TIMEOUT_S = 30


def _client(hass: HomeAssistant):
    """Клиент Supervisor из самого HA (1.33.1). Без Supervisor — BuildError."""
    if "hassio" not in hass.config.components:
        raise BuildError("HA работает без Supervisor, сборка через аддон недоступна")
    from homeassistant.components.hassio import get_supervisor_client  # noqa: PLC0415

    return get_supervisor_client(hass)


def _host() -> str:
    """Адрес Supervisor для ingress (WebSocket и скачивание идут с кукой сессии, без токена)."""
    return os.environ.get("SUPERVISOR", "supervisor")


async def _sv(what: str, coro):
    """Вызов клиента Supervisor: таймаут и понятная ошибка вместо исключений aiohasupervisor."""
    try:
        async with asyncio.timeout(SV_TIMEOUT_S):
            return await coro
    except BuildError:
        raise
    except TimeoutError as err:
        raise BuildError(f"Supervisor {what}: таймаут") from err
    except Exception as err:  # noqa: BLE001 — SupervisorError и прочее: в текст статуса
        raise BuildError(f"Supervisor {what}: {err or type(err).__name__}") from err


def _esphome_slug(addons) -> str | None:
    for a in addons:
        slug = getattr(a, "slug", "") or ""
        if slug.endswith("_esphome") or slug == "esphome":
            return slug
    return None


def _state(info) -> str:
    st = getattr(info, "state", None)
    return getattr(st, "value", st) or ""


async def addon_versions(hass: HomeAssistant) -> dict:
    """v1.27: версия аддона ESPHome Builder (= версия ESPHome, которой он собирает) и доступное обновление."""
    client = _client(hass)
    slug = _esphome_slug(await _sv("/addons", client.addons.list()))
    if slug is None:
        return {}
    info = await _sv(f"/addons/{slug}/info", client.addons.addon_info(slug))
    return {"version": info.version, "version_latest": info.version_latest,
            "update_available": bool(info.update_available), "slug": slug}


# цвет и «стереть строку»: настоящий ESC и записанный текстом \033[ (так приходит вывод компилятора)
_ANSI = re.compile(r"(?:\x1b|\\033)\[[0-9;?]*[A-Za-z]")
_ERR = re.compile(r"error|FAILED|Failed|failed|Invalid|invalid|not found|No such", re.I)
_NOISE = re.compile(r"^(=+|\*+|-+)$|^\[[0-9:]+\]$")


def _plain(raw) -> list[str]:
    text = raw if isinstance(raw, str) else "".join(x if x.endswith(("\n", "\r")) else x + "\n"
                                                     for x in (raw or []) if isinstance(x, str))
    out = []
    for line in _ANSI.sub("", text).splitlines():
        line = line.strip()
        if line and not _NOISE.match(line):
            out.append(line)
    return out


def error_lines(raw, n: int = 8) -> list[str]:
    """Последние n строк с ошибкой из лога сборки, иначе просто хвост лога."""
    out = _plain(raw)
    return [l for l in out if _ERR.search(l)][-n:] or out[-n:]


def build_error_detail(raw, error=None, limit: int = 220) -> str:
    """Короткий текст причины для статуса: первая содержательная строка ошибки (обычно сама причина,
    следующие — «*** [..] Error 1» и «Failed config»), плюс error задачи из ESPHome."""
    out = _plain(raw)
    errs = [l for l in out if _ERR.search(l)]
    generic = re.compile(r"^\*\*\* \[|^Error: Process|^Failed config$|^={3,}|\[FAILED\]|^Error 1$", re.I)
    real = [l for l in errs if not generic.search(l)]
    # «файл:строка: error: …» компилятора — сама причина; «FAILED: <объектник>» ниже по важности
    pick = (next((l for l in real if re.search(r"\berror:", l)), None) or next(iter(real), None)
            or (errs[-1] if errs else (out[-1] if out else "")))
    pick = re.sub(r"(?:\.\./)*src/esphome/components/", "", pick)   # ../src/esphome/components/x/x.cpp -> x/x.cpp
    parts = [p for p in (str(error).strip() if error else "", pick) if p]
    text = " — ".join(dict.fromkeys(parts))
    return text if len(text) <= limit else text[: limit - 1] + "…"


class _Builder:
    def __init__(self, hass: HomeAssistant) -> None:
        self.hass = hass
        self.session = async_get_clientsession(hass)
        self.ws: aiohttp.ClientWebSocketResponse | None = None
        self.base = ""
        self.headers: dict[str, str] = {}
        self._id = 0

    async def connect(self) -> None:
        client = _client(self.hass)
        slug = _esphome_slug(await _sv("/addons", client.addons.list()))
        if slug is None:
            raise BuildError("аддон ESPHome Builder не установлен")
        info = await _sv(f"/addons/{slug}/info", client.addons.addon_info(slug))
        if _state(info) != "started":
            raise BuildError(f"аддон ESPHome не запущен ({_state(info)})")
        entry = (info.ingress_entry or "").rstrip("/")
        if not entry:
            raise BuildError("у аддона ESPHome нет ingress")
        token = entry.rsplit("/", 1)[-1]
        # Supervisor требует user_id для ingress-сессии от Core — берём владельца / активного админа
        users = await self.hass.auth.async_get_users()
        user = next((u for u in users if u.is_owner and u.is_active), None) or next(
            (u for u in users if u.is_admin and u.is_active and not u.system_generated), None)
        if user is None:
            raise BuildError("нет активного администратора HA для ingress-сессии")
        from aiohasupervisor.models import CreateSessionOptions  # noqa: PLC0415

        sess = await _sv("/ingress/session", client.ingress.create_session(CreateSessionOptions(user_id=user.id)))
        if not sess:
            raise BuildError("Supervisor не выдал ingress-сессию")
        self.base = f"http://{_host()}/ingress/{token}/"
        self.headers = {
            "Cookie": f"ingress_session={sess}",
            "X-Hass-Source": "core.ingress",
            "X-Ingress-Path": entry,
        }
        self.ws = await self.session.ws_connect(
            self.base + "ws", headers=self.headers, heartbeat=30, max_msg_size=0,
            timeout=aiohttp.ClientWSTimeout(ws_close=10) if hasattr(aiohttp, "ClientWSTimeout") else 10,
        )

    async def cmd(self, command: str, args: dict, timeout: float = 60) -> dict:
        assert self.ws is not None
        self._id += 1
        mid = str(self._id)
        await self.ws.send_json({"command": command, "message_id": mid, "args": args})
        end = time.monotonic() + timeout
        while True:
            left = end - time.monotonic()
            if left <= 0:
                raise BuildError(f"ESPHome {command}: таймаут")
            msg = await self.ws.receive(timeout=left)
            if msg.type in (aiohttp.WSMsgType.CLOSED, aiohttp.WSMsgType.CLOSING, aiohttp.WSMsgType.ERROR):
                raise BuildError("ESPHome: соединение закрыто")
            if msg.type != aiohttp.WSMsgType.TEXT:
                continue
            data = msg.json()
            if str(data.get("message_id")) == mid and ("result" in data or "error" in data):
                if data.get("error"):
                    raise BuildError(f"ESPHome {command}: {data['error']}")
                return data["result"]

    async def job_output(self, jid: str, timeout: float = 30) -> list[str]:
        """Лог завершённой задачи. ESPHome Device Builder 1.30+ не отдаёт output в firmware/get_job
        для завершённых задач (лежит в файле), его читают потоком firmware/follow_job:
        кадры {"event": "output", "data": строка}, потом {"event": "result"} и итоговый result."""
        assert self.ws is not None
        self._id += 1
        mid = str(self._id)
        await self.ws.send_json({"command": "firmware/follow_job", "message_id": mid, "args": {"job_id": jid}})
        lines: list[str] = []
        end = time.monotonic() + timeout
        while (left := end - time.monotonic()) > 0:
            msg = await self.ws.receive(timeout=left)
            if msg.type != aiohttp.WSMsgType.TEXT:
                if msg.type in (aiohttp.WSMsgType.CLOSED, aiohttp.WSMsgType.CLOSING, aiohttp.WSMsgType.ERROR):
                    break
                continue
            data = msg.json()
            if str(data.get("message_id")) != mid:
                continue
            if data.get("event") == "output" and isinstance(data.get("data"), str):
                lines.append(data["data"])
            elif data.get("event") == "result" or "result" in data or "error" in data:
                break
        return lines

    async def close(self) -> None:
        if self.ws is not None and not self.ws.closed:
            await self.ws.close()


async def build_firmware(
    hass: HomeAssistant, configuration: str, on_progress: Callable[[int], None] | None = None
) -> bytes:
    """Собрать <configuration> в аддоне ESPHome и вернуть firmware.ota.bin."""
    b = _Builder(hass)
    try:
        await b.connect()
        job = await b.cmd("firmware/compile", {"configuration": configuration})
        jid = job["job_id"]
        _LOGGER.info("ESPHome: сборка %s (задача %s)", configuration, jid)
        end = time.monotonic() + COMPILE_TIMEOUT_S
        while True:
            if time.monotonic() > end:
                raise BuildError("сборка: таймаут")
            j = await b.cmd("firmware/get_job", {"job_id": jid})
            st = j.get("status")
            if on_progress and isinstance(j.get("progress"), int):
                on_progress(j["progress"])
            if st not in ("running", "queued", "pending"):
                if st != "completed" or j.get("exit_code") not in (0, None):
                    raw = j.get("output") or []
                    if not raw:
                        try:
                            raw = await b.job_output(jid)
                        except (BuildError, aiohttp.ClientError, TimeoutError) as err:
                            _LOGGER.warning("ESPHome: не удалось прочитать лог сборки: %s", err)
                    detail = build_error_detail(raw, j.get("error"))
                    lines = error_lines(raw, 40)
                    _LOGGER.error("ESPHome: сборка %s не удалась (%s, код %s):\n%s", configuration, st,
                                  j.get("exit_code"), "\n".join(lines) or "(лог пуст)")
                    how = f"код {j.get('exit_code')}" if st == "failed" else f"{st}, код {j.get('exit_code')}"
                    raise BuildError(f"не удалась ({how})" + (f": {detail}" if detail else ""),
                                     lines[-12:])
                break
            await asyncio.sleep(POLL_S)
        tok = (await b.cmd("firmware/download_token", {"configuration": configuration, "file": "firmware.ota.bin"}))["token"]
        async with b.session.get(
            b.base + "api/firmware/download", params={"token": tok}, headers=b.headers,
            timeout=aiohttp.ClientTimeout(total=120),
        ) as r:
            if r.status != 200:
                raise BuildError(f"скачивание firmware.ota.bin: HTTP {r.status}")
            data = await r.read()
        if not data or data[0] != 0xE9:
            raise BuildError(f"скачанный firmware.ota.bin не похож на образ ESP32 ({len(data)} байт)")
        _LOGGER.info("ESPHome: %s собран, %d байт", configuration, len(data))
        return data
    except (aiohttp.ClientError, asyncio.TimeoutError) as err:
        raise BuildError(f"связь с аддоном ESPHome: {type(err).__name__}: {err}") from err
    finally:
        await b.close()
