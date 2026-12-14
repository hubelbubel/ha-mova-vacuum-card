"""Konstanten der Integration."""

from __future__ import annotations

from typing import Final

DOMAIN: Final = "mova"
VERSION: Final = "0.9.0b1"

CONF_URL: Final = "url"
"""Adresse der HTTP-API des Add-ons, aus Sicht von Home Assistant."""
DEFAULT_URL: Final = "http://127.0.0.1:8099"

CONF_ZIELE: Final = "ziele"
"""Optionen: Benachrichtigungsdienste (`notify.*`), an die Meldungen gehen."""
CONF_EREIGNISSE: Final = "ereignisse"
"""Optionen: welche Ereignisse gemeldet werden."""

JS_URL: Final = f"/{DOMAIN}/mova.js"
JS_FILE: Final = "frontend/mova.js"
"""Karte und Seitenleiste in einer Datei."""
PANEL_PFAD: Final = "mova"
"""Adresse der Seitenleiste: /mova."""

GERAET_PREFIX: Final = "mova_local_"
"""Kennung der Robotergeräte des Add-ons in MQTT: `mova_local_<did>`."""

ALT_DOMAIN: Final = "mova_vacuum_card"
"""Vorgänger dieser Integration („MOVA Vacuum Card“, bis 0.6.0b1, je Roboter ein Eintrag)."""
ALT_PANEL: Final = "mova-vacuum"
