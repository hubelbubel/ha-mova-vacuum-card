#!/usr/bin/env python3
"""Simulator: MQTT-Broker und Nachbau des Add-ons MOVA Local mit zwei Robotern (`extra_robots`).

Veröffentlicht über MQTT-Discovery dieselben Entitäten wie das Add-on (`discovery_set: all`,
Namen und Themen wie in dessen discovery.py), mit erfundener Wohnung als Kartenbild, und
reagiert auf Befehle: Start lässt den Roboter durch die Räume fahren, Station wäscht und
trocknet, Auswahlen ändern ihren Wert. Dazu eine Attrappe der HTTP-API (GET /api/state, Räume mit
Einstellungen und Reihenfolge unter /api/rooms wie `rooms.py` des Add-ons, die Karte in
`karten_api.py`). Sie antwortet wie der Fork `ha-mova-local` ab 0.4.0 mit `?robot=` für beide
Roboter, mit `--alt` wie das ursprüngliche Add-on nur für den ersten und ohne Karte.

Aufruf (im Hauptordner, in der .venv):  python dev/simulator.py [--alt]
Broker: 127.0.0.1:1883 ohne Anmeldung. API: 127.0.0.1:8099 für beide Roboter.
"""

from __future__ import annotations

import asyncio
from dataclasses import dataclass, field
import json
import logging
import math
from pathlib import Path
import sys
import threading
import time
from typing import Any

from aiohttp import web
from amqtt.broker import Broker
import paho.mqtt.client as mqtt

sys.path.insert(0, str(Path(__file__).parent))
import karten_api
import kartenbild as kb
import langzeit

PREFIX = "homeassistant"
BASE = "mova_local"
TICK = 0.5
SCHRITT_MM = 450  # je Tick; echt ist der Roboter etwa zehnmal langsamer

log = logging.getLogger("simulator")

# Leere Spalten links im Kartenbild, dort liegt die falsche Fläche der nicht aufgeräumten Karte.
RAND = 16

SENSORS: dict[str, tuple[str, str | None, str | None, str | None]] = {
    "state": ("State", None, None, None),
    "task_status": ("Task Status", None, None, None),
    "battery_level": ("Battery Level", "%", "battery", "measurement"),
    "charging_status": ("Charging Status", None, None, None),
    "cleaning_progress": ("Cleaning Progress", "%", None, None),
    "cleaning_time": ("Cleaning Time", "min", "duration", None),
    "cleaned_area": ("Cleaned Area", "m²", "area", None),
    "current_room": ("Current Room", None, None, None),
    "error": ("Error", None, None, None),
    "clean_water_tank_status": ("Clean Water Tank Status", None, None, None),
    "dirty_water_tank_status": ("Dirty Water Tank Status", None, None, None),
    "dust_bag_status": ("Dust Bag Status", None, None, None),
    "detergent_status": ("Detergent Status", None, None, None),
    "self_wash_base_status": ("Self-Wash Base Status", None, None, None),
    "auto_empty_status": ("Auto Empty Status", None, None, None),
    "low_water_warning": ("Low Water Warning", None, None, None),
    "drying_progress": ("Drying Progress", "%", None, None),
    "drying_left": ("Drying Left", "min", "duration", None),
    "mop_pad": ("Mop Pad", None, None, None),
    "main_brush_left": ("Main Brush", "%", None, None),
    "side_brush_left": ("Side Brush", "%", None, None),
    "filter_left": ("Filter", "%", None, None),
    "sensor_dirty_left": ("Sensor Cleaning", "%", None, None),
    "wheel_dirty_left": ("Wheel Cleaning", "%", None, None),
    "main_brush_time_left": ("Main Brush Time Left", "h", "duration", None),
    "side_brush_time_left": ("Side Brush Time Left", "h", "duration", None),
    "filter_time_left": ("Filter Time Left", "h", "duration", None),
    "sensor_dirty_time_left": ("Sensor Dirty Time Left", "h", "duration", None),
    "wheel_dirty_time_left": ("Wheel Dirty Time Left", "h", "duration", None),
    "cleaning_count": ("Cleaning Count", "x", None, "total_increasing"),
    "total_cleaned_area": ("Total Cleaned Area", "m²", "area", "total_increasing"),
    "total_cleaning_time": ("Total Cleaning Time", "min", "duration", "total_increasing"),
    "first_cleaning_date": ("First Cleaning Date", None, "timestamp", None),
    "cleaning_history": ("Cleaning History", None, "timestamp", None),
    "antiscalant": ("Antiscalant", "%", None, "measurement"),
    "scale_inhibitor_time_left": ("Antiscalant Time Left", "h", "duration", None),
    "second_clean_status": ("Second clean status", None, None, None),
    "schedules": ("Schedules", None, None, None),
    "shortcuts": ("Shortcuts", None, None, None),
}
# Weitere Teile wie in station.py des Add-ons: Teil -> (Name, Schlüssel der Sensoren, Lebensdauer in h).
# Es gibt sie nur, wenn der Roboter sie meldet (Werte in neuer_roboter).
TEILE: dict[str, tuple[str, str, int]] = {
    "mop_pad": ("Mop Pad", "mop_pad", 80),
    "silver_ion": ("Silver Ion", "silver_ion", 365),
    "tank_filter": ("Tank Filter", "tank_filter", 150),
    "squeegee": ("Squeegee", "squeegee", 300),
    "detergent": ("Detergent", "detergent", 60),
    "dirty_water_channel": ("Dirty Water Channel", "dirty_water_channel_dirty", 30),
    "deodorizer": ("Deodorizer", "deodorizer", 180),
    "water_outlet_filter": ("Water Outlet Filter", "water_outlet_filter_dirty", 60),
}
# Lebensdauer der Grundteile in h, für das Zurücksetzen.
LEBENSDAUER = {"main_brush": 300, "side_brush": 200, "filter": 150, "sensor": 30, "wheel": 30}
SELECTS: dict[str, tuple[str, list[str]]] = {
    "cleangenius": ("CleanGenius", ["off", "routine_cleaning", "deep_cleaning"]),
    "cleaning_mode": (
        "Cleaning Mode",
        ["sweeping", "mopping", "sweeping_and_mopping", "mopping_after_sweeping"],
    ),
    "suction_level": ("Suction Level", ["quiet", "standard", "strong", "turbo"]),
    "mop_pad_humidity": ("Mop Pad Humidity", ["slightly_dry", "moist", "wet"]),
    "cleaning_route": ("Route", ["quick", "standard", "intensive", "deep"]),
    "mop_temperature": ("Mop Temperature", ["normal", "warm"]),
    "cleangenius_mode": ("CleanGenius Mode", ["vacuum_and_mop", "mop_after_vacuum"]),
    "auto_empty_mode": (
        "Auto Empty Mode",
        ["off", "standard", "intelligent", "low_frequency", "high_frequency"],
    ),
    "drying_time": ("Drying Time", ["1h", "2h", "3h", "4h"]),
    "washing_mode": ("Washing Mode", ["light", "standard", "deep", "ultra_washing"]),
    "water_temperature": ("Water Temperature", ["normal", "mild", "warm", "hot"]),
    "carpet_cleaning": ("Carpet Cleaning", ["avoidance", "adaptation", "remove_mop", "cross"]),
    "self_clean_frequency": (
        "Self-Clean Frequency",
        ["by_area", "by_time", "by_room", "intelligent"],
    ),
    "battery_charge_level": ("Battery Charge Level", ["80%", "90%", "100%"]),
    "auto_lds_coverage": ("Auto LDS Coverage", ["off", "security", "extreme"]),
}
# Steuert die Karte selbst; alle anderen Auswahlen, Schalter, Zahlen und Texte sind Einstellungen
# (entity_category config wie in settings.py des Add-ons).
KARTE = {"cleangenius", "cleaning_mode", "suction_level", "mop_pad_humidity", "max_suction_power"}
SWITCHES = {
    "auto_mount_mop": "Auto Mop Mounting",
    "max_suction_power": "Max Suction Power",
    "customized_cleaning": "Customized Cleaning",
    "child_lock": "Child Lock",
    "dnd": "Do Not Disturb",
    "carpet_boost": "Carpet Boost",
    "resume_cleaning": "Resume Cleaning",
    "side_reach": "Side Reach",
    "intensive_carpet_cleaning": "Intensive Carpet Cleaning",
    "obstacle_avoidance": "Obstacle Avoidance",
    "ai_obstacle_detection": "AI Obstacle Detection",
    "ai_pet_detection": "AI Pet Detection",
    "self_clean_enabled": "Self-Clean",
    "auto_drying": "Auto Drying",
    "hot_washing": "Hot Washing",
    "off_peak_charging": "Off-Peak Charging",
    "voice_assistant": "Voice Assistant",
}
NUMBERS = {
    "volume": ("Volume", 0, 100, 1, "%"),
    "wetness_level": ("Wetness Level", 1, 32, 1, None),
    "self_clean_area": ("Self-Clean Area", 10, 35, 1, "m²"),
    "auto_empty_area": ("Auto Empty Area", 5, 15, 1, "m²"),
}
TEXTS = {
    "dnd_start": "DND Start",
    "dnd_end": "DND End",
    "off_peak_charging_start": "Off-Peak Charging Start",
    "off_peak_charging_end": "Off-Peak Charging End",
}
BUTTONS = {
    "start_auto_empty": "Start Auto Empty",
    "self_clean": "Self Clean",
    "manual_drying": "Manual Drying",
    "base_station_cleaning": "Base Station Cleaning",
    "skip_current_area": "Skip current area",
    "mop_again_dirty_areas": "Mop again (dirty areas)",
    "clear_warning": "Clear Warning",
    "reset_antiscalant": "Reset antiscalant",
    **{
        f"reset_{p}": f"Reset {n}"
        for p, n in (
            ("main_brush", "Main Brush"),
            ("side_brush", "Side Brush"),
            ("filter", "Filter"),
            ("sensor", "Sensor"),
            ("wheel", "Wheel"),
        )
    },
}
FAN = ["silent", "standard", "strong", "turbo"]
GENIUS_LOCKED = (
    "cleaning_mode",
    "suction_level",
    "mop_pad_humidity",
    "cleaning_route",
    "mop_temperature",
)


