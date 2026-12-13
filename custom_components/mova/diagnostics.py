"""Diagnose-Download: Eintrag, Antwort der Add-on-API und je Roboter Favoriten, Pläne, Archiv."""

from __future__ import annotations

from dataclasses import asdict
from typing import Any

from homeassistant.core import HomeAssistant

from .const import VERSION
from .geraet import AddonFehler
from .roboter import MovaConfigEntry


async def async_get_config_entry_diagnostics(
    hass: HomeAssistant, entry: MovaConfigEntry
) -> dict[str, Any]:
    daten = entry.runtime_data
    try:
        api: dict[str, Any] = asdict(await daten.api.async_status())
    except AddonFehler as err:
        api = {"fehler": str(err)}
    return {
        "version": VERSION,
        "entry": dict(entry.data),
        "optionen": dict(entry.options),
        "api": api,
        "roboter": [
            {
                **asdict(r.info),
                "favoriten": r.planer.favoriten,
                "plaene": r.planer.plaene,
                "archiv": {
                    "laeufe": len(r.archiv.laeufe),
                    "letzte_laeufe": r.archiv.laeufe[-5:],
                    "wechsel": r.archiv.wechsel,
                    "raumnamen": r.archiv.raumnamen,
                },
            }
            for r in daten.roboter.values()
        ],
    }
