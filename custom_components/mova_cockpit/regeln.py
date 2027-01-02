"""Regeln ohne Home Assistant: Aufträge, Befehle an den Sauger, wann eine Meldung fällig ist.

Ein Auftrag ist das, was in der Karte gewählt ist (Ziel, Wiederholungen, Einstellungen). Er wird
als Favorit gespeichert, geplant oder sofort ausgeführt.
"""

from __future__ import annotations

from collections.abc import Mapping
from dataclasses import dataclass
import math
import re
from typing import Any, Literal

type Ziel = Literal["alles", "raeume", "zonen", "punkt"]
ZIELE: tuple[Ziel, ...] = ("alles", "raeume", "zonen", "punkt")

ZONE_MIN_MM = 100
MAX_ZONEN = 10
COORD = 32767
MAX_FAVORITEN = 20
MAX_PLAENE = 20
NAME_MAX = 40

# Einstellungen, die ein Auftrag mitnimmt, in der Reihenfolge, in der sie gesetzt werden:
# CleanGenius zuerst (es sperrt sonst Saugstärke und Wasser), dann Modus, dann der Rest.
EINSTELLUNGEN: tuple[tuple[str, str], ...] = (
    ("cleangenius", "select"),
    ("cleangenius_mode", "select"),
    ("cleaning_mode", "select"),
    ("cleaning_route", "select"),
    ("max_suction_power", "switch"),
    ("suction_level", "select"),
    ("mop_pad_humidity", "select"),
    ("wetness_level", "number"),
)
EINSTELLUNG_DOMAIN = dict(EINSTELLUNGEN)
WASSER_MAX = 32

# Zustände des Saugers, in denen ein neuer Auftrag nicht startet.
BESCHAEFTIGT = frozenset({"cleaning", "paused", "unavailable", "unknown"})
# Zustände, in denen der Sauger (noch) nicht erreichbar ist; ein fälliger Plan wartet dann.
NICHT_ERREICHBAR = frozenset({"unavailable", "unknown"})


class AuftragFehler(ValueError):
    """Auftrag ist unvollständig oder ungültig; `key` ist der Übersetzungsschlüssel."""

    def __init__(self, key: str) -> None:
        super().__init__(key)
        self.key = key


def _coord(v: Any) -> int:
    return max(-COORD, min(COORD, round(float(v))))


def _zone(z: Any) -> list[int]:
    if not isinstance(z, (list, tuple)) or len(z) != 4:
        raise AuftragFehler("zone_ungueltig")
    x0, y0, x1, y1 = (_coord(v) for v in z)
    x0, x1 = sorted((x0, x1))
    y0, y1 = sorted((y0, y1))
    if x1 - x0 <= ZONE_MIN_MM:
        mid = (x0 + x1) // 2
        x0, x1 = mid - ZONE_MIN_MM, mid + ZONE_MIN_MM
    if y1 - y0 <= ZONE_MIN_MM:
        mid = (y0 + y1) // 2
        y0, y1 = mid - ZONE_MIN_MM, mid + ZONE_MIN_MM
    return [_coord(x0), _coord(y0), _coord(x1), _coord(y1)]