@dataclass
class Roboter:
    did: str
    name: str
    wohnung: kb.Wohnung
    reinigungsmittel: bool
    resets_aktiv: bool = True
    sensoren: dict[str, Any] = field(default_factory=dict)
    attribute: dict[str, dict[str, Any]] = field(default_factory=dict)
    auswahl: dict[str, str] = field(default_factory=dict)
    schalter: dict[str, bool] = field(default_factory=dict)
    zahlen: dict[str, int] = field(default_factory=dict)
    texte: dict[str, str] = field(default_factory=dict)
    teile: dict[str, tuple[int, int]] = field(default_factory=dict)  # Teil -> (%, h)
    vacuum: str = "docked"
    pose: dict[str, int] = field(default_factory=dict)
    bahn: list[tuple[int, int, int]] = field(default_factory=list)  # x, y, Raum-ID (0 = Heimweg)
    auftrag: list[int] = field(default_factory=list)
    erledigt: list[int] = field(default_factory=list)
    gesamt: int = 1  # Punkte der Bahn bei Start, für den Fortschritt
    ziel_fahrt: bool = False
    start_zeit: float = 0.0
    station_bis: float = 0.0
    station_art: str = "idle"
    raum_werte: dict[int, list[int]] = field(default_factory=dict)
    """Raum -> [Saugkraft 0-3, Wasser roh (5/16/27), Durchgänge, Art 0-2] wie `customeClean`."""
    reihenfolge: list[int] = field(default_factory=list)

    @property
    def p(self) -> str:
        return self.name.lower().replace(" ", "_")

    @property
    def base(self) -> str:
        return f"{BASE}/{self.did}"


