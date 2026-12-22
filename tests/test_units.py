"""Unit tests that need no Home Assistant: pure functions are taken from the sources by AST.

  python3 -m pytest -q tests

Covers what changed with firmware 1.7.0 / integration 1.21.x:
- custom BLE block: 14-bit wake count + service / router flags (custom_parse);
- firmware fingerprint: the integration (fw_fingerprint) and the build (bthome/_tree_fingerprint)
  must give the same value for the same tree, and the version string carries it;
- fw_semver / version_fingerprint parsing of the firmware version string.
"""
from __future__ import annotations

import ast
import hashlib
import os
import re
import shutil
import types

import pytest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OTA = os.path.join(ROOT, "custom_components", "move_sensor_ble_ota", "ota.py")
BTHOME = os.path.join(ROOT, "esphome", "components", "bthome", "__init__.py")
ESPHOME = os.path.join(ROOT, "esphome")
DEVICE_YAML = "move-sensor-ble-148f98.yaml"


def _load(path: str, names: set[str], extra: dict | None = None) -> dict:
    """Execute only the named top-level functions / assignments of a module."""
    tree = ast.parse(open(path, encoding="utf-8").read())
    body = []
    for node in tree.body:
        if isinstance(node, ast.FunctionDef) and node.name in names:
            body.append(node)
        elif isinstance(node, ast.Assign) and any(isinstance(t, ast.Name) and t.id in names for t in node.targets):
            body.append(node)
    ns: dict = {"os": os, "hashlib": hashlib, "re": re, **(extra or {})}
    exec(compile(ast.Module(body=body, type_ignores=[]), path, "exec"), ns)  # noqa: S102
    return ns


OTA_NS = _load(OTA, {"custom_parse", "FLAG_CHARGING", "MOTION_MASK_190", "fw_fingerprint", "version_fingerprint", "fw_semver",
                     "CUSTOM_COMPANY_ID", "WAKE_MASK", "FLAG_SERVICE", "FLAG_ROUTER"})


def _bthome_fp(config_dir: str, yaml_name: str) -> str:
    core = types.SimpleNamespace(config_dir=config_dir, config_path=os.path.join(config_dir, yaml_name))
    ns = _load(BTHOME, {"_tree_fingerprint"}, {"CORE": core})
    return ns["_tree_fingerprint"]()


# ---------------- custom block ----------------
def _md(wake: int, rev: int = 0, motion: int = 0) -> dict:
    return {OTA_NS["CUSTOM_COMPANY_ID"]: wake.to_bytes(2, "little") + bytes([rev, motion])}


def test_custom_parse_flags_and_mask():
    p = OTA_NS["custom_parse"](_md(0x8000 | 0x4000 | 1234, 7, 3))
    assert p == {"wake": 1234, "settings_rev": 7, "motion_count": 3, "service": True, "router": True,
                 "charging_bit": False}
    p = OTA_NS["custom_parse"](_md(0x8000 | 5))
    assert p["service"] is True and p["router"] is False and p["wake"] == 5
    p = OTA_NS["custom_parse"](_md(0x3FFF))
    assert p["service"] is False and p["router"] is False and p["wake"] == 0x3FFF


def test_custom_parse_charging_bit():
    # firmware 1.9.0: bit 7 of the last byte = charging (li_battery), motion count is 7 bits
    p = OTA_NS["custom_parse"](_md(42, 5, 0x80 | 17))
    assert p["charging_bit"] is True
    assert p["motion_count"] & OTA_NS["MOTION_MASK_190"] == 17
    p = OTA_NS["custom_parse"](_md(42, 5, 0x7F))
    assert p["charging_bit"] is False and p["motion_count"] == 0x7F


def test_custom_parse_missing_or_short():
    assert OTA_NS["custom_parse"]({}) == {}
    assert OTA_NS["custom_parse"]({OTA_NS["CUSTOM_COMPANY_ID"]: b"\x01\x02"}) == {}


