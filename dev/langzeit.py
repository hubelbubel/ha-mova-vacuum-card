#!/usr/bin/env python3
"""Erfundene Reinigungen über gut ein Jahr, für Simulator, Vorschau und Sandkasten.

Jeder Tag hat seinen eigenen Zufall (Roboter und Datum), deshalb erzeugen Simulator, Vorschau und
Sandkasten dieselben Läufe, auch in getrennten Prozessen. Uhrzeiten gelten in Europe/Berlin wie
im Sandkasten.

- Der Simulator nimmt die letzten 20 als Verlauf des Add-ons (`cleaning_history`).
- Vorschau und Sandkasten bauen daraus das Archiv der Integration (mit Räumen, letzte 70 Tage)
  und die Langzeitstatistik von Home Assistant (Summen der Sensoren Fläche, Zeit, Anzahl).

Aufruf im Sandkasten (dev/sandbox.json):
  python dev/langzeit.py speicher <HA-Konfigordner>   Archiv-Speicher vor dem Start schreiben
  python dev/langzeit.py statistik                     Websocket-Befehle für den Statistik-Import
"""

from __future__ import annotations

from dataclasses import dataclass, replace
from datetime import date, datetime, timedelta
import json
from pathlib import Path
import random
import sys
import time
from typing import Any
from zoneinfo import ZoneInfo

TZ = ZoneInfo("Europe/Berlin")
TAGE = 400
"""So weit reicht die erfundene Geschichte zurück."""
ARCHIV_TAGE = 70
"""So alt ist das Archiv der Integration in Vorschau und Sandkasten."""
URLAUB = (date(2026, 8, 3), date(2026, 8, 16))
"""Zwei Wochen ohne Reinigung: sichtbar als Lücke im Verlauf."""


@dataclass
class Lauf:
    start: int
    minuten: int
    flaeche: int
    raeume: list[int]
    ganz: bool
    fertig: bool
    verfahren: str


def flaeche(raum: Any) -> float:
    """m² eines Raums der erfundenen Wohnung (Rasterzellen zu 5 cm)."""
    return (raum.x1 - raum.x0 + 1) * (raum.y1 - raum.y0 + 1) * 0.0025


def _tagesplan(
    mittel: bool, tag: date, rng: random.Random, ids: list[int]
) -> list[tuple[int, int, list[int]]]:
    """(Stunde, Minute, Räume) eines Tages; leere Liste der Räume heißt: ganze Wohnung."""
    plan: list[tuple[int, int, list[int]]] = []
    wt = tag.weekday()
    if mittel:
        # E40: Mo, Mi, Fr vormittags alles, samstags Küche und Bad, abends manchmal die Küche.
        if wt in (0, 2, 4) and rng.random() < 0.9:
            plan.append((9 + rng.randint(0, 1), rng.choice((0, 15, 30, 45)), []))
        if wt == 5 and rng.random() < 0.8:
            plan.append((11, rng.choice((0, 20, 40)), [2, 5]))
        if rng.random() < 0.18:
            plan.append((19, rng.choice((10, 30, 50)), [2]))
    else:
        # E30: Di und Do nachmittags alles, sonntags Schlafzimmer und Bad.
        if wt in (1, 3) and rng.random() < 0.85:
            plan.append((14 + rng.randint(0, 2), rng.choice((0, 30)), []))
        if wt == 6 and rng.random() < 0.7:
            plan.append((10, rng.choice((15, 45)), [1, 4]))
    return [(h, m, [r for r in raeume if r in ids]) for h, m, raeume in plan]