def neuer_roboter(
    did: str,
    name: str,
    *,
    wohnung: kb.Wohnung,
    mittel: bool,
    resets: bool = True,
    frischwasser: str = "installed",
    teile: dict[str, tuple[int, int]] | None = None,
) -> Roboter:
    r = Roboter(did, name, wohnung, mittel, resets)
    r.teile = teile or {}
    vorgaben = {"Küche": [1, 27, 2, 2], "Bad": [1, 27, 1, 2], "Schlafzimmer": [0, 16, 1, 0]}
    vorgaben |= {"Arbeitszimmer": [2, 5, 1, 0], "Flur": [2, 16, 1, 2]}
    r.raum_werte = {x.room_id: list(vorgaben.get(x.name, [1, 16, 1, 2])) for x in wohnung.raeume}
    r.reihenfolge = [x.room_id for x in wohnung.raeume]
    r.pose = kb.station_mm(wohnung)
    r.sensoren = {
        "state": "charging_completed",
        "task_status": "completed",
        "battery_level": 100,
        "charging_status": "charging_completed",
        "cleaning_progress": 0,
        "cleaning_time": 0,
        "cleaned_area": 0,
        "current_room": None,
        "error": "no_error",
        "clean_water_tank_status": frischwasser,
        "dirty_water_tank_status": "installed",
        "dust_bag_status": "installed",
        "detergent_status": "installed" if mittel else "disabled",
        "self_wash_base_status": "idle",
        "auto_empty_status": "idle",
        "low_water_warning": "no_warning",
        "drying_progress": 0,
        "drying_left": 0,
        "mop_pad": "installed",
        "main_brush_left": 72,
        "side_brush_left": 41,
        "filter_left": 4,
        "sensor_dirty_left": 63,
        "wheel_dirty_left": 88,
        "main_brush_time_left": 216,
        "side_brush_time_left": 82,
        "filter_time_left": 6,
        "sensor_dirty_time_left": 19,
        "wheel_dirty_time_left": 26,
        "cleaning_count": 0,
        "total_cleaned_area": 0,
        "total_cleaning_time": 0,
        "first_cleaning_date": None,
        "cleaning_history": None,
        "antiscalant": 57,
        "scale_inhibitor_time_left": 86,
        "second_clean_status": "idle",
        "schedules": "2",
        "shortcuts": "1",
    }
    r.auswahl = {
        "cleangenius": "off",
        "cleaning_mode": "sweeping_and_mopping",
        "suction_level": "standard",
        "mop_pad_humidity": "moist",
        "cleaning_route": "standard",
        "mop_temperature": "normal",
        "cleangenius_mode": "vacuum_and_mop",
        "auto_empty_mode": "intelligent",
        "drying_time": "2h",
        "washing_mode": "standard",
        "water_temperature": "warm",
    }
    r.schalter = {
        "auto_mount_mop": True,
        "max_suction_power": False,
        "customized_cleaning": False,
        "child_lock": False,
        "dnd": True,
        "carpet_boost": True,
        "resume_cleaning": True,
        "side_reach": mittel,
        "intensive_carpet_cleaning": False,
        "obstacle_avoidance": True,
        "ai_obstacle_detection": True,
        "ai_pet_detection": False,
        "self_clean_enabled": True,
        "auto_drying": True,
        "hot_washing": mittel,
        "off_peak_charging": False,
        "voice_assistant": False,
    }
    r.auswahl |= {
        "carpet_cleaning": "adaptation",
        "self_clean_frequency": "by_area",
        "battery_charge_level": "100%",
        "auto_lds_coverage": "security",
    }
    r.zahlen = {"volume": 60, "wetness_level": 16, "self_clean_area": 20, "auto_empty_area": 10}
    r.texte = {
        "dnd_start": "22:00",
        "dnd_end": "07:30",
        "off_peak_charging_start": "23:00",
        "off_peak_charging_end": "06:00",
    }
    # Verlauf und Summen aus derselben erfundenen Geschichte wie Archiv und Langzeitstatistik.
    jetzt = time.time()
    liste = langzeit.laeufe(r, jetzt)
    # Fläche, Minuten und Anzahl aus der Zeit vor der erfundenen Geschichte
    basis = (1200, 1100, 40) if mittel else (600, 520, 20)
    r.sensoren["total_cleaned_area"] = basis[0] + sum(lauf.flaeche for lauf in liste)
    r.sensoren["total_cleaning_time"] = basis[1] + sum(lauf.minuten for lauf in liste)
    r.sensoren["cleaning_count"] = basis[2] + len(liste)
    r.sensoren["first_cleaning_date"] = time.strftime(
        "%Y-%m-%dT%H:%M:%S+00:00", time.gmtime(liste[0].start - 40 * 86400)
    )
    r.attribute["cleaning_history"] = langzeit.verlauf(liste)
    r.sensoren["cleaning_history"] = time.strftime(
        "%Y-%m-%dT%H:%M:%S+00:00", time.gmtime(liste[-1].start + liste[-1].minuten * 60)
    )
    r.attribute["shortcuts"] = {
        "shortcuts": [{"id": 32, "name": "Küche nach dem Essen", "running": False}]
    }
    r.attribute["schedules"] = {"schedules": []}
    return r


def zonenbahn(x0: int, y0: int, x1: int, y1: int, abstand: int = 400) -> list[tuple[int, int, int]]:
    """Mähroboter-Bahn durch ein Rechteck in mm (Raum-ID -1)."""
    x0, x1 = sorted((int(x0), int(x1)))
    y0, y1 = sorted((int(y0), int(y1)))
    punkte = []
    for i, y in enumerate(range(y0 + 150, max(y0 + 151, y1 - 149), abstand)):
        xs = (x0 + 150, x1 - 150)
        for x in xs if i % 2 == 0 else xs[::-1]:
            punkte.append((x, y, -1))
    return punkte


PROBLEME = {
    "clean_water_tank_status": ("not_installed", "low_water"),
    "dirty_water_tank_status": ("not_installed_or_full",),
    "detergent_status": ("low_detergent",),
    "dust_bag_status": ("not_installed", "check"),
}


def stationsproblem(r: Roboter) -> str | None:
    """Code wie `binary_sensor.problem` des Add-ons für Probleme der Station, sonst None."""
    for sensor, werte in PROBLEME.items():
        wert = r.sensoren.get(sensor)
        if wert in werte:
            return f"{sensor.removesuffix('_status')}_{wert}"
    return None


ROBOTER = [
    neuer_roboter(
        "1000000001",
        "MOVA E40 Ultra",
        wohnung=kb.EG,
        mittel=True,
        teile={
            "mop_pad": (17, 14),
            "silver_ion": (64, 233),
            "tank_filter": (38, 57),
            "squeegee": (91, 273),
            "detergent": (22, 13),
            "dirty_water_channel": (3, 1),
            "deodorizer": (55, 99),
            "water_outlet_filter": (80, 48),
        },
    ),
    # Der E30 zeigt die Knöpfe zum Zurücksetzen deaktiviert (wie im Add-on) und wenig Frischwasser.
    neuer_roboter(
        "1000000002",
        "MOVA E30 Ultra",
        wohnung=kb.OG,
        mittel=False,
        resets=False,
        frischwasser="low_water",
        teile={"mop_pad": (46, 37), "dirty_water_channel": (70, 21)},
    ),
]


