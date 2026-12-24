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


def test_rise_after_wifi_or_a_reboot_is_not_a_charge():
    ns = _class_methods(OTA, "OtaManager", {"_charge_rise"}, {"REBOUND_S": 3600, "REBOUND_PCT": 5})
    m = types.SimpleNamespace(last_pct=None, _rebound=None)

    def packet(pct, ts, loaded=False):
        r = ns["_charge_rise"](m, pct, ts, loaded)
        m.last_pct = pct
        return r

    assert not packet(89, 0)
    assert packet(90, 60)                                       # no load before: a charger
    assert not packet(87, 100, True) and not packet(87, 400, True)
    assert not packet(89, 500)                                  # 2026-12-23: Wi-Fi off, 87 -> 89 %
    assert not packet(91, 900) and not packet(92, 1000)
    assert packet(93, 1100)                                     # 6 % above the lowest: a charger after all
    assert not packet(90, 10_000, True)                         # a reboot
    assert packet(91, 10_000 + 3600)                            # an hour later a rise is a charger again
    assert not packet(80, 20_000, True) and packet(86, 20_100)  # charged while it was off
    assert not any(packet(50 + k, 30_000 + 600 * k, True) for k in range(6)) and packet(56, 33_600, True)   # on a charger with Wi-Fi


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


def _forecast_mgr(since, hist, counter=None):
    import datetime as _dt
    clock = 10_000_000.0
    dt_util = types.SimpleNamespace(
        utcnow=lambda: _dt.datetime.fromtimestamp(clock, _dt.timezone.utc),
        utc_from_timestamp=lambda ts: _dt.datetime.fromtimestamp(ts, _dt.timezone.utc))
    ns = _class_methods(OTA, "OtaManager", {"battery_forecast"},
                        {"dt_util": dt_util, "AFTER_CHARGE_HIDE_S": 3600, "TREND_SKIP_AFTER_CHARGE_S": 6 * 3600,
                         "TREND_MIN_DAYS": 2.0, "BATTERY_EMPTY_PCT": 2, "COUNTER_FRESH_S": 3 * 86400, "WIFI_MA": 60.0})

    class M:
        charging = False
        service_state = "off"
        EST_ACTIVE_MA = 35.0
        counter_supported = counter is not None
        bat_counter = counter or {}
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


def test_forecast_takes_the_current_the_sensor_has_learned():
    now = 10_000_000.0
    since = now - 3 * 86400
    hist = [[since + i * 1800, 100 - int(i * 1800 / 86400 * 1.2)] for i in range(140)]
    learned = {"now": {"learned": 1, "ma": 1.23}, "at": now - 86400}
    f = _forecast_mgr(since, hist, learned)[0].battery_forecast()
    assert f["method"] == "counter" and f["days_left"] == round(892 / (1.23 * 24), 1) == 30.2
    assert f["rate_pct_per_day"] == -3.21                        # 1.23 mA of 920 mAh
    # right after the first hour on battery too: no need to wait for the trend
    f = _forecast_mgr(now - 7200, [], learned)[0].battery_forecast()
    assert f["method"] == "counter"
    # nothing learned yet / the average is not known / read long ago: the forecast works as before
    for c in ({"now": {"learned": 0, "ma": 1.23}, "at": now}, {"now": {"learned": 2, "ma": None}, "at": now},
              {"now": {"learned": 2, "ma": 1.23}, "at": now - 4 * 86400}):
        assert _forecast_mgr(since, hist, c)[0].battery_forecast()["method"] == "trend"


def test_forecast_with_wifi_on_is_the_time_in_this_mode():
    since = 10_000_000.0 - 3 * 86400
    m, _ = _forecast_mgr(since, [])
    m.service_state = "wifi"
    f = m.battery_forecast()
    assert f["method"] == "wifi" and not f["wifi_learned"]
    assert f["days_left"] == round(892 / 95 / 24, 3)              # 35 + 60 mA: 9.4 hours
    m, _ = _forecast_mgr(since, [], {"now": {"learned": 2, "ma": 1.2, "awake_ma": 30.0, "wifi_ma": 90.0}, "at": 0})
    m.service_state = "own_ap"
    f = m.battery_forecast()
    assert f["wifi_learned"] and f["days_left"] == round(892 / 120 / 24, 3)
    m.service_state = "off"
    assert m.battery_forecast()["method"] != "wifi"
    m, _ = _forecast_mgr(10_000_000.0 - 600, [])                 # the first hour after a charge: still nothing
    m.service_state = "wifi"
    assert m.battery_forecast()["method"] == "after_charge"


BATCOUNTER = os.path.join(ROOT, "custom_components", "move_sensor_ble_ota", "batcounter.py")


def _batcounter():
    import importlib.util
    spec = importlib.util.spec_from_file_location("batcounter", BATCOUNTER)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def test_battery_counter_answers_of_the_firmware():
    # bytes made by the lambda of esphome/move_sensor_ble/base.yaml (set_battery_counter_callback)
    bc = _batcounter()
    now = bc.decode(0, bytes.fromhex("014c018f010038060064617b00018702be01"))
    assert now == {"running": True, "hours": 33.2, "starts": 399, "start_s": 4.0, "awake_h": 0.4, "awake_s": 1592,
                    "start_pct": 100,
                   "pct": 97, "ma": 1.23, "learned": 1, "sleep_ma": 0.647, "awake_ma": 44.6}
    last = bc.decode(1, bytes.fromhex("01b11b3c2100ec840064037e00"))
    assert last == {"running": True, "hours": 708.9, "starts": 8508, "start_s": 4.0, "awake_h": 9.5, "awake_s": 34028,
                    "start_pct": 100,
                    "pct": 3, "ma": 1.26}
    # a sensor that has just been flashed: nothing counted, nothing learned
    empty = bc.decode(0, bytes.fromhex("0000000000000000000000ffff00ffffffff"))
    assert empty["running"] is False and empty["learned"] == 0 and empty["ma"] is None and empty["sleep_ma"] is None
    assert bc.decode(1, bytes.fromhex("0000000000000000000000ffff")) is None
    assert bc.decode(0, b"") is None and bc.decode(1, bytes(12)) is None