def laeufe(roboter: Any, jetzt: float | None = None, tage: int = TAGE) -> list[Lauf]:
    """Läufe der letzten `tage` Tage bis jetzt (nur beendete), älteste zuerst."""
    jetzt = time.time() if jetzt is None else jetzt
    heute = datetime.fromtimestamp(jetzt, TZ).date()
    groesse = {r.room_id: flaeche(r) for r in roboter.wohnung.raeume}
    ids = sorted(groesse)
    out: list[Lauf] = []
    for n in range(tage, -1, -1):
        tag = heute - timedelta(days=n)
        if URLAUB[0] <= tag <= URLAUB[1]:
            continue
        rng = random.Random(f"{roboter.did}-{tag.isoformat()}")
        for stunde, minute, auswahl in _tagesplan(roboter.reinigungsmittel, tag, rng, ids):
            start = int(
                datetime(tag.year, tag.month, tag.day, stunde, minute, tzinfo=TZ).timestamp()
            )
            ganz = not auswahl
            raeume = auswahl or ids
            qm = sum(groesse[r] for r in raeume) * rng.uniform(0.85, 0.98)
            fertig = rng.random() > 0.06
            if not fertig:
                raeume = raeume[: max(1, len(raeume) // 2)]
                qm *= 0.45
            minuten = round(qm * rng.uniform(0.9, 1.3)) + 2
            if start + minuten * 60 + 600 > jetzt:
                continue
            verfahren = rng.choice(("Default mode", "Default mode", "Cleangenius"))
            out.append(Lauf(start, minuten, round(qm), sorted(raeume), ganz, fertig, verfahren))
    if len(out) > 1:
        # Die letzten zwei: „Erst saugen, dann wischen“, dazwischen 6 Minuten Mopp-Wäsche.
        out[-2] = replace(out[-1], start=out[-1].start - (out[-1].minuten + 6) * 60)
    return out


def verlauf(liste: list[Lauf]) -> dict[str, dict[str, Any]]:
    """Die letzten 20 Läufe als Attribute von `sensor.<P>_cleaning_history` (wie das Add-on)."""
    out: dict[str, dict[str, Any]] = {}
    for lauf in liste[-20:]:
        key = datetime.fromtimestamp(lauf.start, TZ).strftime("%m-%d %H:%M")
        out[key] = {
            "timestamp": lauf.start,
            "cleaning_time": f"{lauf.minuten} min",
            "cleaned_area": f"{lauf.flaeche} m²",
            "status": "Cleaning" if lauf.ganz else "Room cleaning",
            "completed": lauf.fertig,
            "cleanup_method": lauf.verfahren,
            "blocked_rooms": {},
            "multiple_cleaning_time": 1,
            "pet": False,
        }
    return out


def archiv(roboter: Any, liste: list[Lauf], jetzt: float | None = None) -> dict[str, Any]:
    """Inhalt von `.storage/mova_cockpit.<did>.archiv` wie von `archiv.py` gesammelt."""
    jetzt = time.time() if jetzt is None else jetzt
    ab = jetzt - ARCHIV_TAGE * 86400
    return {
        "laeufe": [
            {
                "start": float(lauf.start),
                "minuten": lauf.minuten,
                "flaeche": lauf.flaeche,
                "fertig": lauf.fertig,
                "art": "Cleaning" if lauf.ganz else "Room cleaning",
                "verfahren": lauf.verfahren,
                "raeume": lauf.raeume,
            }
            for lauf in liste
            if lauf.start >= ab
        ],
        "wechsel": {},
        "raumnamen": {str(r.room_id): r.name for r in roboter.wohnung.raeume},
    }


# Sensor, Einheit, Einheitenklasse des Recorders, Beitrag eines Laufs
SUMMEN = (
    ("total_cleaned_area", "m²", "area", lambda lauf: lauf.flaeche),
    ("total_cleaning_time", "min", "duration", lambda lauf: lauf.minuten),
    ("cleaning_count", "x", None, lambda _lauf: 1),
)


def stunden_summen(
    roboter: Any, liste: list[Lauf], wert: Any, stand: float
) -> list[dict[str, Any]]:
    """Stundenwerte der Langzeitstatistik: je Stunde mit Läufen `state` und fortlaufende `sum`.

    `stand` ist der heutige Wert des Sensors; früher war er um die späteren Läufe kleiner.
    """
    je_stunde: dict[int, float] = {}
    for lauf in liste:
        stunde = lauf.start - lauf.start % 3600
        je_stunde[stunde] = je_stunde.get(stunde, 0) + wert(lauf)
    gesamt = sum(je_stunde.values())
    zeilen = []
    summe = 0.0
    for stunde in sorted(je_stunde):
        summe += je_stunde[stunde]
        zeilen.append(
            {
                "start": datetime.fromtimestamp(stunde, TZ).isoformat(),
                "state": round(stand - gesamt + summe, 1),
                "sum": round(summe, 1),
            }
        )
    return zeilen


def statistik_befehle(jetzt: float | None = None) -> list[dict[str, Any]]:
    """`recorder/import_statistics` je Roboter und Summen-Sensor (letzte volle Stunde ausgenommen)."""
    sys.path.insert(0, str(Path(__file__).resolve().parent))
    import simulator as sim

    jetzt = time.time() if jetzt is None else jetzt
    befehle = []
    for r in sim.ROBOTER:
        # Die laufende Stunde rechnet der Recorder selbst.
        liste = [lauf for lauf in laeufe(r, jetzt) if lauf.start < jetzt - jetzt % 3600 - 3600]
        for sensor, einheit, klasse, wert in SUMMEN:
            befehle.append(
                {
                    "type": "recorder/import_statistics",
                    "metadata": {
                        "mean_type": 0,
                        "has_sum": True,
                        "name": None,
                        "source": "recorder",
                        "statistic_id": f"sensor.{r.p}_{sensor}",
                        "unit_class": klasse,
                        "unit_of_measurement": einheit,
                    },
                    "stats": stunden_summen(r, liste, wert, float(r.sensoren[sensor])),
                }
            )
    return befehle


def _periode(start: int, periode: str) -> int:
    """Beginn der Woche (Montag) bzw. des Monats in Millisekunden, wie Home Assistant einteilt."""
    tag = datetime.fromtimestamp(start, TZ).date()
    tag = tag - timedelta(days=tag.weekday()) if periode == "week" else tag.replace(day=1)
    return int(datetime(tag.year, tag.month, tag.day, tzinfo=TZ).timestamp() * 1000)


def perioden_antworten(jetzt: float | None = None) -> dict[str, dict[str, list[dict[str, Any]]]]:
    """Antworten von `recorder/statistics_during_period` (Zuwachs je Woche und Monat) für die Vorschau."""
    sys.path.insert(0, str(Path(__file__).resolve().parent))
    import simulator as sim

    jetzt = time.time() if jetzt is None else jetzt
    out: dict[str, dict[str, list[dict[str, Any]]]] = {"week": {}, "month": {}}
    for r in sim.ROBOTER:
        liste = laeufe(r, jetzt)
        for sensor, _einheit, _klasse, wert in SUMMEN:
            for periode, zeilen in out.items():
                je: dict[int, float] = {}
                for lauf in liste:
                    beginn = _periode(lauf.start, periode)
                    je[beginn] = je.get(beginn, 0) + wert(lauf)
                zeilen[f"sensor.{r.p}_{sensor}"] = [
                    {"start": k, "change": v} for k, v in sorted(je.items())
                ]
    return out


def speicher_schreiben(konfig: Path, jetzt: float | None = None) -> None:
    """Archiv-Speicher der Integration für beide Roboter anlegen (vor dem Start von HA)."""
    sys.path.insert(0, str(Path(__file__).resolve().parent))
    import simulator as sim

    ordner = konfig / ".storage"
    ordner.mkdir(parents=True, exist_ok=True)
    for r in sim.ROBOTER:
        key = f"mova_cockpit.{r.did}.archiv"
        inhalt = {
            "version": 1,
            "minor_version": 1,
            "key": key,
            "data": archiv(r, laeufe(r, jetzt), jetzt),
        }
        (ordner / key).write_text(json.dumps(inhalt, ensure_ascii=False))
        key = f"mova_cockpit.{r.did}.wege"
        inhalt = {**inhalt, "key": key, "data": {"wege": wege(r, laeufe(r, jetzt)), "offen": {}}}
        (ordner / key).write_text(json.dumps(inhalt))


def wege(roboter: Any, liste: list[Lauf]) -> dict[str, dict[str, Any]]:
    """Fahrwege der letzten zwei Läufe, als wären sie „Erst saugen, dann wischen“."""
    import kartenbild as kb

    w = roboter.wohnung
    out: dict[str, dict[str, Any]] = {}
    for lauf, art, abstand in zip(liste[-2:], ("saugen", "wischen"), (6, 8), strict=True):
        teile = [
            {"art": art, "punkte": [v for p in kb.bahn(w, raum, abstand) for v in p]}
            for raum in w.raeume[:4]
        ]
        out[str(lauf.start)] = {"karte": None, "karte_gilt": True, "punkte": [], "spur": teile}
    out[str(liste[-1].start)]["folgt"] = float(liste[-2].start)
    return out


def main() -> int:
    if len(sys.argv) >= 3 and sys.argv[1] == "speicher":
        speicher_schreiben(Path(sys.argv[2]))
        return 0
    if len(sys.argv) == 2 and sys.argv[1] == "statistik":
        print(json.dumps(statistik_befehle()))
        return 0
    print(__doc__)
    return 2


if __name__ == "__main__":
    sys.exit(main())
