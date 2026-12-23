"""Umstieg von den Vorgängern: Daten übernehmen, alte Einträge entfernen.

„MOVA“ (0.7 bis 0.9, Domain `mova`): Die Einrichtung übernimmt Favoriten, Pläne, Archiv und
Benachrichtigungen und entfernt den alten Eintrag (`async_vorgaenger_ersetzen`). Bis zum Neustart
lädt das Frontend noch die alte Datei mit; eine Meldung bittet um den Neustart.

„MOVA Vacuum Card“ (bis 0.6, je Roboter ein Eintrag): Favoriten, Pläne und Archiv übernehmen
`planer.py` und `archiv.py` beim ersten Start selbst. Eine Reparaturmeldung bietet an, die alten
Einträge zu entfernen; dabei verschwindet auch die alte Seitenleiste. Bleibt doch ein Eintrag von
„MOVA“ übrig, gilt die Meldung auch für ihn.
"""

from __future__ import annotations

import logging
from typing import Any

from homeassistant.components import frontend
from homeassistant.config_entries import ConfigEntry, ConfigEntryState, OperationNotAllowed
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import issue_registry as ir
from homeassistant.helpers.storage import Store

from . import archiv, planer, regeln
from .const import ALT_DOMAIN, ALT_PANEL, CONF_EREIGNISSE, DOMAIN, VORGAENGER, VORGAENGER_PANEL
from .roboter import roboter_finden

_LOGGER = logging.getLogger(__name__)

ISSUE = "alte_integration"
NEUSTART = "neustart"
INHALT = ("favoriten", "plaene", "laeufe", "wechsel")
"""Schlüssel, an denen ein Speicher Inhalt hat (Planer bzw. Archiv)."""


def _alte_eintraege(hass: HomeAssistant) -> list[ConfigEntry]:
    return [
        *hass.config_entries.async_entries(VORGAENGER),
        *hass.config_entries.async_entries(ALT_DOMAIN),
    ]


def vorgaenger_da(hass: HomeAssistant) -> bool:
    """Ist „MOVA“ (0.7 bis 0.9) noch eingerichtet?"""
    return bool(hass.config_entries.async_entries(VORGAENGER))


def vorgaenger_optionen(hass: HomeAssistant) -> dict[str, Any]:
    """Benachrichtigungen aus „MOVA“, falls dort welche eingestellt sind."""
    for entry in hass.config_entries.async_entries(VORGAENGER):
        if entry.options:
            return regeln.mit_pause(entry.options, CONF_EREIGNISSE)
    return {}


def _leer(daten: dict[str, Any] | None) -> bool:
    return not daten or not any(daten.get(schluessel) for schluessel in INHALT)


async def async_vorgaenger_ersetzen(hass: HomeAssistant) -> None:
    """Einträge von „MOVA“ ablösen. Die eigenen Einträge dürfen dabei nicht geladen sein.

    Erst entladen (dabei sichert „MOVA“ sein Archiv und beendet geplante Läufe), dann Favoriten,
    Pläne und Archiv je Roboter kopieren, sofern es hier keine gibt, dann entfernen (dabei löscht
    „MOVA“ seine Speicher).
    """
    alte = hass.config_entries.async_entries(VORGAENGER)
    if not alte:
        return
    for entry in alte:
        try:
            await hass.config_entries.async_unload(entry.entry_id)
        except OperationNotAllowed:
            _LOGGER.debug("Eintrag %s von MOVA lässt sich nicht entladen", entry.entry_id)
    for info in roboter_finden(hass):
        for schluessel, version in (
            (info.did, planer.STORE_VERSION),
            (f"{info.did}.archiv", archiv.STORE_VERSION),
        ):
            neu: Store[dict[str, Any]] = Store(hass, version, f"{DOMAIN}.{schluessel}")
            if not _leer(await neu.async_load()):
                continue
            alt: Store[dict[str, Any]] = Store(hass, version, f"{VORGAENGER}.{schluessel}")
            daten = await alt.async_load()
            if daten is not None and not _leer(daten):
                await neu.async_save(daten)
                _LOGGER.info("%s aus MOVA übernommen", f"{VORGAENGER}.{schluessel}")
    for entry in alte:
        await hass.config_entries.async_remove(entry.entry_id)
    if VORGAENGER_PANEL in hass.data.get(frontend.DATA_PANELS, {}):
        frontend.async_remove_panel(hass, VORGAENGER_PANEL)
    ir.async_create_issue(
        hass,
        DOMAIN,
        NEUSTART,
        is_fixable=False,
        is_persistent=False,
        severity=ir.IssueSeverity.WARNING,
        translation_key=NEUSTART,
    )


@callback
def async_alte_eintraege_melden(hass: HomeAssistant) -> None:
    alte = _alte_eintraege(hass)
    if not alte:
        ir.async_delete_issue(hass, DOMAIN, ISSUE)
        return
    ir.async_create_issue(
        hass,
        DOMAIN,
        ISSUE,
        is_fixable=True,
        is_persistent=False,
        severity=ir.IssueSeverity.WARNING,
        translation_key=ISSUE,
        translation_placeholders={"anzahl": str(len(alte))},
    )


async def async_alte_eintraege_entfernen(hass: HomeAssistant) -> None:
    if vorgaenger_da(hass):
        # Eigene Einträge ruhen, solange kopiert wird, und laden danach die übernommenen Speicher.
        eigene = [
            entry.entry_id
            for entry in hass.config_entries.async_entries(DOMAIN)
            if entry.state is ConfigEntryState.LOADED
        ]
        for entry_id in eigene:
            await hass.config_entries.async_unload(entry_id)
        await async_vorgaenger_ersetzen(hass)
        for entry_id in eigene:
            await hass.config_entries.async_setup(entry_id)
    for entry in hass.config_entries.async_entries(ALT_DOMAIN):
        await hass.config_entries.async_remove(entry.entry_id)
    if ALT_PANEL in hass.data.get(frontend.DATA_PANELS, {}):
        frontend.async_remove_panel(hass, ALT_PANEL)
    ir.async_delete_issue(hass, DOMAIN, ISSUE)
