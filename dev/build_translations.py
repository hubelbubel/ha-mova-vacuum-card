#!/usr/bin/env python3
"""Erzeugt strings.json, translations/de.json und translations/en.json aus einer Quelle.

Aufruf (im Hauptordner):  python dev/build_translations.py
Texte nur hier ändern; die JSON-Dateien sind generiert. Jeder Text ist (deutsch, englisch).
"""

from __future__ import annotations

import json
from pathlib import Path
from typing import Any

DOMAIN = "mova_vacuum_card"
ROOT = Path(__file__).parents[1] / "custom_components" / DOMAIN

T = tuple[str, str]

FIELDS: dict[str, dict[str, T]] = {
    "vacuum": {
        "data": ("Sauger", "Vacuum"),
        "help": (
            "Sauger-Entität, die das Add-on MOVA Local über MQTT anlegt (etwa vacuum.mova_e40_ultra).",
            "Vacuum entity created by the MOVA Local add-on over MQTT (for example vacuum.mova_e40_ultra).",
        ),
    },
    "url": {
        "data": ("Adresse der Add-on-API", "Add-on API address"),
        "help": (
            "Adresse der Add-on-Instanz dieses Roboters, Standard http://127.0.0.1:8099 (Option web_port). „demo“ liefert Beispielwerte.",
            "Address of this robot's add-on instance, default http://127.0.0.1:8099 (option web_port). “demo” returns sample values.",
        ),
    },
}
CONFIG: dict[str, Any] = {
    "step": {
        "user": {
            "title": ("Roboter verbinden", "Connect robot"),
            "description": (
                "Je Roboter ein Eintrag. Die Karte selbst fügst du danach im Dashboard hinzu.\n\n"
                "Steuerung und Daten kommen vom Add-on [MOVA Local]({addon_url}) von JustAnotherPU.",
                "One entry per robot. Add the card to a dashboard afterwards.\n\n"
                "Control and data come from the [MOVA Local]({addon_url}) add-on by JustAnotherPU.",
            ),
        },
        "reconfigure": {"title": ("Verbindung ändern", "Change connection")},
    },
    "error": {
        "cannot_connect": (
            "Das Add-on antwortet unter dieser Adresse nicht.",
            "The add-on does not answer at this address.",
        ),
        "vacuum_missing": ("Diese Entität gibt es nicht.", "This entity does not exist."),
    },
    "abort": {
        "already_configured": (
            "Dieser Roboter ist schon verbunden.",
            "This robot is already connected.",
        ),
        "reconfigure_successful": ("Die Verbindung wurde geändert.", "The connection was changed."),
        "unique_id_mismatch": (
            "Das ist ein anderer Sauger als bisher.",
            "This is a different vacuum than before.",
        ),
    },
}
DEVICE: dict[str, T] = {"verbindung": ("Add-on-Verbindung {name}", "Add-on connection {name}")}
ENTITIES: dict[str, dict[str, T]] = {
    "binary_sensor": {"roboter_online": ("Roboter verbunden", "Robot connected")},
    "sensor": {
        "favoriten": ("Favoriten", "Favourites"),
        "naechster_lauf": ("Nächster geplanter Lauf", "Next scheduled run"),
    },
}
OPTIONS: dict[str, Any] = {
    "step": {
        "init": {
            "title": ("Benachrichtigungen", "Notifications"),
            "description": (
                "Meldungen kommen einmal, wenn es passiert, und erst wieder, wenn es zwischendurch behoben war.",
                "Each notification is sent once when it happens, and again only after it was resolved in between.",
            ),
            "data": {
                "ziele": ("Senden an", "Send to"),
                "ereignisse": ("Melden bei", "Notify on"),
            },
            "data_description": {
                "ziele": (
                    "Benachrichtigungsdienste, etwa notify.mobile_app_dein_handy (Companion-App). Leer: keine Meldungen.",
                    "Notification services, e.g. notify.mobile_app_your_phone (Companion app). Empty: no notifications.",
                ),
                "ereignisse": (
                    "Wartung ab 5 % Restlaufzeit. Nicht erreichbar: nach 10 Minuten ohne Verbindung.",
                    "Maintenance at 5 % remaining. Unreachable: after 10 minutes without connection.",
                ),
            },
        }
    }
}
SELECTOR: dict[str, dict[str, T]] = {
    "ereignisse": {
        "fertig": ("Reinigung fertig oder abgebrochen", "Cleaning finished or aborted"),
        "fehler": ("Fehler (festgefahren, Bürste blockiert …)", "Error (stuck, brush blocked …)"),
        "wartung": ("Wartung fällig", "Maintenance due"),
        "station": (
            "Station: Frischwasser, Schmutzwasser, Reinigungsmittel, Staubbeutel",
            "Station: clean water, dirty water, detergent, dust bag",
        ),
        "plan": ("Geplanter Lauf gestartet oder übersprungen", "Scheduled run started or skipped"),
        "offline": ("Roboter nicht erreichbar", "Robot unreachable"),
    },
    "teil": {
        "main_brush": ("Hauptbürste", "Main brush"),
        "side_brush": ("Seitenbürste", "Side brush"),
        "filter": ("Filter", "Filter"),
        "sensor": ("Sensoren", "Sensors"),
        "wheel": ("Räder", "Wheels"),
        "mop_pad": ("Mopp-Pads", "Mop pads"),
        "silver_ion": ("Silberionen", "Silver ion"),
        "tank_filter": ("Tankfilter", "Tank filter"),
        "squeegee": ("Abzieher", "Squeegee"),
        "detergent": ("Reinigungsmittel", "Detergent"),
        "dirty_water_channel": ("Schmutzwasserkanal", "Dirty water channel"),
        "deodorizer": ("Geruchsfilter", "Deodorizer"),
        "water_outlet_filter": ("Wasserauslassfilter", "Water outlet filter"),
        "onboard_dirty_water_tank": ("Schmutzwassertank im Roboter", "Onboard dirty water tank"),
        "fluffing_roller": ("Flusenwalze", "Fluffing roller"),
        "roller_mop_filter": ("Rollenmopp-Filter", "Roller mop filter"),
        "track_cleaning": ("Schienen reinigen", "Track cleaning"),
        "washboard_cleaning": ("Waschbrett reinigen", "Washboard cleaning"),
        "filter_cleaning": ("Filter reinigen", "Filter cleaning"),
        "antiscalant": ("Entkalker", "Antiscalant"),
    },
    "problem": {
        "clean_water_tank_low_water": ("Frischwasser fast leer", "Clean water low"),
        "clean_water_tank_not_installed": ("Frischwassertank fehlt", "Clean water tank missing"),
        "no_water_left": ("Frischwasser leer", "Clean water empty"),
        "no_water_left_after_clean": (
            "Frischwasser nach der Reinigung leer",
            "Clean water empty after cleaning",
        ),
        "no_water_for_clean": (
            "Kein Frischwasser für die Reinigung",
            "No clean water for cleaning",
        ),
        "tank_not_installed": ("Frischwassertank fehlt", "Clean water tank missing"),
        "dirty_water_tank_not_installed_or_full": (
            "Schmutzwassertank voll oder nicht eingesetzt",
            "Dirty water tank full or missing",
        ),
        "detergent_low_detergent": ("Reinigungsmittel fast leer", "Detergent low"),
        "dust_bag_not_installed": ("Staubbeutel fehlt", "Dust bag missing"),
        "dust_bag_check": ("Staubbeutel prüfen (voll?)", "Check dust bag (full?)"),
        "drop": ("Rad hängt in der Luft", "Wheel lifted"),
        "cliff": ("Absturzsensor ausgelöst", "Cliff sensor triggered"),
        "bumper": ("Stoßfänger klemmt", "Bumper stuck"),
        "box_full": ("Staubbehälter voll", "Dust bin full"),
        "brush": ("Hauptbürste blockiert", "Main brush blocked"),
        "side_brush": ("Seitenbürste blockiert", "Side brush blocked"),
        "left_wheel_motor": ("Linkes Rad blockiert", "Left wheel blocked"),
        "right_wheel_motor": ("Rechtes Rad blockiert", "Right wheel blocked"),
        "turn_suffocate": ("Festgefahren", "Stuck"),
        "forward_suffocate": ("Festgefahren", "Stuck"),
        "robot_stuck": ("Festgefahren", "Stuck"),
        "robot_stuck_repeat": ("Wieder festgefahren", "Stuck again"),
        "blocked": ("Weg versperrt", "Path blocked"),
        "charger_get": ("Station nicht gefunden", "Dock not found"),
        "battery_low": ("Akku fast leer", "Battery low"),
        "waterbox_empty": ("Wassertank leer", "Water tank empty"),
        "filter_blocked": ("Filter verstopft", "Filter blocked"),
        "mop_removed": ("Mopp fehlt", "Mop removed"),
        "mop_install_failed": ("Mopp konnte nicht eingesetzt werden", "Mop installation failed"),
        "dirty_tank_not_installed": ("Schmutzwassertank fehlt", "Dirty water tank missing"),
        "no_go_zone": ("In einer Sperrzone", "In a no-go zone"),
        "restricted": ("In einem gesperrten Bereich", "In a restricted area"),
        "robot_in_hidden_room": ("In einem ausgeblendeten Raum", "In a hidden room"),
        "camera_occlusion": ("Kamera verdeckt", "Camera covered"),
        "lds_bumper": ("Lasersensor klemmt", "Laser sensor stuck"),
    },
    "ziel": {
        "alles": ("Ganze Wohnung", "Whole home"),
        "raeume": ("Räume", "Rooms"),
        "zonen": ("Zonen", "Zones"),
        "punkt": ("Punkt", "Spot"),
    },
}
# Felder eines Auftrags, gemeinsam für die Aktionen.
AUFTRAG_FELDER: dict[str, tuple[T, T]] = {
    "ziel": (
        ("Ziel", "Target"),
        (
            "alles, raeume, zonen oder punkt.",
            "alles (all), raeume (rooms), zonen (zones) or punkt (spot).",
        ),
    ),
    "raeume": (
        ("Räume", "Rooms"),
        ("Raum-IDs der Karte, in dieser Reihenfolge.", "Room IDs of the map, in this order."),
    ),
    "raumnamen": (
        ("Raumnamen", "Room names"),
        ("Nur für die Anzeige und Meldungen.", "Only for display and notifications."),
    ),
    "zonen": (
        ("Zonen", "Zones"),
        (
            "Liste von [x0, y0, x1, y1] in mm, höchstens 10.",
            "List of [x0, y0, x1, y1] in mm, at most 10.",
        ),
    ),
    "punkt": (("Punkt", "Spot"), ("[x, y] in mm.", "[x, y] in mm.")),
    "wiederholungen": (("Wiederholungen", "Repeats"), ("1 bis 3.", "1 to 3.")),
    "einstellungen": (
        ("Einstellungen", "Settings"),
        (
            "Vor dem Start setzen: cleangenius, cleaning_mode, max_suction_power, suction_level, mop_pad_humidity. Ohne: wie gerade am Roboter eingestellt.",
            "Set before starting: cleangenius, cleaning_mode, max_suction_power, suction_level, mop_pad_humidity. Without: as currently set on the robot.",
        ),
    ),
}
SAUGER_FELD: tuple[T, T] = (
    ("Sauger", "Vacuum"),
    (
        "Sauger-Entität des Roboters, wie in der Karte.",
        "Vacuum entity of the robot, as in the card.",
    ),
)
FAVORIT_FELD: tuple[T, T] = (("Favorit", "Favourite"), ("ID des Favoriten.", "Favourite ID."))
SERVICES: dict[str, tuple[T, T, dict[str, tuple[T, T]]]] = {
    "favorit_speichern": (
        ("Favorit speichern", "Save favourite"),
        (
            "Speichert einen Auftrag unter einem Namen; ein Favorit mit gleichem Namen wird ersetzt.",
            "Saves a job under a name; a favourite with the same name is replaced.",
        ),
        {
            "sauger": SAUGER_FELD,
            "name": (("Name", "Name"), ("Höchstens 40 Zeichen.", "At most 40 characters.")),
            **AUFTRAG_FELDER,
        },
    ),
    "favorit_loeschen": (
        ("Favorit löschen", "Delete favourite"),
        ("Löscht einen Favoriten.", "Deletes a favourite."),
        {"sauger": SAUGER_FELD, "favorit": FAVORIT_FELD},
    ),
    "starten": (
        ("Starten", "Start"),
        (
            "Setzt die Einstellungen und startet einen Favoriten oder einen Auftrag sofort.",
            "Applies the settings and starts a favourite or a job right away.",
        ),
        {"sauger": SAUGER_FELD, "favorit": FAVORIT_FELD, **AUFTRAG_FELDER},
    ),
    "planen": (
        ("Planen", "Schedule"),
        (
            "Startet einen Favoriten oder einen Auftrag einmal zu einem Zeitpunkt. Läuft der Roboter dann schon, entfällt der Lauf.",
            "Starts a favourite or a job once at a given time. If the robot is busy then, the run is skipped.",
        ),
        {
            "sauger": SAUGER_FELD,
            "zeitpunkt": (
                ("Zeitpunkt", "Time"),
                ("Datum und Uhrzeit des Starts.", "Date and time of the start."),
            ),
            "favorit": FAVORIT_FELD,
            **AUFTRAG_FELDER,
        },
    ),
    "plan_loeschen": (
        ("Geplanten Lauf löschen", "Delete scheduled run"),
        ("Bricht einen geplanten Lauf ab.", "Cancels a scheduled run."),
        {
            "sauger": SAUGER_FELD,
            "plan": (("Plan", "Plan"), ("ID des geplanten Laufs.", "ID of the scheduled run.")),
        },
    ),
}
EXCEPTIONS: dict[str, T] = {
    "read_failed": ("Add-on nicht erreichbar: {error}", "Add-on not reachable: {error}"),
    "sauger_unbekannt": (
        "Für {sauger} ist kein Roboter in MOVA Vacuum Card eingerichtet.",
        "No robot is set up in MOVA Vacuum Card for {sauger}.",
    ),
    "sauger_beschaeftigt": (
        "Der Roboter ist gerade beschäftigt ({state}).",
        "The robot is busy right now ({state}).",
    ),
    "favorit_fehlt": ("Diesen Favoriten gibt es nicht mehr.", "This favourite no longer exists."),
    "plan_fehlt": (
        "Diesen geplanten Lauf gibt es nicht mehr.",
        "This scheduled run no longer exists.",
    ),
    "zu_viele_favoriten": ("Höchstens {max} Favoriten.", "At most {max} favourites."),
    "zu_viele_plaene": ("Höchstens {max} geplante Läufe.", "At most {max} scheduled runs."),
    "zeit_vorbei": ("Der Zeitpunkt liegt in der Vergangenheit.", "The time is in the past."),
    "name_fehlt": ("Der Name fehlt.", "The name is missing."),
    "ziel_ungueltig": ("Unbekanntes Ziel.", "Unknown target."),
    "raeume_fehlen": ("Keine Räume gewählt.", "No rooms selected."),
    "zonen_fehlen": ("Keine Zone gezeichnet.", "No zone drawn."),
    "zu_viele_zonen": ("Höchstens 10 Zonen.", "At most 10 zones."),
    "zone_ungueltig": ("Eine Zone braucht vier Zahlen.", "A zone needs four numbers."),
    "punkt_fehlt": ("Kein Punkt gesetzt.", "No spot set."),
    "auftrag_ungueltig": ("Der Auftrag ist ungültig.", "The job is invalid."),
    # Texte der Benachrichtigungen (keine Fehler; hier, weil Home Assistant dafür keinen eigenen Bereich hat).
    "meldung_fertig_titel": ("{name}: Reinigung fertig", "{name}: Cleaning finished"),
    "meldung_fertig": ("{flaeche} m² in {minuten} min.", "{flaeche} m² in {minuten} min."),
    "meldung_abgebrochen_titel": ("{name}: Reinigung abgebrochen", "{name}: Cleaning aborted"),
    "meldung_abgebrochen": (
        "Bis dahin {flaeche} m² in {minuten} min.",
        "{flaeche} m² in {minuten} min until then.",
    ),
    "meldung_fehler_titel": ("{name}: Problem", "{name}: Problem"),
    "meldung_fehler": ("{problem}", "{problem}"),
    "meldung_wartung_titel": ("{name}: Wartung fällig", "{name}: Maintenance due"),
    "meldung_wartung": ("{teil}: noch {prozent} %.", "{teil}: {prozent} % left."),
    "meldung_station_titel": ("{name}: Station", "{name}: Station"),
    "meldung_station": ("{problem}", "{problem}"),
    "meldung_plan_gestartet_titel": (
        "{name}: Geplanter Lauf gestartet",
        "{name}: Scheduled run started",
    ),
    "meldung_plan_gestartet": ("{auftrag}", "{auftrag}"),
    "meldung_plan_uebersprungen_titel": (
        "{name}: Geplanter Lauf übersprungen",
        "{name}: Scheduled run skipped",
    ),
    "meldung_plan_uebersprungen": (
        "{auftrag}: Der Roboter war beschäftigt oder nicht erreichbar.",
        "{auftrag}: The robot was busy or unreachable.",
    ),
    "meldung_plan_verpasst_titel": (
        "{name}: Geplanter Lauf verpasst",
        "{name}: Scheduled run missed",
    ),
    "meldung_plan_verpasst": (
        "{auftrag}: Home Assistant lief zu der Zeit nicht.",
        "{auftrag}: Home Assistant was not running at that time.",
    ),
    "meldung_offline_titel": ("{name}: nicht erreichbar", "{name}: unreachable"),
    "meldung_offline": (
        "Seit {minuten} Minuten keine Verbindung zum Roboter.",
        "No connection to the robot for {minuten} minutes.",
    ),
    "beschreibung_raeume": ("{anzahl} Räume", "{anzahl} rooms"),
    "beschreibung_zonen": ("{anzahl} Zonen", "{anzahl} zones"),
    "beschreibung_zone": ("Zone", "Zone"),
    "beschreibung_raum": ("1 Raum", "1 room"),
}


