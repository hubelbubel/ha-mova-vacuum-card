"""Seitenleiste „MOVA“: eigenes Panel für alle Nutzer, dazu die Abfrage des Archivs.

Das Panel ist eine eigene JS-Datei (`frontend/mova-vacuum-panel.js`), damit die Karte nicht
langsamer lädt. Es zeigt alle eingerichteten Roboter; Daten kommen aus den Entitäten des Add-ons
und über `mova_vacuum_card/archiv` aus dem Archiv der Integration.
"""

from __future__ import annotations

from pathlib import Path
from typing import Any

from homeassistant.components import panel_custom, websocket_api
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntryState
from homeassistant.core import HomeAssistant, callback
import probatio as vol

from .const import CONF_VACUUM, DOMAIN, PANEL_FILE, PANEL_PFAD, PANEL_URL, VERSION
from .coordinator import MovaVacuumCardConfigEntry


async def async_seitenleiste_anmelden(hass: HomeAssistant) -> None:
    await hass.http.async_register_static_paths(
        [StaticPathConfig(PANEL_URL, str(Path(__file__).parent / PANEL_FILE), cache_headers=False)]
    )
    await panel_custom.async_register_panel(
        hass,
        frontend_url_path=PANEL_PFAD,
        webcomponent_name="mova-vacuum-panel",
        sidebar_title="MOVA",
        sidebar_icon="mdi:robot-vacuum",
        module_url=f"{PANEL_URL}?v={VERSION}",
        embed_iframe=False,
        require_admin=False,
    )
    websocket_api.async_register_command(hass, ws_archiv)


@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/archiv", vol.Required("sauger"): str}
)
@callback
def ws_archiv(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Archiv (Läufe, Teilewechsel, Raumnamen) des Roboters mit diesem Sauger."""
    entries: list[MovaVacuumCardConfigEntry] = hass.config_entries.async_entries(DOMAIN)
    for entry in entries:
        if entry.data.get(CONF_VACUUM) == msg["sauger"] and entry.state is ConfigEntryState.LOADED:
            connection.send_result(msg["id"], entry.runtime_data.archiv.daten)
            return
    connection.send_error(msg["id"], websocket_api.ERR_NOT_FOUND, "Roboter nicht eingerichtet")