def device(r: Roboter) -> dict[str, Any]:
    return {
        "identifiers": [f"{BASE}_{r.did}"],
        "name": r.name,
        "manufacturer": "MOVA",
        "model": r.name.removeprefix("MOVA "),
        "sw_version": "4.3.9",
    }


def configs(r: Roboter) -> dict[str, dict[str, Any]]:
    out: dict[str, dict[str, Any]] = {}

    def add(component: str, suffix: str, cfg: dict[str, Any]) -> None:
        uid = f"{BASE}_{r.did}_{suffix}"
        eid = f"vacuum.{r.p}" if component == "vacuum" else f"{component}.{r.p}_{suffix}"
        out[f"{PREFIX}/{component}/{uid}/config"] = {
            **cfg,
            "unique_id": uid,
            "default_entity_id": eid,
            "availability": [
                {"topic": f"{r.base}/availability"},
                {"topic": f"{r.base}/avail/{suffix}"},
            ],
            "availability_mode": "all",
            "device": device(r),
        }

    for suffix, (name, unit, dclass, sclass) in SENSORS.items():
        if suffix == "detergent_status" and not r.reinigungsmittel:
            continue
        cfg: dict[str, Any] = {
            "name": name,
            "state_topic": f"{r.base}/sensor/{suffix}/state",
            "json_attributes_topic": f"{r.base}/sensor/{suffix}/attributes",
        }
        for key, value in (
            ("unit_of_measurement", unit),
            ("device_class", dclass),
            ("state_class", sclass),
        ):
            if value:
                cfg[key] = value
        add("sensor", suffix, cfg)
    for teil, (name, key, _) in TEILE.items():
        if teil not in r.teile:
            continue
        for suffix, title, unit, dclass in (
            (f"{key}_left", name, "%", None),
            (f"{key}_time_left", f"{name} Time Left", "h", "duration"),
        ):
            cfg = {"name": title, "state_topic": f"{r.base}/sensor/{suffix}/state"}
            cfg |= {"unit_of_measurement": unit} | ({"device_class": dclass} if dclass else {})
            add("sensor", suffix, cfg)
        add(
            "button",
            f"reset_{teil}",
            {
                "name": f"Reset {name}",
                "command_topic": f"{r.base}/button/reset_{teil}/press",
                "payload_press": "press",
                "entity_category": "config",
                "enabled_by_default": r.resets_aktiv,
            },
        )
    add(
        "vacuum",
        "vacuum",
        {
            "name": None,
            "state_topic": f"{r.base}/vacuum/state",
            "command_topic": f"{r.base}/vacuum/command",
            "set_fan_speed_topic": f"{r.base}/vacuum/set_fan_speed",
            "fan_speed_list": FAN,
            "send_command_topic": f"{r.base}/vacuum/send_command",
            "json_attributes_topic": f"{r.base}/vacuum/attributes",
            "supported_features": [
                "start",
                "pause",
                "stop",
                "return_home",
                "locate",
                "status",
                "fan_speed",
                "send_command",
            ],
        },
    )

    def einstellung(suffix: str) -> dict[str, Any]:
        return {} if suffix in KARTE else {"entity_category": "config"}

    for suffix, (name, options) in SELECTS.items():
        add(
            "select",
            suffix,
            {
                "name": name,
                "options": options,
                "state_topic": f"{r.base}/select/{suffix}/state",
                "command_topic": f"{r.base}/select/{suffix}/set",
                **einstellung(suffix),
            },
        )
    for suffix, name in SWITCHES.items():
        add(
            "switch",
            suffix,
            {
                "name": name,
                "state_topic": f"{r.base}/switch/{suffix}/state",
                "command_topic": f"{r.base}/switch/{suffix}/set",
                "payload_on": "on",
                "payload_off": "off",
                **einstellung(suffix),
            },
        )
    for suffix, name in TEXTS.items():
        add(
            "text",
            suffix,
            {
                "name": name,
                "state_topic": f"{r.base}/text/{suffix}/state",
                "command_topic": f"{r.base}/text/{suffix}/set",
                "pattern": r"^([01]\d|2[0-3]):[0-5]\d$",
                "min": 5,
                "max": 5,
                "entity_category": "config",
            },
        )
    if r.reinigungsmittel:
        add(
            "switch",
            "detergent_a",
            {
                "name": "Tank A Detergent",
                "state_topic": f"{r.base}/switch/detergent_a/state",
                "command_topic": f"{r.base}/switch/detergent_a/set",
                "payload_on": "on",
                "payload_off": "off",
                "entity_category": "config",
            },
        )
    for suffix, (name, lo, hi, step, unit) in NUMBERS.items():
        add(
            "number",
            suffix,
            {
                "name": name,
                "min": lo,
                "max": hi,
                "step": step,
                "mode": "box" if suffix == "wetness_level" else "slider",
                "state_topic": f"{r.base}/number/{suffix}/state",
                "command_topic": f"{r.base}/number/{suffix}/set",
                "entity_category": "config",
                **({"unit_of_measurement": unit} if unit else {}),
            },
        )
    for suffix, name in BUTTONS.items():
        cfg = {
            "name": name,
            "command_topic": f"{r.base}/button/{suffix}/press",
            "payload_press": "press",
        }
        if suffix.startswith("reset_") and suffix != "reset_antiscalant":
            cfg |= {"entity_category": "config", "enabled_by_default": r.resets_aktiv}
        if suffix == "base_station_cleaning":
            cfg |= {"entity_category": "diagnostic"}
        add("button", suffix, cfg)
    add(
        "binary_sensor",
        "problem",
        {
            "name": "Problem",
            "device_class": "problem",
            "state_topic": f"{r.base}/binary_sensor/problem/state",
            "payload_on": "on",
            "payload_off": "off",
            "json_attributes_topic": f"{r.base}/binary_sensor/problem/attributes",
        },
    )
    add(
        "binary_sensor",
        "maintenance",
        {
            "name": "Maintenance",
            "device_class": "problem",
            "entity_category": "diagnostic",
            "state_topic": f"{r.base}/binary_sensor/maintenance/state",
            "json_attributes_topic": f"{r.base}/binary_sensor/maintenance/attributes",
        },
    )
    add(
        "camera",
        "map",
        {
            "name": "Current Map",
            "topic": f"{r.base}/camera/map/image",
            "json_attributes_topic": f"{r.base}/camera/map/attributes",
        },
    )
    add(  # Option map_clean von MOVA Hub
        "camera",
        "map_clean",
        {
            "name": "Current Map (cleaned)",
            "topic": f"{r.base}/camera/map_clean/image",
            "json_attributes_topic": f"{r.base}/camera/map_clean/attributes",
        },
    )
    return out


