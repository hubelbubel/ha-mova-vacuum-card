"""Welcher Roboter in Home Assistant ist welcher in der API des Add-ons?

Der Fork `hubelbubel/ha-mova-local` nennt seine Roboter mit Präfix und Namen, aber bewusst ohne
Gerätekennung. Das Präfix ist der Anfang der Entitätsnamen, mit denen das Add-on den Roboter
angelegt hat. Zugeordnet wird über den ursprünglich vorgeschlagenen Namen des Saugers, seine
heutige Entität und den Namen des Geräts, und nur, wenn genau ein Roboter passt.
"""

from __future__ import annotations

from time import monotonic

from homeassistant.config_entries import ConfigEntryState
from homeassistant.core import HomeAssistant
from homeassistant.helpers import device_registry as dr, entity_registry as er

from .const import DOMAIN
from .geraet import AddonApi, ApiRoboter
from .regeln import namensteil
from .roboter import MovaConfigEntry, MovaDaten, Roboter

GILT_S = 60.0
"""Sekunden: So lange gilt eine Zuordnung; danach fällt ein Update des Add-ons auf."""


def _merkmale(hass: HomeAssistant, roboter: Roboter) -> list[str]:
    """Mögliche Präfixe und Namen des Roboters, das sicherste zuerst."""
    info = roboter.info
    eintrag = er.async_get(hass).async_get(info.vacuum)
    geraet = dr.async_get(hass).async_get(info.device_id)
    return [
        m
        for m in (
            geraet.name if geraet else None,
            eintrag.suggested_object_id if eintrag else None,
            namensteil(info.vacuum),
        )
        if m
    ]


def zuordnen(
    hass: HomeAssistant, roboter: dict[str, Roboter], api: list[ApiRoboter]
) -> dict[str, str]:
    """`did` → Präfix; Roboter ohne eindeutigen Partner fehlen."""
    if len(roboter) == 1 and len(api) == 1:
        return {next(iter(roboter)): api[0].praefix}
    out: dict[str, str] = {}
    merkmale = {did: _merkmale(hass, r) for did, r in roboter.items()}
    for stufe in range(3):
        for did, liste in merkmale.items():
            if did in out or len(liste) <= stufe:
                continue
            frei = [a for a in api if a.praefix not in out.values()]
            passend = [a for a in frei if liste[stufe] in (a.name, a.praefix)]
            if len(passend) == 1:
                out[did] = passend[0].praefix
    return out


async def async_api_fuer(
    hass: HomeAssistant, daten: MovaDaten, did: str
) -> tuple[bool, AddonApi | None]:
    """(neu, API für diesen Roboter); neu: Das Add-on kennt `?robot=`.

    Die API fehlt beim ursprünglichen Add-on und wenn der Roboter nicht eindeutig ist. Wirft
    `AddonFehler`, wenn das Add-on nicht antwortet.
    """
    if monotonic() >= daten.zuordnung_bis:
        api = await daten.api.async_roboter()
        daten.zuordnung = None if api is None else zuordnen(hass, daten.roboter, api)
        daten.zuordnung_bis = monotonic() + GILT_S
    if daten.zuordnung is None:
        return False, None
    praefix = daten.zuordnung.get(did)
    return True, daten.api.fuer(praefix) if praefix else None


def finden(hass: HomeAssistant, vacuum: str) -> tuple[MovaDaten, str] | None:
    """Laufzeitdaten und `did` des Roboters mit diesem Sauger."""
    entries: list[MovaConfigEntry] = hass.config_entries.async_entries(DOMAIN)
    for entry in entries:
        if entry.state is not ConfigEntryState.LOADED:
            continue
        for did, r in entry.runtime_data.roboter.items():
            if r.info.vacuum == vacuum:
                return entry.runtime_data, did
    return None
