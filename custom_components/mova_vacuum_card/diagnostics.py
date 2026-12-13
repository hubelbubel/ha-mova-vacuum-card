"""Diagnose-Download: Eintrag und letzte Antwort des Add-ons."""

from __future__ import annotations

from dataclasses import asdict
from typing import Any

from homeassistant.core import HomeAssistant

from .const import VERSION
from .coordinator import MovaVacuumCardConfigEntry


async def async_get_config_entry_diagnostics(
    hass: HomeAssistant, entry: MovaVacuumCardConfigEntry
) -> dict[str, Any]:
    return {
        "version": VERSION,
        "entry": dict(entry.data),
        "data": asdict(entry.runtime_data.coordinator.data),
        "optionen": dict(entry.options),
        "favoriten": entry.runtime_data.planer.favoriten,
        "plaene": entry.runtime_data.planer.plaene,
        "archiv": {
            "laeufe": len(entry.runtime_data.archiv.laeufe),
            "letzte_laeufe": entry.runtime_data.archiv.laeufe[-5:],
            "wechsel": entry.runtime_data.archiv.wechsel,
        },
    }