def test_wake_wrap_delta():
    mask = OTA_NS["WAKE_MASK"]
    assert (5 - 16380) & mask == 9          # across the 14-bit wrap
    assert (120 - 100) & mask == 20


# ---------------- version string ----------------
def test_version_parsing():
    v = "1.7.0 td994b39c v2026.11.19.200633-27bb2a4f"
    assert OTA_NS["fw_semver"](v) == "1.7.0"
    assert OTA_NS["version_fingerprint"](v) == "d994b39c"
    assert OTA_NS["version_fingerprint"]("1.6.1 v2026.11.17.120000-0011aabb") is None   # older firmware
    assert OTA_NS["version_fingerprint"](None) is None
    assert v.endswith("-27bb2a4f")   # the integration matches its own builds by the ELF tail


# ---------------- firmware fingerprint ----------------
def test_fingerprint_same_in_build_and_integration():
    a = OTA_NS["fw_fingerprint"](ESPHOME, DEVICE_YAML)
    b = _bthome_fp(ESPHOME, DEVICE_YAML)
    assert re.fullmatch(r"[0-9a-f]{8}", a)
    assert a == b


@pytest.fixture
def tree(tmp_path):
    dst = tmp_path / "esphome"
    shutil.copytree(ESPHOME, dst, ignore=shutil.ignore_patterns("__pycache__", "labels"))
    return str(dst)


def test_fingerprint_tracks_build_inputs_only(tree):
    fp = OTA_NS["fw_fingerprint"]
    base = fp(tree, DEVICE_YAML)
    # not a build input: site sources, CHANGELOG, backups -> same fingerprint
    for rel in ("move_sensor_ble/site/app.js", "move_sensor_ble/CHANGELOG.md"):
        with open(os.path.join(tree, rel), "a", encoding="utf-8") as f:
            f.write("\n// edit\n")
    open(os.path.join(tree, "move_sensor_ble", "base.yaml.bak_x"), "w").close()
    assert fp(tree, DEVICE_YAML) == base == _bthome_fp(tree, DEVICE_YAML)
    # build inputs -> new fingerprint, both sides agree
    for rel in ("move_sensor_ble/base.yaml", "move_sensor_ble/site_bundle.js", "move_sensor_rtc.h",
                "components/bthome/ble_ota.cpp", DEVICE_YAML):
        before = fp(tree, DEVICE_YAML)
        with open(os.path.join(tree, rel), "a", encoding="utf-8") as f:
            f.write("\n# edit\n")
        after = fp(tree, DEVICE_YAML)
        assert after != before, rel
        assert after == _bthome_fp(tree, DEVICE_YAML), rel


# ---------------- battery command 0x15/0x16 + Motion refresh tail (fw 1.8.0) ----------------
import struct  # noqa: E402

BAT_NS = _load(OTA, {"pack_battery", "unpack_battery", "BATTERY_MASK"}, {"struct": struct})


def test_pack_battery_refresh_tail():
    p = BAT_NS["pack_battery"]({"motion_refresh": 5})
    assert p[0] == 0x04 and len(p) == 6                      # mask + cap + low + refresh
    assert p[1:3] == b"\xff\xff" and p[3] == 0xFF and p[4:6] == (5).to_bytes(2, "little")
    p = BAT_NS["pack_battery"]({"battery_capacity": 920, "battery_low": 10})
    assert p[0] == 0x03 and p[4:6] == b"\xff\xff"            # old firmware reads only p[0:4]


def test_unpack_battery_old_and_new_firmware():
    old = bytes([0x95, 0, 0x98, 0x03, 10, 25])               # 1.6-1.7: 6 bytes
    assert BAT_NS["unpack_battery"](old) == ({"battery_capacity": 920, "battery_low": 10}, 25)
    new = old + (2).to_bytes(2, "little")                    # 1.8.0: + refresh
    vals, rev = BAT_NS["unpack_battery"](new)
    assert vals["motion_refresh"] == 2 and rev == 25