def auftrag(daten: Mapping[str, Any]) -> dict[str, Any]:
    """Prüft und vereinheitlicht einen Auftrag (aus einem Dienstaufruf oder dem Speicher)."""
    ziel = daten.get("ziel", "alles")
    if ziel not in ZIELE:
        raise AuftragFehler("ziel_ungueltig")
    out: dict[str, Any] = {
        "ziel": ziel,
        "wiederholungen": min(3, max(1, int(daten.get("wiederholungen", 1) or 1))),
    }
    if ziel == "raeume":
        raeume = [int(r) for r in daten.get("raeume") or []]
        if not raeume:
            raise AuftragFehler("raeume_fehlen")
        out["raeume"] = list(dict.fromkeys(raeume))
        namen = [str(n) for n in daten.get("raumnamen") or []]
        if namen:
            out["raumnamen"] = namen[: len(out["raeume"])]
    elif ziel == "zonen":
        zonen = [_zone(z) for z in daten.get("zonen") or []]
        if not zonen:
            raise AuftragFehler("zonen_fehlen")
        if len(zonen) > MAX_ZONEN:
            raise AuftragFehler("zu_viele_zonen")
        out["zonen"] = zonen
    elif ziel == "punkt":
        punkt = daten.get("punkt")
        if not isinstance(punkt, (list, tuple)) or len(punkt) != 2:
            raise AuftragFehler("punkt_fehlt")
        out["punkt"] = [_coord(punkt[0]), _coord(punkt[1])]
    einstellungen = {
        str(k): str(v)
        for k, v in (daten.get("einstellungen") or {}).items()
        if k in EINSTELLUNG_DOMAIN and v not in (None, "")
    }
    if "wetness_level" in einstellungen:
        # Feinstufe 1 bis 32; sie schließt die grobe Stufe ein.
        einstellungen["wetness_level"] = str(
            min(WASSER_MAX, max(1, round(float(einstellungen["wetness_level"]))))
        )
        einstellungen.pop("mop_pad_humidity", None)
    if einstellungen:
        out["einstellungen"] = einstellungen
    return out


def befehl(vacuum: str, a: Mapping[str, Any]) -> tuple[str, dict[str, Any]]:
    """Dienst des Saugers und seine Daten für einen geprüften Auftrag."""
    r = a["wiederholungen"]
    match a["ziel"]:
        case "raeume":
            params: dict[str, Any] = {"segments": a["raeume"], "repeats": r}
            return "send_command", {
                "entity_id": vacuum,
                "command": "clean_segment",
                "params": params,
            }
        case "zonen":
            params = {"zones": a["zonen"], "repeats": r}
            return "send_command", {"entity_id": vacuum, "command": "clean_zone", "params": params}
        case "punkt":
            params = {"points": [a["punkt"]], "repeats": r}
            return "send_command", {"entity_id": vacuum, "command": "clean_spot", "params": params}
    return "start", {"entity_id": vacuum}


def namensteil(entity_id: str) -> str:
    """`vacuum.mova_e40_ultra` → `mova_e40_ultra` (Präfix der Entitäten des Add-ons)."""
    return entity_id.split(".", 1)[1]


def name_ok(name: Any) -> str:
    text = re.sub(r"\s+", " ", str(name or "")).strip()
    if not text:
        raise AuftragFehler("name_fehlt")
    return text[:NAME_MAX]


# Meldungen

EREIGNISSE: tuple[str, ...] = (
    "fertig",
    "fehler",
    "pause",
    "wartung",
    "station",
    "plan",
    "offline",
)
STANDARD_EREIGNISSE: tuple[str, ...] = ("fertig", "fehler", "pause", "wartung", "station", "plan")


def mit_pause(optionen: Mapping[str, Any], schluessel: str) -> dict[str, Any]:
    """Optionen von vor 1.4: Wer Fehler gemeldet haben will, bekommt auch ungeplante Pausen."""
    out = dict(optionen)
    gewaehlt = list(out.get(schluessel, []))
    if "fehler" in gewaehlt and "pause" not in gewaehlt:
        out[schluessel] = [e for e in EREIGNISSE if e in gewaehlt or e == "pause"]
    return out


# Wie in frontend/src/maintenance.ts: Teil und Sensor mit den verbleibenden Prozent.
TEILE: tuple[tuple[str, str], ...] = (
    ("main_brush", "main_brush_left"),
    ("side_brush", "side_brush_left"),
    ("filter", "filter_left"),
    ("sensor", "sensor_dirty_left"),
    ("wheel", "wheel_dirty_left"),
    ("mop_pad", "mop_pad_left"),
    ("silver_ion", "silver_ion_left"),
    ("tank_filter", "tank_filter_left"),
    ("squeegee", "squeegee_left"),
    ("detergent", "detergent_left"),
    ("dirty_water_channel", "dirty_water_channel_dirty_left"),
    ("deodorizer", "deodorizer_left"),
    ("water_outlet_filter", "water_outlet_filter_dirty_left"),
    ("onboard_dirty_water_tank", "onboard_dirty_water_tank_left"),
    ("fluffing_roller", "fluffing_roller_dirty_left"),
    ("roller_mop_filter", "roller_mop_filter_dirty_left"),
    ("track_cleaning", "track_cleaning_left"),
    ("washboard_cleaning", "washboard_cleaning_left"),
    ("filter_cleaning", "filter_cleaning_left"),
    ("antiscalant", "antiscalant"),
)
FAELLIG = 5
"""Ab hier (Prozent) ist ein Teil fällig, wie in der Karte."""