class Sim:
    def __init__(self) -> None:
        self.client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id="mova-simulator")
        self.client.on_connect = self._verbunden
        self.client.on_message = self._nachricht
        self.loop: asyncio.AbstractEventLoop | None = None
        self.lock = threading.Lock()
        self.karte_seit = time.strftime("%Y-%m-%dT%H:%M:%S+00:00", time.gmtime())

    def pub(self, topic: str, payload: Any, retain: bool = True) -> None:
        if isinstance(payload, (dict, list)):
            payload = json.dumps(payload, ensure_ascii=False)
        elif payload is None:
            payload = ""
        elif not isinstance(payload, (bytes, str)):
            payload = str(payload)
        self.client.publish(topic, payload, qos=0, retain=retain)

    def _verbunden(self, client: mqtt.Client, *_: Any) -> None:
        for r in ROBOTER:
            client.subscribe(f"{r.base}/+/+/set")
            client.subscribe(f"{r.base}/+/+/press")
            for befehl in ("command", "set_fan_speed", "send_command"):
                client.subscribe(f"{r.base}/vacuum/{befehl}")
        client.subscribe(f"{PREFIX}/status")
        self.alles()

    def alles(self) -> None:
        for r in ROBOTER:
            for topic, cfg in configs(r).items():
                self.pub(topic, cfg)
            self.pub(f"{r.base}/availability", "online")
            self.pub(f"{r.base}/camera/map/image", kb.png(r.wohnung, RAND, spiegelung=True))
            self.pub(f"{r.base}/camera/map_clean/image", kb.png(r.wohnung, RAND))
            self.zustand(r)

    def verfuegbar(self, r: Roboter, suffix: str, ja: bool) -> None:
        self.pub(f"{r.base}/avail/{suffix}", "online" if ja else "offline")

    def zustand(self, r: Roboter) -> None:
        aufgabe = r.vacuum in ("cleaning", "paused", "returning") and bool(r.auftrag or r.erledigt)
        genius = r.auswahl["cleangenius"] != "off"
        for suffix in SENSORS:
            value = r.sensoren.get(suffix)
            if suffix == "detergent_status" and not r.reinigungsmittel:
                continue
            self.pub(f"{r.base}/sensor/{suffix}/state", value)
            ja = value is not None
            if suffix == "cleaning_progress":
                ja = aufgabe
            if suffix in ("drying_progress", "drying_left"):
                ja = r.sensoren["state"] == "drying"
            self.verfuegbar(r, suffix, ja)
        self.pub(f"{r.base}/sensor/state/attributes", {"value": 0})
        self.pub(
            f"{r.base}/sensor/error/attributes",
            {"value": 0, "faults": [], "description": "No error"},
        )
        raum = r.sensoren.get("current_room")
        self.pub(f"{r.base}/sensor/current_room/attributes", {"room_name": raum} if raum else {})
        for key, attrs in r.attribute.items():
            self.pub(f"{r.base}/sensor/{key}/attributes", attrs)
        for suffix in SELECTS:
            self.pub(f"{r.base}/select/{suffix}/state", r.auswahl[suffix])
            raumweise = r.schalter.get("customized_cleaning", False)
            gesperrt = ((genius or raumweise) and suffix in GENIUS_LOCKED) or (
                suffix == "mop_pad_humidity" and r.auswahl["cleaning_mode"] == "sweeping"
            )
            self.verfuegbar(r, suffix, not gesperrt)
        for suffix, an in r.schalter.items():
            self.pub(f"{r.base}/switch/{suffix}/state", "on" if an else "off")
            self.verfuegbar(r, suffix, True)
        if r.reinigungsmittel:
            self.pub(f"{r.base}/switch/detergent_a/state", "on")
            self.verfuegbar(r, "detergent_a", True)
        for suffix, value in r.zahlen.items():
            self.pub(f"{r.base}/number/{suffix}/state", value)
            wasser_gesperrt = suffix == "wetness_level" and (
                genius
                or r.schalter.get("customized_cleaning", False)
                or r.auswahl["cleaning_mode"] == "sweeping"
            )
            self.verfuegbar(r, suffix, not wasser_gesperrt)
        for suffix, text in r.texte.items():
            self.pub(f"{r.base}/text/{suffix}/state", text)
            self.verfuegbar(r, suffix, True)
        for teil, (prozent, stunden) in r.teile.items():
            key = TEILE[teil][1]
            for suffix, value in ((f"{key}_left", prozent), (f"{key}_time_left", stunden)):
                self.pub(f"{r.base}/sensor/{suffix}/state", value)
                self.verfuegbar(r, suffix, True)
            self.verfuegbar(r, f"reset_{teil}", True)
        for suffix in BUTTONS:
            self.verfuegbar(r, suffix, suffix != "skip_current_area" or r.vacuum == "cleaning")
        problem = stationsproblem(r)
        self.pub(f"{r.base}/binary_sensor/problem/state", "on" if problem else "off")
        self.pub(
            f"{r.base}/binary_sensor/problem/attributes",
            {"type": "dock" if problem else None, "code": problem},
        )
        faellig = [k.removesuffix("_left") for k in ("filter_left",) if r.sensoren[k] <= 5]
        self.pub(f"{r.base}/binary_sensor/maintenance/state", "ON" if faellig else "OFF")
        self.pub(f"{r.base}/binary_sensor/maintenance/attributes", {"items": faellig})
        for suffix in ("vacuum", "problem", "maintenance", "map", "map_clean"):
            self.verfuegbar(r, suffix, True)
        self.pub(
            f"{r.base}/vacuum/state",
            {
                "state": r.vacuum,
                "fan_speed": FAN[SELECTS["suction_level"][1].index(r.auswahl["suction_level"])],
            },
        )
        auf_raum = (
            next((rid for (_, _, rid) in r.bahn[:1]), None) if r.vacuum == "cleaning" else None
        )
        self.pub(
            f"{r.base}/vacuum/attributes",
            {
                "cleangenius": r.auswahl["cleangenius"].replace("_", " ").capitalize(),
                "cleaning_mode": r.auswahl["cleaning_mode"].replace("_", " ").capitalize(),
                "suction_level": r.auswahl["suction_level"].capitalize(),
                "mop_pad_humidity": r.auswahl["mop_pad_humidity"].replace("_", " ").capitalize(),
                "completed_segments": r.erledigt if aufgabe else None,
                "current_segment": auf_raum or None,
                "skip_area_available": r.vacuum == "cleaning",
                "vacuum_state": r.sensoren["state"],
            },
        )
        karte = {
            "rooms": kb.raeume_attribut(r.wohnung),
            "calibration_points": kb.kalibrierung(r.wohnung, RAND),
            "vacuum_position": r.pose,
            "charger_position": kb.station_mm(r.wohnung),
            "completed_segments": r.erledigt if aufgabe else None,
            "pending_segments": [x for x in r.auftrag if x not in r.erledigt] if aufgabe else None,
            "updated_at": self.karte_seit,
            "map_id": 1,
        }
        for kamera in ("map", "map_clean"):
            self.pub(f"{r.base}/camera/{kamera}/attributes", karte)

    # Befehle

    def _nachricht(self, client: mqtt.Client, userdata: Any, msg: mqtt.MQTTMessage) -> None:
        if msg.topic == f"{PREFIX}/status" and msg.payload == b"online":
            self.alles()
            return
        if msg.retain:
            return
        for r in ROBOTER:
            if msg.topic.startswith(r.base + "/"):
                teile = msg.topic[len(r.base) + 1 :].split("/")
                text = msg.payload.decode(errors="replace")
                log.info("%s: %s = %s", r.name, "/".join(teile), text[:200])
                with self.lock:
                    self.befehl(r, teile, text)
                    self.zustand(r)

    def befehl(self, r: Roboter, teile: list[str], text: str) -> None:
        if teile[0] == "select" and text in SELECTS.get(teile[1], ("", []))[1]:
            r.auswahl[teile[1]] = text
        elif teile[0] == "switch":
            r.schalter[teile[1]] = text == "on"
        elif teile[0] == "number":
            r.zahlen[teile[1]] = int(float(text))
        elif teile[0] == "text" and teile[1] in r.texte:
            r.texte[teile[1]] = text
        elif teile[0] == "button":
            self.knopf(r, teile[1])
        elif teile[:2] == ["vacuum", "command"]:
            self.saugerbefehl(r, text)
        elif teile[:2] == ["vacuum", "set_fan_speed"] and text in FAN:
            r.auswahl["suction_level"] = SELECTS["suction_level"][1][FAN.index(text)]
        elif teile[:2] == ["vacuum", "send_command"]:
            try:
                data = json.loads(text)
            except ValueError:
                data = {"command": text}
            befehl = data.get("command")
            if befehl == "clean_segment":
                seg = data.get("segments")
                self.starten(r, [seg] if isinstance(seg, int) else list(seg or []))
            elif befehl == "clean_zone":
                zonen = data.get("zones") or []
                if zonen and isinstance(zonen[0], int):
                    zonen = [zonen]
                self.losfahren(r, [p for z in zonen for p in zonenbahn(*z)])
            elif befehl == "clean_spot":
                punkte = data.get("points") or []
                if punkte and isinstance(punkte[0], int):
                    punkte = [punkte]
                self.losfahren(
                    r, [p for x, y in punkte for p in zonenbahn(x - 600, y - 600, x + 600, y + 600)]
                )
            elif befehl == "goto":
                self.losfahren(r, [(int(data["x"]), int(data["y"]), -2)], ziel=True)

    def knopf(self, r: Roboter, suffix: str) -> None:
        if suffix.startswith("reset_"):
            teil = suffix.removeprefix("reset_")
            key = {"sensor": "sensor_dirty", "wheel": "wheel_dirty"}.get(teil, teil)
            if f"{key}_left" in r.sensoren:
                r.sensoren[f"{key}_left"] = 100
                r.sensoren[f"{key}_time_left"] = LEBENSDAUER.get(teil, 100)
            if teil in r.teile:
                r.teile[teil] = (100, TEILE[teil][2])
            if teil == "antiscalant":
                r.sensoren["antiscalant"] = 100
                r.sensoren["scale_inhibitor_time_left"] = 150
        elif suffix == "self_clean":
            self.station(r, "washing", 20)
        elif suffix == "manual_drying":
            self.station(r, "drying", 30)
        elif suffix == "start_auto_empty":
            self.station(r, "auto_emptying", 8)
        elif suffix == "base_station_cleaning":
            self.station(r, "station_cleaning", 15)
        elif suffix == "skip_current_area" and r.bahn:
            rid = r.bahn[0][2]
            r.bahn = [p for p in r.bahn if p[2] != rid]
            r.erledigt.append(rid)

    def saugerbefehl(self, r: Roboter, text: str) -> None:
        if text == "start":
            if r.vacuum == "paused":
                r.vacuum, r.sensoren["state"] = "cleaning", self.modus_zustand(r)
            else:
                self.starten(r, [x.room_id for x in r.wohnung.raeume])
        elif text == "pause" and r.vacuum in ("cleaning", "returning"):
            r.vacuum, r.sensoren["state"] = "paused", "paused"
        elif text in ("stop", "return_to_base"):
            self.heimweg(r)

    def modus_zustand(self, r: Roboter) -> str:
        return {"sweeping": "sweeping", "mopping": "mopping"}.get(
            r.auswahl["cleaning_mode"], "sweeping_and_mopping"
        )

    def starten(self, r: Roboter, raeume: list[int]) -> None:
        bekannt = {x.room_id: x for x in r.wohnung.raeume}
        raeume = [x for x in raeume if x in bekannt]
        if not raeume:
            return
        r.auftrag, r.erledigt = raeume, []
        bahn = [(x, y, rid) for rid in raeume for (x, y) in kb.bahn(r.wohnung, bekannt[rid])]
        self.losfahren(r, bahn, auftrag=raeume)

    def losfahren(
        self,
        r: Roboter,
        bahn: list[tuple[int, int, int]],
        *,
        auftrag: list[int] | None = None,
        ziel: bool = False,
    ) -> None:
        """Startet eine Fahrt; Raum-ID 0 = Heimweg, -1 = Zone oder Punkt, -2 = Ziel."""
        if not bahn:
            return
        r.auftrag, r.erledigt = auftrag or [], []
        r.bahn, r.gesamt, r.ziel_fahrt = bahn, len(bahn), ziel
        r.vacuum, r.start_zeit = "cleaning", time.monotonic()
        r.sensoren.update(
            state=self.modus_zustand(r),
            task_status="room_cleaning",
            cleaning_progress=0,
            cleaned_area=0,
            cleaning_time=0,
            charging_status="not_charging",
        )

    def verlauf(self, r: Roboter) -> None:
        """Trägt die beendete Reinigung in den Verlauf ein (wie Ereignis 4.1 im Add-on)."""
        jetzt = time.time()
        fertig = r.sensoren["cleaning_progress"] == 100
        r.attribute["cleaning_history"][time.strftime("%m-%d %H:%M", time.localtime(jetzt))] = {
            "timestamp": jetzt,
            "cleaning_time": f"{r.sensoren['cleaning_time']} min",
            "cleaned_area": f"{r.sensoren['cleaned_area']} m²",
            "status": "Room cleaning" if r.auftrag else "Cleaning",
            "completed": fertig,
            "cleanup_method": "Default mode",
            "blocked_rooms": {},
            "multiple_cleaning_time": 1,
            "pet": False,
        }
        r.sensoren["cleaning_history"] = time.strftime(
            "%Y-%m-%dT%H:%M:%S+00:00", time.gmtime(jetzt)
        )
        r.start_zeit = 0

    def heimweg(self, r: Roboter) -> None:
        station = kb.station_mm(r.wohnung)
        r.bahn = [(station["x"], station["y"], 0)]
        r.vacuum, r.sensoren["state"] = "returning", "returning"

    def station(self, r: Roboter, art: str, sekunden: int) -> None:
        r.station_art, r.station_bis = art, time.monotonic() + sekunden
        r.sensoren["state"] = art
        r.sensoren["self_wash_base_status"] = {"washing": "washing", "drying": "drying"}.get(
            art, "idle"
        )
        r.sensoren["auto_empty_status"] = "active" if art == "auto_emptying" else "idle"

    def schritt(self, r: Roboter) -> bool:
        """Ein Simulationsschritt; True, wenn sich etwas geändert hat."""
        jetzt = time.monotonic()
        if r.vacuum in ("cleaning", "returning") and r.bahn:
            ziel_x, ziel_y, rid = r.bahn[0]
            dx, dy = ziel_x - r.pose["x"], ziel_y - r.pose["y"]
            dist = math.hypot(dx, dy)
            if dist <= SCHRITT_MM:
                r.pose = {"x": ziel_x, "y": ziel_y, "a": r.pose.get("a", 0)}
                r.bahn.pop(0)
                if rid > 0 and not any(p[2] == rid for p in r.bahn):
                    r.erledigt.append(rid)
            else:
                r.pose = {
                    "x": int(r.pose["x"] + dx / dist * SCHRITT_MM),
                    "y": int(r.pose["y"] + dy / dist * SCHRITT_MM),
                    "a": int(math.degrees(math.atan2(dy, dx))),
                }
            if r.vacuum == "cleaning":
                fertig = r.gesamt - len(r.bahn)
                r.sensoren["cleaning_progress"] = min(99, int(100 * fertig / max(1, r.gesamt) + 3))
                r.sensoren["cleaned_area"] = int(r.sensoren["cleaned_area"]) + (
                    1 if jetzt % 2 < TICK else 0
                )
                r.sensoren["cleaning_time"] = int((jetzt - r.start_zeit) / 6)
                r.sensoren["battery_level"] = max(
                    15, r.sensoren["battery_level"] - (1 if jetzt % 5 < TICK else 0)
                )
                aktuell = next(
                    (x for x in r.wohnung.raeume if r.bahn and x.room_id == r.bahn[0][2]), None
                )
                r.sensoren["current_room"] = aktuell.name if aktuell else None
                if not r.bahn and r.ziel_fahrt:
                    r.vacuum, r.ziel_fahrt, r.start_zeit = "idle", False, 0
                    r.sensoren.update(state="idle", task_status="completed", current_room=None)
                elif not r.bahn:
                    r.sensoren["cleaning_progress"] = 100
                    self.heimweg(r)
            elif not r.bahn:
                if r.start_zeit:
                    self.verlauf(r)
                r.vacuum, r.auftrag, r.erledigt = "docked", [], []
                r.sensoren.update(
                    task_status="completed", current_room=None, charging_status="charging"
                )
                self.station(r, "washing", 15)
            return True
        if r.station_bis and jetzt >= r.station_bis:
            folge = "drying" if r.station_art == "washing" else None
            r.station_bis = 0
            if folge:
                self.station(r, folge, 40)
            else:
                r.station_art = "idle"
                r.sensoren.update(
                    self_wash_base_status="idle",
                    auto_empty_status="idle",
                    drying_progress=0,
                    drying_left=0,
                )
                r.sensoren["state"] = (
                    "charging" if r.sensoren["battery_level"] < 100 else "charging_completed"
                )
            return True
        if r.station_art == "drying" and r.station_bis:
            rest = r.station_bis - jetzt
            r.sensoren["drying_progress"] = int(100 * (1 - rest / 40))
            r.sensoren["drying_left"] = max(1, int(rest * 3))
            return True
        if r.vacuum == "docked" and r.sensoren["battery_level"] < 100 and jetzt % 3 < TICK:
            r.sensoren["battery_level"] += 1
            if r.station_art == "idle":
                r.sensoren["state"] = (
                    "charging" if r.sensoren["battery_level"] < 100 else "charging_completed"
                )
            return True
        return False

    async def takt(self) -> None:
        while True:
            await asyncio.sleep(TICK)
            with self.lock:
                for r in ROBOTER:
                    if self.schritt(r):
                        self.zustand(r)