# ---------------- on battery since the last charge (1.34) ----------------
def _class_methods(path: str, cls: str, names: set[str], extra: dict) -> dict:
    tree = ast.parse(open(path, encoding="utf-8").read())
    body = [f for c in tree.body if isinstance(c, ast.ClassDef) and c.name == cls
            for f in c.body if isinstance(f, ast.FunctionDef) and f.name in names]
    for f in body:
        f.decorator_list = []
    ns: dict = {**extra}
    exec(compile(ast.Module(body=body, type_ignores=[]), path, "exec"), ns)  # noqa: S102
    return ns


def _ob_mgr(charging_supported: bool = True):
    import datetime as _dt
    import logging

    clock = {"now": 1_000_000.0}
    dt_util = types.SimpleNamespace(
        utc_from_timestamp=lambda ts: _dt.datetime.fromtimestamp(ts, _dt.timezone.utc),
        utcnow=lambda: _dt.datetime.fromtimestamp(clock["now"], _dt.timezone.utc))
    ns = _class_methods(OTA, "OtaManager", {"_track_on_battery", "_close_cycle", "on_battery_info", "on_battery_since"},
                        {"dt_util": dt_util, "_LOGGER": logging.getLogger("t"), "datetime": _dt.datetime, "AFTER_CHARGE_HIDE_S": 3600})

    class M:
        name = "t"
        on_battery: dict = {}
        last_cycle: dict = {}
        charge_last_ts = 0.0
        batt_hist: list = []
        charging = False
        pct = None

        def data_value(self, key):
            return self.pct

    M.charging_supported = charging_supported
    for k in ("_track_on_battery", "_close_cycle", "on_battery_info", "on_battery_since"):
        setattr(M, k, ns[k])
    m = M()
    m.on_battery, m.batt_hist = {}, []

    def packet(pct, charging=False, at=None):
        import datetime as _d
        was = m.charging
        m.charging = charging
        if at is not None:
            clock["now"] = at
        if pct is not None:
            m.pct = pct
        m._track_on_battery(pct, _d.datetime.fromtimestamp(clock["now"], _d.timezone.utc), was)
        if pct is not None and not charging:
            m.batt_hist.append([clock["now"], pct])
    return m, packet, clock


def test_on_battery_resets_when_unplugged():
    m, packet, clock = _ob_mgr()
    packet(80, at=1_000_000)
    assert m.on_battery_info()["approximate"] is True          # first packet: charge time unknown
    packet(70, charging=True, at=1_100_000)
    info = m.on_battery_info()
    assert info["charging"] and info["charging_since"] and m.on_battery_since() is None
    packet(100, charging=False, at=1_200_000)                   # off the charger
    packet(96, at=1_200_000 + 2 * 86400)
    info = m.on_battery_info()
    assert info["approximate"] is False and info["start_percent"] == 100 and info["used_percent"] == 4
    assert info["days"] == 2.0 and m.on_battery_since().timestamp() == 1_200_000


def test_on_battery_old_firmware_counts_a_rise_as_charge():
    m, packet, _ = _ob_mgr(charging_supported=False)
    packet(50, at=1_000_000)
    packet(49, at=1_010_000)
    packet(95, at=1_020_000)                                    # +46 % without a flag: it was charged
    assert m.on_battery_since().timestamp() == 1_020_000 and m.on_battery_info()["start_percent"] == 95
    packet(97, at=1_030_000)                                    # noise of a few % does not reset
    assert m.on_battery_since().timestamp() == 1_020_000