# Sensoren der Station und ihre Werte, die eine Meldung auslösen.
STATION: dict[str, frozenset[str]] = {
    "clean_water_tank_status": frozenset({"not_installed", "low_water"}),
    "dirty_water_tank_status": frozenset({"not_installed_or_full"}),
    "detergent_status": frozenset({"low_detergent"}),
    "dust_bag_status": frozenset({"not_installed", "check"}),
    "low_water_warning": frozenset(
        {"no_water_left", "no_water_left_after_clean", "no_water_for_clean", "tank_not_installed"}
    ),
}


def prozent(state: str | None) -> float | None:
    try:
        return float(state) if state is not None else None
    except ValueError:
        return None


def wartung_faellig(alt: str | None, neu: str | None) -> bool:
    """True, wenn ein Teil gerade fällig geworden ist (nicht beim Start, nicht wiederholt)."""
    a, n = prozent(alt), prozent(neu)
    return a is not None and n is not None and a > FAELLIG >= n


def station_problem(sensor: str, alt: str | None, neu: str | None) -> bool:
    """True, wenn ein Sensor der Station gerade in einen Problemwert gewechselt ist."""
    werte = STATION.get(sensor, frozenset())
    bekannt = alt not in (None, "unavailable", "unknown")
    return bekannt and neu in werte and alt not in werte


@dataclass(frozen=True)
class Lauf:
    """Eine Reinigung aus dem Verlauf (`sensor.<P>_cleaning_history`)."""

    start: float
    minuten: int | None
    flaeche: int | None
    fertig: bool


def _zahl(text: Any) -> int | None:
    m = re.match(r"\s*(\d+)", str(text or ""))
    return int(m.group(1)) if m else None


def letzter_lauf(attributes: Mapping[str, Any]) -> Lauf | None:
    """Jüngste Reinigung aus den Attributen des Verlaufs."""
    best: Lauf | None = None
    for v in attributes.values():
        if not isinstance(v, Mapping) or not isinstance(v.get("timestamp"), (int, float)):
            continue
        lauf = Lauf(
            start=float(v["timestamp"]),
            minuten=_zahl(v.get("cleaning_time")),
            flaeche=_zahl(v.get("cleaned_area")),
            fertig=bool(v.get("completed", True)),
        )
        if best is None or lauf.start > best.start:
            best = lauf
    return best


def menschlich(key: str) -> str:
    """`wheel_stuck` → `Wheel stuck`, für Codes ohne Übersetzung."""
    text = key.replace("_", " ").strip()
    return text[:1].upper() + text[1:]


# Archiv

WECHSEL_SPRUNG = 20
"""Steigt ein Teil um so viele Prozentpunkte auf mindestens WECHSEL_MIN, gilt es als gewechselt."""
WECHSEL_MIN = 90


def archiv_lauf(v: Mapping[str, Any]) -> dict[str, Any] | None:
    """Eintrag des Verlaufs als Lauf fürs Archiv; None, wenn er keine Startzeit hat."""
    if not isinstance(v, Mapping) or not isinstance(v.get("timestamp"), (int, float)):
        return None
    out: dict[str, Any] = {
        "start": round(float(v["timestamp"]), 1),
        "minuten": _zahl(v.get("cleaning_time")),
        "flaeche": _zahl(v.get("cleaned_area")),
        "fertig": bool(v.get("completed", True)),
        "art": str(v.get("status") or ""),
        "verfahren": str(v.get("cleanup_method") or ""),
    }
    if isinstance(v.get("multiple_cleaning_time"), int) and v["multiple_cleaning_time"] > 1:
        out["durchgaenge"] = v["multiple_cleaning_time"]
    gesperrt = v.get("blocked_rooms")
    if isinstance(gesperrt, Mapping) and gesperrt:
        out["gesperrt"] = sorted(str(k) for k in gesperrt)
    return out