def pick(value: Any, lang: int) -> Any:
    """Wählt aus (deutsch, englisch) rekursiv eine Sprache."""
    if isinstance(value, tuple):
        return value[lang]
    if isinstance(value, dict):
        return {k: pick(v, lang) for k, v in value.items()}
    return value


def build(lang: int) -> dict[str, Any]:
    config = pick(CONFIG, lang)
    for step in config["step"].values():
        step["data"] = {k: v["data"][lang] for k, v in FIELDS.items()}
        step["data_description"] = {k: v["help"][lang] for k, v in FIELDS.items()}
    return {
        "config": config,
        "options": pick(OPTIONS, lang),
        "device": {k: {"name": v[lang]} for k, v in DEVICE.items()},
        "entity": {p: {k: {"name": v[lang]} for k, v in e.items()} for p, e in ENTITIES.items()},
        "exceptions": {k: {"message": v[lang]} for k, v in EXCEPTIONS.items()},
        "selector": {
            k: {"options": {o: v[lang] for o, v in opts.items()}} for k, opts in SELECTOR.items()
        },
        "services": {
            k: {
                "name": name[lang],
                "description": desc[lang],
                "fields": {
                    f: {"name": n[lang], "description": d[lang]} for f, (n, d) in fields.items()
                },
            }
            for k, (name, desc, fields) in SERVICES.items()
        },
    }


def main() -> None:
    dump = lambda d: json.dumps(d, ensure_ascii=False, indent=2) + "\n"
    (ROOT / "translations").mkdir(exist_ok=True)
    (ROOT / "strings.json").write_text(dump(build(1)))
    (ROOT / "translations" / "en.json").write_text(dump(build(1)))
    (ROOT / "translations" / "de.json").write_text(dump(build(0)))


if __name__ == "__main__":
    main()