def test_on_battery_new_firmware_rise_after_zero_starts_a_new_cycle():
    # 2026-12-21: the sensor died at ~0 %, woke up charged without the «charging» bit — the old counter must not go on
    m, packet, _ = _ob_mgr(charging_supported=True)
    packet(93, at=1_000_000)
    packet(2, at=1_000_000 + 22 * 86400)
    end = 1_000_000 + 22 * 86400
    packet(65, at=end + 3 * 3600)                               # +63 % without the bit
    assert m.on_battery_since().timestamp() == end + 3 * 3600 and m.on_battery_info()["start_percent"] == 65
    lc = m.last_cycle
    assert lc["start_pct"] == 93 and lc["end_pct"] == 2 and lc["days"] == 22.0 and lc["end"] == end


def test_on_battery_since_is_the_last_charge_sign_not_the_packet_that_expired_the_hold():
    m, packet, _ = _ob_mgr()
    packet(97, charging=True, at=1_000_000)
    m.charge_last_ts = 1_000_600.0                              # the last sign of the charger (flag / rise)
    packet(100, charging=False, at=1_002_400)                   # the hold expired: this packet ends the charge
    assert m.on_battery_since().timestamp() == 1_000_600


def _forecast_mgr(since, hist):
    import datetime as _dt
    clock = 10_000_000.0
    dt_util = types.SimpleNamespace(
        utcnow=lambda: _dt.datetime.fromtimestamp(clock, _dt.timezone.utc),
        utc_from_timestamp=lambda ts: _dt.datetime.fromtimestamp(ts, _dt.timezone.utc))
    ns = _class_methods(OTA, "OtaManager", {"battery_forecast"},
                        {"dt_util": dt_util, "AFTER_CHARGE_HIDE_S": 3600, "TREND_SKIP_AFTER_CHARGE_S": 6 * 3600,
                         "TREND_MIN_DAYS": 2.0, "BATTERY_EMPTY_PCT": 2})

    class M:
        charging = False
        applied = {"battery_capacity": 920}
        last_cycle: dict = {}
        on_battery = {"since": since}
        batt_hist = hist

        def battery_consumption_estimate(self):
            return {"mah_per_day": 9.9}

        def battery_remaining_mah(self):
            return 892

        def data_value(self, key):
            return 97

    M.battery_forecast = ns["battery_forecast"]
    return M(), clock


