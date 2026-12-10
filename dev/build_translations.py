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
                "Steuerung und Daten kommen vom Add-on [MOVA Local](https://github.com/JustAnotherPU/mova-local-ha) von JustAnotherPU.",
                "One entry per robot. Add the card to a dashboard afterwards.\n\n"
                "Control and data come from the [MOVA Local](https://github.com/JustAnotherPU/mova-local-ha) add-on by JustAnotherPU.",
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
}
EXCEPTIONS: dict[str, T] = {
    "read_failed": ("Add-on nicht erreichbar: {error}", "Add-on not reachable: {error}")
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
        "device": {k: {"name": v[lang]} for k, v in DEVICE.items()},
        "entity": {p: {k: {"name": v[lang]} for k, v in e.items()} for p, e in ENTITIES.items()},
        "exceptions": {k: {"message": v[lang]} for k, v in EXCEPTIONS.items()},
    }


def main() -> None:
    dump = lambda d: json.dumps(d, ensure_ascii=False, indent=2) + "\n"
    (ROOT / "translations").mkdir(exist_ok=True)
    (ROOT / "strings.json").write_text(dump(build(1)))
    (ROOT / "translations" / "en.json").write_text(dump(build(1)))
    (ROOT / "translations" / "de.json").write_text(dump(build(0)))


if __name__ == "__main__":
    main()