def archiv_laeufe(attributes: Mapping[str, Any]) -> list[dict[str, Any]]:
    """Alle Läufe aus den Attributen des Verlaufs, älteste zuerst."""
    laeufe = [lauf for v in attributes.values() if (lauf := archiv_lauf(v)) is not None]
    return sorted(laeufe, key=lambda lauf: lauf["start"])


def gewechselt(alt: str | None, neu: str | None) -> bool:
    """True, wenn ein Verbrauchsteil gerade zurückgesetzt wurde (Sprung nach oben)."""
    a, n = prozent(alt), prozent(neu)
    return a is not None and n is not None and n >= WECHSEL_MIN and n - a >= WECHSEL_SPRUNG


def raum_ids(value: Any) -> set[int]:
    """Segmente aus einem Kartenattribut (Liste von Zahlen)."""
    if not isinstance(value, (list, tuple)):
        return set()
    return {int(v) for v in value if isinstance(v, int) and not isinstance(v, bool)}


def raumnamen(rooms: Any) -> dict[str, str]:
    """Namen der Räume aus dem Kartenattribut `rooms` (dict oder Liste von Räumen)."""
    werte = (
        rooms.values() if isinstance(rooms, Mapping) else rooms if isinstance(rooms, list) else []
    )
    out: dict[str, str] = {}
    for r in werte:
        if isinstance(r, Mapping) and isinstance(r.get("room_id"), int):
            name = r.get("custom_name") or r.get("name")
            if name:
                out[str(r["room_id"])] = str(name)
    return out


# Fahrweg: Positionen des Saugers während einer Reinigung (Kartenkoordinaten in mm).

WEG_ABSTAND_MM = 80
"""Neuer Punkt erst ab diesem Abstand zum letzten."""
WEG_MAX_PUNKTE = 4000
"""Mehr Punkte je Lauf: jeder zweite fällt weg."""
WEG_FAHRT = frozenset({"cleaning", "paused", "returning", "error"})
"""Zustände des Saugers, in denen sein Weg aufgezeichnet wird."""


def weg_punkt(pose: Any) -> tuple[int, int] | None:
    """Position aus dem Kartenattribut `vacuum_position` ({x, y, a}), sonst None."""
    if not isinstance(pose, Mapping):
        return None
    x, y = pose.get("x"), pose.get("y")
    if not all(isinstance(v, (int, float)) and not isinstance(v, bool) for v in (x, y)):
        return None
    return _coord(x), _coord(y)


def weg_anhaengen(punkte: list[int], punkt: tuple[int, int]) -> int:
    """Hängt einen Punkt an die flache Liste [x0, y0, x1, y1, …] an.

    Rückgabe: 0 = nichts geändert (zu nah am letzten Punkt), 1 = angehängt,
    2 = angehängt und ausgedünnt (die Liste ist kürzer geworden).
    """
    x, y = punkt
    if len(punkte) >= 2:
        dx, dy = x - punkte[-2], y - punkte[-1]
        if dx * dx + dy * dy < WEG_ABSTAND_MM * WEG_ABSTAND_MM:
            return 0
    punkte.extend((x, y))
    if len(punkte) // 2 <= WEG_MAX_PUNKTE:
        return 1
    paare = [punkte[i : i + 2] for i in range(0, len(punkte), 2)]
    behalten = paare[::2]
    if behalten[-1] is not paare[-1]:
        behalten.append(paare[-1])
    punkte[:] = [v for paar in behalten for v in paar]
    return 2