def test_forecast_is_an_estimate_until_the_trend_has_two_days():
    now = 10_000_000.0
    since = now - 86400
    m, _ = _forecast_mgr(since, [[since + i * 1800, 100 - i // 20] for i in range(48)])
    assert m.battery_forecast()["method"] == "estimate"          # one day: not enough for the trend
    since = now - 3 * 86400
    m, _ = _forecast_mgr(since, [[since + i * 1800, 100 - int(i * 1800 / 86400 * 1.2)] for i in range(140)])
    f = m.battery_forecast()
    assert f["method"] == "trend" and f["days_left"] > 0


def test_cycle_ends_at_the_lowest_point_not_at_a_sample_of_the_running_charge():
    m, packet, _ = _ob_mgr(charging_supported=True)
    packet(93, at=1_000_000)
    packet(40, at=1_000_000 + 10 * 86400)
    packet(2, at=1_000_000 + 22 * 86400)
    low_ts = 1_000_000 + 22 * 86400
    packet(74, at=low_ts + 3600)                                # a sample of the charge that was not flagged yet
    m.batt_hist = [[low_ts + 3600, 74]]
    packet(97, charging=True, at=low_ts + 7200)
    lc = m.last_cycle
    assert lc["start_pct"] == 93 and lc["end_pct"] == 2 and lc["days"] == 22.0


BUILDER = os.path.join(ROOT, "custom_components", "move_sensor_ble_ota", "builder.py")


def test_build_error_detail_names_the_compiler_error():
    """1.35.8: a failed build shows the compiler's own error, not an empty tail (Device Builder 1.30+
    sends the log of a finished job only through firmware/follow_job; colours come as text \\033[)."""
    ns = _load(BUILDER, {"_ANSI", "_ERR", "_NOISE", "_plain", "error_lines", "build_error_detail"})
    log = [
        "\\033[31mFAILED: \\033[0mesp-idf/src/CMakeFiles/__idf_src.dir/esphome/components/ap_portal/ap_portal.cpp.obj \n",
        "\\033[01m\\033[K../src/esphome/components/ap_portal/ap_portal.cpp:84:78:\\033[m\\033[K \\033[01;31m\\033[Kerror: "
        "\\033[m\\033[K'\\033[01m\\033[Khandlers_\\033[m\\033[K' is not a member of 'WebServerBase'\n",
        "ninja: build stopped: subcommand failed.\n",
        "\x1b[31mERROR ninja all size failed with exit code 1\x1b[0m\n",
    ]
    assert ns["build_error_detail"](log) == "ap_portal/ap_portal.cpp:84:78: error: 'handlers_' is not a member of 'WebServerBase'"
    assert ns["build_error_detail"]([]) == ""
    assert ns["build_error_detail"](["INFO Reading\n", "Failed config\n", "  Invalid ssid.\n"]) == "Invalid ssid."
    assert ns["error_lines"](log, 2)[-1].startswith("ERROR ninja")


def _climate_mult_fn():
    """Method climate_mult of the manager class, taken by AST (needs no Home Assistant)."""
    tree = ast.parse(open(OTA, encoding="utf-8").read())
    fn = next(n for c in tree.body if isinstance(c, ast.ClassDef) for n in c.body
              if isinstance(n, ast.FunctionDef) and n.name == "climate_mult")
    ns = _load(OTA, {"fw_semver", "SMOOTH_CLIMATE_FW", "BAT_LOW_CLIMATE_MULT"})
    exec(compile(ast.Module(body=[fn], type_ignores=[]), OTA, "exec"), ns)  # noqa: S102
    return ns["climate_mult"]


def _mult(pct, fw="1.10.2 v2026.12.19.000000-abcdef12", low=10, charging=False):
    me = types.SimpleNamespace(firmware_version=fw, charging=charging,
                               data_value=lambda k: pct, value=lambda k: low)
    return _climate_mult_fn()(me)


def test_climate_mult_smooth_from_1_10_2():
    """1.10.2: x1 at/above the low level, linear up to x4 at 0 % (same numbers as move_sensor_rtc.h)."""
    assert _mult(50) == 1.0 and _mult(10) == 1.0
    assert _mult(7) == pytest.approx(1.9)
    assert _mult(3) == pytest.approx(3.1)
    assert _mult(0) == pytest.approx(4.0)
    assert _mult(7, charging=True) == 1.0


def test_climate_mult_old_firmware_steps_to_4():
    """Firmware before 1.10.2 jumps to x4 at <= low and keeps it until low + 5 %."""
    assert _mult(7, fw="1.10.1 v2026.12.16.000000-abcdef12") == 4.0
    assert _mult(13, fw="1.10.1 v2026.12.16.000000-abcdef12") == 4.0
    assert _mult(15, fw="1.10.1 v2026.12.16.000000-abcdef12") == 1.0


def test_low_bat_interval_capped_at_15_min():
    tree = ast.parse(open(OTA, encoding="utf-8").read())
    fn = next(n for c in tree.body if isinstance(c, ast.ClassDef) for n in c.body
              if isinstance(n, ast.FunctionDef) and n.name == "low_bat_interval")
    ns = _load(OTA, {"BAT_LOW_CLIMATE_MAX_MIN"})
    ns["min"], ns["max"] = min, max
    exec(compile(ast.Module(body=[fn], type_ignores=[]), OTA, "exec"), ns)  # noqa: S102
    f = ns["low_bat_interval"]
    me = types.SimpleNamespace(climate_mult=lambda: 4.0)
    assert f(me, 5) == 15.0          # 5 x 4 = 20 -> 15
    assert f(me, 30) == 30.0         # already longer than the cap: not shortened
    assert f(types.SimpleNamespace(climate_mult=lambda: 1.9), 5) == pytest.approx(9.5)
