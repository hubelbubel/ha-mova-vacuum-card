"""Konstanten der Integration."""

from __future__ import annotations

from datetime import timedelta
from typing import Final

DOMAIN: Final = "mova_vacuum_card"
VERSION: Final = "0.4.0b1"
SCAN_INTERVAL: Final = timedelta(seconds=60)

CONF_VACUUM: Final = "vacuum"
"""Sauger-Entität des Add-ons MOVA Local (MQTT)."""
CONF_URL: Final = "url"
"""Adresse der HTTP-API des Add-ons, aus Sicht von Home Assistant."""
DEFAULT_URL: Final = "http://127.0.0.1:8099"

CARD_URL: Final = f"/{DOMAIN}/mova-vacuum-card.js"
CARD_FILE: Final = "frontend/mova-vacuum-card.js"
