"""Karteneditor der Seitenleiste: reicht die Karten-Adressen des Add-ons an den Browser weiter.

Der Browser erreicht das Add-on nicht selbst. `mova_cockpit/karte_lesen` und
`mova_cockpit/karte_aendern` kennen nur die hier aufgezählten Adressen und geben Status und Antwort
unverändert zurück: Die Prüfungen macht das Add-on, die Texte die Oberfläche (`map-edit.ts`).
Ändern dürfen nur Administratoren. Alles braucht den Fork `hubelbubel/ha-mova-local` ab 0.4.0,
sonst kommt der Fehler `altes_addon`.
"""

from __future__ import annotations

from dataclasses import asdict
import logging
from typing import Any

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback
import probatio as vol

from .const import DOMAIN
from .geraet import AddonApi, AddonFehler
from .zuordnung import async_api_fuer, finden

_LOGGER = logging.getLogger(__name__)

LESEN = {
    "karte": "/api/map",
    "raster": "/api/map/grid",
    "raeume": "/api/rooms",
    "spur": "/api/map/path",
    "verlauf": "/api/gallery",
    "aenderungen": "/api/mapedit/edits",
    "sicherungen": "/api/mapvault",
}
AENDERN = {
    # Teile auf der Karte
    "zones": "/api/mapedit/zones",
    "thresholds": "/api/mapedit/thresholds",
    "curtains": "/api/mapedit/curtains",
    "low_lying": "/api/mapedit/low_lying",
    "carpets": "/api/mapedit/carpets",
    "furniture": "/api/mapedit/furniture",
    # Räume
    "raum_name": "/api/mapedit/room/rename",
    "raum_art": "/api/mapedit/room/type",
    "raum_verstecken": "/api/mapedit/room/hidden",
    "raum_boden": "/api/rooms/floor",
    # Karten
    "karte_name": "/api/mapedit/map/rename",
    "karte_drehen": "/api/mapedit/map/rotate",
    "karte_waehlen": "/api/mapedit/select",
    "zuruecknehmen": "/api/mapedit/undo",
    "sichern": "/api/mapvault/backup",
    "anfordern": "/api/map/request",
    # Umbau: nur mit `map_destructive` im Add-on, mit eingetipptem Namen und nach einer Sicherung
    "verbinden": "/api/mapedit/x/merge",
    "teilen": "/api/mapedit/x/split",
    "zurueckholen": "/api/mapedit/x/restore",
}


@callback
def async_karte_anmelden(hass: HomeAssistant) -> None:
    websocket_api.async_register_command(hass, ws_karte_lesen)
    websocket_api.async_register_command(hass, ws_karte_aendern)


async def _api(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> AddonApi | None:
    """API für den Roboter; sonst None, dann ist der Fehler schon gemeldet."""
    gefunden = finden(hass, msg["sauger"])
    if gefunden is None:
        connection.send_error(msg["id"], "unbekannt", "Roboter nicht gefunden")
        return None
    try:
        neu, api = await async_api_fuer(hass, *gefunden)
    except AddonFehler as err:
        connection.send_error(msg["id"], "keine_verbindung", str(err))
        return None
    if api is None:
        code = "unklar" if neu else "altes_addon"
        connection.send_error(msg["id"], code, code)
    return api


async def _fragen(connection: websocket_api.ActiveConnection, msg_id: int, anfrage: Any) -> None:
    try:
        antwort = await anfrage
    except AddonFehler as err:
        _LOGGER.debug("Karte: %s", err)
        connection.send_error(msg_id, "keine_verbindung", str(err))
        return
    connection.send_result(msg_id, asdict(antwort))


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/karte_lesen",
        vol.Required("sauger"): str,
        vol.Required("was"): vol.In(list(LESEN)),
        vol.Optional("verlauf"): vol.All(int, vol.Range(min=0)),
    }
)
@websocket_api.async_response
async def ws_karte_lesen(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Karte, Raster, Spur, Sicherungen …: Antwort {status, daten} des Add-ons."""
    if (api := await _api(hass, connection, msg)) is None:
        return
    parameter = (
        {"history": str(msg["verlauf"])} if msg["was"] == "spur" and "verlauf" in msg else {}
    )
    await _fragen(connection, msg["id"], api.async_roh("GET", LESEN[msg["was"]], None, **parameter))


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/karte_aendern",
        vol.Required("sauger"): str,
        vol.Required("was"): vol.In(list(AENDERN)),
        vol.Required("daten"): dict,
    }
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_karte_aendern(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Eine Änderung der Karte: Antwort {status, daten} des Add-ons."""
    if (api := await _api(hass, connection, msg)) is None:
        return
    await _fragen(connection, msg["id"], api.async_roh("POST", AENDERN[msg["was"]], msg["daten"]))
