"""Diagnose-Download: Eintrag, Antworten der Add-on-API (Status, Räume) und je Roboter Favoriten,
Pläne, Archiv und die Räume seiner Karte (für die Zuordnung der API, `raeume.py`)."""

from __future__ import annotations

from dataclasses import asdict
from typing import Any

from homeassistant.core import HomeAssistant

from .const import VERSION
from .geraet import AddonFehler
from .raeume import api_roboter, karten_raeume
from .roboter import MovaConfigEntry


async def async_get_config_entry_diagnostics(
    hass: HomeAssistant, entry: MovaConfigEntry
) -> dict[str, Any]:
    daten = entry.runtime_data
    try:
        api: dict[str, Any] = asdict(await daten.api.async_status())
    except AddonFehler as err:
        api = {"fehler": str(err)}
    try:
        raum_daten = await daten.api.async_raeume()
    except AddonFehler as err:
        raeume: dict[str, Any] = {"fehler": str(err)}
    else:
        raeume = asdict(raum_daten)
        did = api_roboter(hass, daten, raum_daten)
        raeume["fuer"] = daten.roboter[did].info.name if did else None
    return {
        "version": VERSION,
        "entry": dict(entry.data),
        "optionen": dict(entry.options),
        "api": api,
        "raeume": raeume,
        "roboter": [
            {
                **asdict(r.info),
                "karten_raeume": sorted(karten_raeume(hass, r)),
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
