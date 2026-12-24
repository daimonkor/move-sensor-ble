"""Счётчик расхода батареи (прошивка 1.11.0+: li_battery counter, BLE-команда 0x18).

Датчика тока на плате нет: прошивка считает запуски, время работы и сна от зарядки до зарядки и после каждого
разряда поправляет токи по тому, сколько отдала батарея. Часть 0 — разряд с последней зарядки и выученные токи,
часть 1 — прошлый законченный разряд.
Формат (little-endian): флаги (бит 0 — разряд есть), часы ×10 u16, запусков u24, секунд работы u24, % в начале,
% сейчас, средний ток мА ×100 u16; у части 0 ещё разрядов u8, ток сна мкА u16, ток работы мА ×10 u16.
Часть 2 (прошивка 1.12.0+) — Wi-Fi: флаги (бит 0 — этот разряд есть, бит 1 — прошлый), секунд с Wi-Fi за этот разряд u24,
за прошлый u24, выученный ток Wi-Fi мА ×10 u16.
0xFFFF — неизвестно.
"""

from __future__ import annotations

from datetime import datetime, timezone

SIZE = {0: 18, 1: 13, 2: 9}
SHOWN = ("hours", "starts", "start_s", "start_pct", "pct", "ma", "wifi_s")


def _u(raw: bytes, at: int, size: int) -> int | None:
    v = int.from_bytes(raw[at:at + size], "little")
    return None if v == (1 << (8 * size)) - 1 else v


def decode(part: int, raw: bytes) -> dict | None:
    """Ответ датчика (без кода команды и статуса) -> словарь; None — не ответ счётчика."""
    if len(raw) < SIZE[part]:
        return None
    running = bool(raw[0] & 1)
    starts, awake = _u(raw, 3, 3), _u(raw, 6, 3)
    ma = _u(raw, 11, 2)
    out = {
        "running": running,
        "hours": round((_u(raw, 1, 2) or 0) / 10, 1),
        "starts": starts,
        "start_s": round(awake / starts, 1) if starts and awake is not None else None,
        "awake_h": round(awake / 3600, 1) if awake is not None else None,
        "awake_s": awake,
        "start_pct": raw[9],
        "pct": raw[10],
        "ma": ma / 100 if ma else None,
    }
    if part == 0:
        sleep_ua, awake_ma = _u(raw, 14, 2), _u(raw, 16, 2)
        out["learned"] = raw[13]                                            # сколько разрядов уже учтено
        out["sleep_ma"] = None if sleep_ua is None else sleep_ua / 1000
        out["awake_ma"] = None if awake_ma is None else awake_ma / 10
    return out if running or part == 0 else None


def add_wifi(now: dict, last: dict | None, raw: bytes) -> None:
    """Часть 2: время с Wi-Fi у этого и прошлого разряда и выученный ток Wi-Fi. Минуты с Wi-Fi — не «запуски»:
    из длительности одного запуска их вычитаем."""
    if len(raw) < SIZE[2]:
        return
    ma = _u(raw, 7, 2)
    now["wifi_ma"] = None if ma is None else ma / 10
    for d, bit, at in ((now, 1, 1), (last, 2, 4)):
        if d and raw[0] & bit:
            d["wifi_s"] = _u(raw, at, 3)
            if d["starts"] and d["awake_s"] is not None and d["wifi_s"]:
                d["start_s"] = round(max(0, d["awake_s"] - d["wifi_s"]) / d["starts"], 1)


def _iso(ts: float | None) -> str | None:
    return datetime.fromtimestamp(ts, timezone.utc).isoformat() if ts else None


def info(now: dict, last: dict | None, cycle: dict, at: float | None, shown_pct=None) -> dict:
    """Атрибуты для панели. shown_pct — процент, который датчик показывает: в счётчике лежит «сырой» по напряжению,
    он после Wi-Fi возвращается вверх, а показанный без зарядки только падает (24.12: 92 и 89 % в одном окне). Даты прошлого разряда — по Home Assistant (cycle = last_cycle): у датчика календаря нет."""
    out = {
        "updated": _iso(at),
        "learned": now["learned"],
        "sleep_ma": now["sleep_ma"],
        "awake_ma": now["awake_ma"],
        "wifi_ma": now.get("wifi_ma"),
        "now": {k: now.get(k) for k in SHOWN} if now["running"] else None,
        "last": {k: last.get(k) for k in SHOWN} if last else None,
    }
    if out["now"] and shown_pct is not None:
        out["now"]["pct"] = round(shown_pct)
    days = cycle.get("days")
    # даты — только того же самого разряда: длительность по HA и по датчику сходится
    if last and days and abs(days * 24 - last["hours"]) <= 0.25 * last["hours"]:
        out["last"] |= {"since": _iso(cycle["since"]), "end": _iso(cycle["end"])}
    return out