API_PORT = 8099


async def api(roboter: list[Roboter], *, alt: bool = False) -> web.AppRunner:
    """Die API des Add-ons für alle Roboter; `alt`: wie das ursprüngliche, nur für den ersten."""
    karten = {r.p: karten_api.KartenApi(r.wohnung, r.name.split()[1]) for r in roboter}

    def wer(request: web.Request) -> Roboter:
        praefix = None if alt else request.query.get("robot")
        r = roboter[0] if praefix is None else next((r for r in roboter if r.p == praefix), None)
        if r is None:
            raise web.HTTPNotFound(text='{"ok": false, "error": "no robot of this name"}')
        return r

    async def robots(_: web.Request) -> web.Response:
        return web.json_response(
            {
                "robots": [
                    {"robot": r.p, "name": r.name, "model": r.name, "main": n == 0, "online": True}
                    for n, r in enumerate(roboter)
                ]
            }
        )

    async def karte(request: web.Request) -> web.Response:
        r = wer(request)
        ka = karten[r.p]
        if request.method == "POST":
            antwort = ka.aendern(request.path, await request.json())
        elif request.path == "/api/map":
            antwort = 200, ka.karte(r.pose)
        else:
            antwort = ka.lesen(request.path, dict(request.query))
        if antwort is None:
            return nein(404, "not found")
        log.info("%s: %s %s = %s", r.name, request.method, request.path, antwort[0])
        return web.json_response(
            antwort[1],
            status=antwort[0],
            dumps=lambda d: json.dumps(d, default=str),
        )

    async def state(_: web.Request) -> web.Response:
        return web.json_response(
            {
                "online": True,
                "last_seen": time.time(),
                "firmware": "4.3.9",
                "properties": {},
                "setup_mode": False,
            }
        )

    stufe = {5: 1, 16: 2, 27: 3}

    async def rooms(request: web.Request) -> web.Response:
        r = wer(request)
        out = []
        for x in r.wohnung.raeume:
            saug, wasser, mal, art = r.raum_werte[x.room_id]
            platz = r.reihenfolge.index(x.room_id) + 1 if x.room_id in r.reihenfolge else None
            out.append(
                {
                    "id": x.room_id,
                    "name": x.name,
                    "hidden": False,
                    "order": platz,
                    "suction": saug,
                    "water": wasser,
                    "water_level": stufe.get(wasser),
                    "times": mal,
                    "mode": art,
                    "material": None,
                    "direction": None,
                }
            )
        return web.json_response(
            {
                "map": True,
                "pending": [],
                "customized_cleaning": r.schalter.get("customized_cleaning", False),
                "order_form": "cleanOrder",
                "order": r.reihenfolge,
                "rooms": out,
                "unpinned": [],
            }
        )

    def nein(status: int, fehler: str) -> web.Response:
        return web.json_response({"ok": False, "error": fehler}, status=status)

    async def settings(request: web.Request) -> web.Response:
        r = wer(request)
        body = await request.json()
        werte = r.raum_werte.get(body.get("room"))
        if werte is None:
            return nein(404, "unknown room")
        if not r.schalter.get("customized_cleaning"):
            return nein(409, "customised cleaning (4.26) is off")
        felder = {"suction": (0, range(4)), "times": (2, range(1, 4)), "mode": (3, range(3))}
        for key, wert in body.items():
            if key == "water" and wert in (1, 2, 3):
                werte[1] = {1: 5, 2: 16, 3: 27}[wert]
            elif key in felder and wert in felder[key][1]:
                werte[felder[key][0]] = wert
            elif key != "room":
                return nein(400, f"bad value for {key}")
        log.info("%s: Raum %s = %s", r.name, body["room"], werte)
        return web.json_response({"ok": True, "sent": {"customeClean": [[body["room"], *werte]]}})

    async def order(request: web.Request) -> web.Response:
        r = wer(request)
        ids = (await request.json()).get("order") or []
        if any(i not in r.raum_werte for i in ids):
            return nein(404, "unknown room")
        r.reihenfolge = ids + [i for i in r.reihenfolge if i not in ids]
        log.info("%s: Reihenfolge %s", r.name, r.reihenfolge)
        return web.json_response({"ok": True, "sent": {"cleanOrder": r.reihenfolge}})

    async def clear(request: web.Request) -> web.Response:
        r = wer(request)
        r.reihenfolge = sorted(r.raum_werte)
        return web.json_response({"ok": True, "sent": {"cleanOrder": []}})

    app = web.Application()
    app.router.add_get("/api/state", state)
    app.router.add_get("/api/rooms", rooms)
    app.router.add_post("/api/rooms/settings", settings)
    app.router.add_post("/api/rooms/order", order)
    app.router.add_post("/api/rooms/order/clear", clear)
    if not alt:
        app.router.add_get("/api/robots", robots)
        for pfad in ("/api/map", "/api/map/{x}", "/api/gallery", "/api/mapvault"):
            app.router.add_get(pfad, karte)
        for pfad in ("/api/mapedit/{x:.+}", "/api/mapvault/backup", "/api/map/request"):
            app.router.add_post(pfad, karte)
        app.router.add_get("/api/mapedit/edits", karte)
    runner = web.AppRunner(app)
    await runner.setup()
    await web.TCPSite(runner, "127.0.0.1", API_PORT).start()
    return runner


async def main() -> None:
    logging.basicConfig(level=logging.INFO, format="%(asctime)s %(name)s %(message)s")
    logging.getLogger("amqtt").setLevel(logging.WARNING)
    logging.getLogger("transitions").setLevel(logging.WARNING)
    broker = Broker(
        {
            "listeners": {"default": {"type": "tcp", "bind": "127.0.0.1:1883"}},
            "plugins": {
                "amqtt.plugins.authentication.AnonymousAuthPlugin": {"allow_anonymous": True}
            },
        }
    )
    await broker.start()
    runners = [await api(list(ROBOTER), alt="--alt" in sys.argv)]
    sim = Sim()
    sim.client.connect("127.0.0.1", 1883)
    sim.client.loop_start()
    log.info("Simulator läuft: %s, API :%d", ", ".join(r.name for r in ROBOTER), API_PORT)
    try:
        await sim.takt()
    finally:
        sim.client.loop_stop()
        for runner in runners:
            await runner.cleanup()
        await broker.shutdown()


if __name__ == "__main__":
    asyncio.run(main())
