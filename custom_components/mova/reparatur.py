"""Umstieg von „MOVA Vacuum Card“: Reparaturmeldung, solange alte Einträge da sind.

Favoriten, Pläne und Archiv übernimmt „MOVA“ beim ersten Start selbst (siehe `planer.py`,
`archiv.py`). Die Meldung bietet an, die alten Einträge zu entfernen; dabei verschwindet auch die
alte Seitenleiste. Bis zum nächsten Neustart lädt das Frontend die alte Datei noch mit.
"""

from __future__ import annotations

from homeassistant.components import frontend
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import issue_registry as ir

from .const import ALT_DOMAIN, ALT_PANEL, DOMAIN

ISSUE = "alte_integration"


@callback
def async_alte_eintraege_melden(hass: HomeAssistant) -> None:
    alte = hass.config_entries.async_entries(ALT_DOMAIN)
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
    for entry in hass.config_entries.async_entries(ALT_DOMAIN):
        await hass.config_entries.async_remove(entry.entry_id)
    if ALT_PANEL in hass.data.get(frontend.DATA_PANELS, {}):
        frontend.async_remove_panel(hass, ALT_PANEL)
    ir.async_delete_issue(hass, DOMAIN, ISSUE)
