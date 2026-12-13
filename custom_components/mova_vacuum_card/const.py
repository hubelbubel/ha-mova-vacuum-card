"""Konstanten der Integration."""

from __future__ import annotations

from datetime import timedelta
from typing import Final

DOMAIN: Final = "mova_vacuum_card"
VERSION: Final = "0.6.0b1"
SCAN_INTERVAL: Final = timedelta(seconds=60)

CONF_VACUUM: Final = "vacuum"
"""Sauger-Entität des Add-ons MOVA Local (MQTT)."""
CONF_URL: Final = "url"
"""Adresse der HTTP-API des Add-ons, aus Sicht von Home Assistant."""
DEFAULT_URL: Final = "http://127.0.0.1:8099"

CARD_URL: Final = f"/{DOMAIN}/mova-vacuum-card.js"
CARD_FILE: Final = "frontend/mova-vacuum-card.js"

CONF_ZIELE: Final = "ziele"
"""Optionen: Benachrichtigungsdienste (`notify.*`), an die Meldungen gehen."""
CONF_EREIGNISSE: Final = "ereignisse"
"""Optionen: welche Ereignisse gemeldet werden."""

PANEL_URL: Final = f"/{DOMAIN}/mova-vacuum-panel.js"
PANEL_FILE: Final = "frontend/mova-vacuum-panel.js"
PANEL_PFAD: Final = "mova-vacuum"
"""Adresse der Seitenleiste: /mova-vacuum."""