STATION_MM = 600
"""So nah an der Station gilt der Sauger als in der Station."""


def an_station(attributes: Mapping[str, Any]) -> bool:
    """True, wenn die Karte den Sauger in der Station zeigt."""
    sauger = weg_punkt(attributes.get("vacuum_position"))
    station = weg_punkt(attributes.get("charger_position"))
    if sauger is None or station is None:
        return False
    return math.dist(sauger, station) <= STATION_MM


def spur_rest(teile: list[dict[str, Any]], vorige: list[dict[str, Any]]) -> list[dict[str, Any]]:
    """Die Spur ohne die des vorigen Laufs, mit der sie beginnt; beide ausgedünnt.

    „Erst saugen, dann wischen“ fährt der Roboter als zwei Läufe, das Add-on hängt die Spur des
    zweiten an die des ersten. Der letzte Teil des ersten Laufs kann danach noch gewachsen sein
    (Rückweg zur Station). Beginnt die Spur anders, bleibt sie ganz.
    """
    n = len(vorige)
    if not n or len(teile) < n or teile[: n - 1] != vorige[:-1]:
        return teile
    # Der letzte Punkt bleibt beim Ausdünnen immer stehen, auch wenn er später wegfiele.
    ende = vorige[-1]["punkte"][:-2]
    gleich = teile[n - 1]["art"] == vorige[-1]["art"]
    if not gleich or teile[n - 1]["punkte"][: len(ende)] != ende:
        return teile
    return teile[n:]


AUFTRAG_PAUSE_MIN = 30
"""Minuten: Beginnt das Wischen so bald nach dem Saugen, zeigt die Karte beides zusammen."""


def gleicher_auftrag(saugen: Mapping[str, Any], wischen: Mapping[str, Any]) -> bool:
    """Gehören zwei aufeinanderfolgende Läufe nach ihren Zeiten zu „Erst saugen, dann wischen“?"""
    pause = (wischen["start"] - saugen["start"]) / 60 - (saugen.get("minuten") or 0)
    return bool(pause <= AUFTRAG_PAUSE_MIN)


SPUR_ANTEIL = 0.1
"""Ab diesem Anteil an der gefahrenen Strecke zählt eine Art (saugen, wischen)."""


def spur_art(teile: list[dict[str, Any]]) -> str | None:
    """Was der Roboter auf dieser Spur getan hat: saugen, wischen oder beides."""
    strecke: dict[str, float] = {}
    for teil in teile:
        p = teil["punkte"]
        meter = sum(math.dist(p[i : i + 2], p[i + 2 : i + 4]) for i in range(0, len(p) - 2, 2))
        strecke[teil["art"]] = strecke.get(teil["art"], 0.0) + meter
    gesamt = sum(strecke.values())
    arten = {art for art, meter in strecke.items() if gesamt and meter >= SPUR_ANTEIL * gesamt}
    return None if not arten else arten.pop() if len(arten) == 1 else "beides"


def spur_ausduennen(teile: list[dict[str, Any]]) -> list[dict[str, Any]]:
    """Genaue Spur zum Aufheben: Punkte näher als `WEG_ABSTAND_MM` am letzten fallen weg.

    Sind es danach mehr als `WEG_MAX_PUNKTE`, wächst der Abstand. Anfang und Ende bleiben.
    """
    abstand = WEG_ABSTAND_MM
    while True:
        out = [{**teil, "punkte": _mit_abstand(teil["punkte"], abstand)} for teil in teile]
        if sum(len(t["punkte"]) for t in out) <= 2 * WEG_MAX_PUNKTE or abstand > 2000:
            return out
        abstand *= 2


def _mit_abstand(punkte: list[int], abstand: int) -> list[int]:
    out = punkte[:2]
    for i in range(2, len(punkte), 2):
        dx, dy = punkte[i] - out[-2], punkte[i + 1] - out[-1]
        if dx * dx + dy * dy >= abstand * abstand or i == len(punkte) - 2:
            out.extend(punkte[i : i + 2])
    return out
