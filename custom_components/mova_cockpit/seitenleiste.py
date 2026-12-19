"""Seitenleiste „MOVA Cockpit“: eigenes Panel für alle Nutzer, dazu die Abfrage des Archivs.

Das Panel steckt in derselben Datei wie die Karte (`frontend/mova.js`, gleiche Adresse, also nur
einmal geladen). Es zeigt alle Roboter des Add-ons; Daten kommen aus den Entitäten des Add-ons,
über `mova_cockpit/archiv` und `mova_cockpit/fahrweg` aus dem Archiv der Integration und über
`mova_cockpit/raeume` (siehe `raeume.py`) aus der API des Add-ons.
"""

from __future__ import annotations

from typing import Any

from homeassistant.components import panel_custom, websocket_api
from homeassistant.config_entries import ConfigEntryState
from homeassistant.core import HomeAssistant, callback
import probatio as vol

from .const import DOMAIN, NAME, PANEL_PFAD
from .raeume import async_raeume_anmelden
from .roboter import MovaConfigEntry


async def async_seitenleiste_anmelden(hass: HomeAssistant, module_url: str) -> None:
    await panel_custom.async_register_panel(
        hass,
        frontend_url_path=PANEL_PFAD,
        webcomponent_name="mova-panel",
        sidebar_title=NAME,
        sidebar_icon="mdi:robot-vacuum",
        module_url=module_url,
        embed_iframe=False,
        require_admin=False,
    )
    websocket_api.async_register_command(hass, ws_archiv)
    websocket_api.async_register_command(hass, ws_fahrweg)
    async_raeume_anmelden(hass)


@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/archiv", vol.Required("sauger"): str}
)
@callback
def ws_archiv(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Archiv (Läufe, Teilewechsel, Raumnamen) des Roboters mit diesem Sauger."""
    entries: list[MovaConfigEntry] = hass.config_entries.async_entries(DOMAIN)
    for entry in entries:
        if entry.state is not ConfigEntryState.LOADED:
            continue
        if roboter := entry.runtime_data.nach_sauger(msg["sauger"]):
            connection.send_result(msg["id"], roboter.archiv.daten)
            return
    connection.send_error(msg["id"], websocket_api.ERR_NOT_FOUND, "Roboter nicht gefunden")


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/fahrweg",
        vol.Required("sauger"): str,
        vol.Optional("start"): vol.Coerce(float),
        vol.Optional("ab", default=0): vol.All(int, vol.Range(min=0)),
    }
)
@callback
def ws_fahrweg(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Fahrweg eines Laufs (`start`) oder der laufenden Reinigung, ab dem Punkt `ab`."""
    entries: list[MovaConfigEntry] = hass.config_entries.async_entries(DOMAIN)
    for entry in entries:
        if entry.state is not ConfigEntryState.LOADED:
            continue
        if roboter := entry.runtime_data.nach_sauger(msg["sauger"]):
            weg = roboter.archiv.fahrweg(msg.get("start"), msg["ab"])
            if weg is None:
                connection.send_error(msg["id"], websocket_api.ERR_NOT_FOUND, "Kein Fahrweg")
            else:
                connection.send_result(msg["id"], weg)
            return
    connection.send_error(msg["id"], websocket_api.ERR_NOT_FOUND, "Roboter nicht gefunden")