def test_battery_counter_for_the_panel_takes_dates_only_of_the_same_discharge():
    bc = _batcounter()
    now = bc.decode(0, bytes.fromhex("014c018f010038060064617b00018702be01"))
    last = bc.decode(1, bytes.fromhex("01b11b3c2100ec840064037e00"))      # 708.9 h = 29.5 days
    cycle = {"since": 1_000_000, "end": 1_000_000 + 30 * 86400, "days": 30.0}
    info = bc.info(now, last, cycle, 5_000_000)
    assert info["now"]["starts"] == 399 and info["learned"] == 1 and info["updated"] == "1970-02-27T20:53:20+00:00"
    assert info["last"]["since"] == "1970-01-12T13:46:40+00:00" and info["last"]["end"] == "1970-02-11T13:46:40+00:00"
    assert "since" not in bc.info(now, last, {**cycle, "days": 12.0}, 5_000_000)["last"]   # another discharge
    assert "since" not in bc.info(now, last, {}, 5_000_000)["last"]
    empty = bc.decode(0, bytes.fromhex("0000000000000000000000ffff00ffffffff"))
    assert bc.info(empty, None, {}, None) == {"updated": None, "learned": 0, "sleep_ma": None, "awake_ma": None, "wifi_ma": None,
                                              "now": None, "last": None}


def test_battery_counter_wifi_part():
    bc = _batcounter()
    now = bc.decode(0, bytes.fromhex("014c018f010038060064617b00018702be01"))
    last = bc.decode(1, bytes.fromhex("01b11b3c2100ec840064037e00"))
    awake, starts, before = now["awake_s"], now["starts"], last["start_s"]
    bc.add_wifi(now, last, bytes.fromhex("03") + (600).to_bytes(3, "little") + bytes(3) + (785).to_bytes(2, "little"))
    assert now["wifi_s"] == 600 and last["wifi_s"] == 0 and now["wifi_ma"] == 78.5
    assert now["start_s"] == round((awake - 600) / starts, 1) and last["start_s"] == before
    info = bc.info(now, last, {}, 5_000_000)
    assert info["wifi_ma"] == 78.5 and info["now"]["wifi_s"] == 600
    assert info["now"]["pct"] == now["pct"]
    assert bc.info(now, last, {}, 5_000_000, 89.0)["now"]["pct"] == 89       # the same percent as on the tile
    bc.add_wifi(now, None, bytes.fromhex("01" + "000000" * 2 + "ffff"))        # not learned yet, no last discharge
    assert now["wifi_ma"] is None


def test_battery_counter_is_read_once_a_day_and_after_a_charge():
    import datetime as _dt
    clock = {"now": 10_000_000.0}
    dt_util = types.SimpleNamespace(utcnow=lambda: _dt.datetime.fromtimestamp(clock["now"], _dt.timezone.utc))
    ns = _class_methods(OTA, "OtaManager", {"_counter_due"},
                        {"dt_util": dt_util, "COUNTER_EVERY_S": 86400, "COUNTER_RETRY_S": 3600})

    class M:
        counter_supported = True
        wifi_live = False
        _counter_try = 0.0
        on_battery: dict = {}
        bat_counter: dict = {}
        pct = 97

        def data_value(self, key):
            return self.pct

    M.due = ns["_counter_due"]
    m = M()
    assert m.due()                                               # never read
    m._counter_try = clock["now"]                                # a missed window: not again on every wake
    assert not m.due()
    clock["now"] += 3601
    assert m.due()
    m.bat_counter = {"at": clock["now"]}
    m._counter_try = 0.0
    assert not m.due()
    m.on_battery = {"since": clock["now"] + 10}                  # off the charger: the last discharge is ready
    assert m.due()
    m.on_battery = {}
    clock["now"] += 86401
    assert m.due()
    m.pct = 10                                                   # an almost empty battery is left alone
    assert not m.due()
    m.pct, m.wifi_live = 97, True
    assert not m.due()
    m.wifi_live, m.counter_supported = False, False              # firmware before 1.11.0
    assert not m.due()



def test_the_panel_asks_for_a_fresh_counter_at_most_every_ten_minutes():
    import datetime as _dt
    clock = {"now": 10_000_000.0}
    dt_util = types.SimpleNamespace(utcnow=lambda: _dt.datetime.fromtimestamp(clock["now"], _dt.timezone.utc))
    ns = _class_methods(OTA, "OtaManager", {"request_counter"}, {"dt_util": dt_util, "COUNTER_ASK_S": 600})

    class M:
        counter_supported = True
        wifi_live = False
        _need_counter = False
        started = 0

        def _ensure_worker(self):
            self.started += 1

    M.ask = ns["request_counter"]
    m = M()
    m.bat_counter = {"at": clock["now"] - 599}                   # just read
    m.ask()
    assert not m._need_counter and m.started == 0
    m.bat_counter = {"at": clock["now"] - 601}
    m.ask()
    m.ask()                                                      # opened twice: one connection
    assert m._need_counter and m.started == 1
    m._need_counter, m.counter_supported = False, False          # firmware before 1.11.0
    m.ask()
    assert not m._need_counter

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
