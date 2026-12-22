"""Raumeinstellungen und Reihenfolge für die Seitenleiste, über die HTTP-API des Add-ons.

Die API spricht bei mehreren Robotern nur für den ersten, sagt aber nicht, welcher das ist. Die
Integration erkennt ihn an den Räumen: Die Räume aus GET /api/rooms (Nummer und Name) müssen in der
Karte (`camera.<P>_map`, Attribut `rooms`) genau eines Roboters stehen. Mit nur einem Roboter ist
es dieser. Nennt die API die Räume nur „Room 1“, „Room 2“ (an der Anlage so gesehen), entscheidet
die Firmware: Die aus GET /api/state muss die genau eines Roboters sein, dessen Karte alle Nummern
kennt. Gefundenes wird bis zum Neuladen des Eintrags gemerkt.
"""

from __future__ import annotations

from dataclasses import asdict, replace
import logging
import re
from typing import Any

from homeassistant.components import websocket_api
from homeassistant.config_entries import ConfigEntryState
from homeassistant.core import HomeAssistant, callback
import probatio as vol

from .const import DOMAIN
from .geraet import AddonAbgelehnt, AddonFehler, RaumDaten
from .roboter import MovaConfigEntry, MovaDaten, Roboter

_LOGGER = logging.getLogger(__name__)
_OHNE_NAMEN = re.compile(r"Room \d+")


@callback
def async_raeume_anmelden(hass: HomeAssistant) -> None:
    websocket_api.async_register_command(hass, ws_raeume)
    websocket_api.async_register_command(hass, ws_raum_einstellen)
    websocket_api.async_register_command(hass, ws_reihenfolge)


def karten_raeume(hass: HomeAssistant, roboter: Roboter) -> set[tuple[int, str]]:
    """(Nummer, Name) der Räume in der Karte des Roboters."""
    kamera = roboter.planer.entitaet("camera", "map")
    state = hass.states.get(kamera) if kamera else None
    raeume = state.attributes.get("rooms") if state else None
    if not isinstance(raeume, dict):
        return set()
    out = set()
    for key, raum in raeume.items():
        if isinstance(raum, dict) and str(key).isdigit():
            out.add((int(key), str(raum.get("name") or "")))
    return out


async def _nach_firmware(hass: HomeAssistant, daten: MovaDaten, raum_daten: RaumDaten) -> list[str]:
    """Roboter mit der Firmware der API, deren Karte alle Raumnummern der API kennt."""
    try:
        firmware = (await daten.api.async_status()).firmware
    except AddonFehler as err:
        _LOGGER.debug("Firmware nicht lesbar: %s", err)
        return []
    if not firmware:
        return []
    nummern = {r.id for r in raum_daten.raeume}
    out = []
    for did, r in daten.roboter.items():
        sensor = r.planer.entitaet("sensor", "firmware_version")
        state = hass.states.get(sensor) if sensor else None
        if state is None or state.state in ("unavailable", "unknown"):
            return []  # Der andere könnte dieselbe Firmware haben
        if state.state == firmware and nummern <= {i for i, _ in karten_raeume(hass, r)}:
            out.append(did)
    return out


def mit_kartennamen(hass: HomeAssistant, roboter: Roboter, raum_daten: RaumDaten) -> RaumDaten:
    """Setzt für „Room 1“ der API den Namen aus der Karte des Roboters ein."""
    namen = dict(karten_raeume(hass, roboter))
    raeume = [
        replace(r, name=namen.get(r.id) or r.name) if _OHNE_NAMEN.fullmatch(r.name) else r
        for r in raum_daten.raeume
    ]
    return replace(raum_daten, raeume=raeume)


async def api_roboter(hass: HomeAssistant, daten: MovaDaten, raum_daten: RaumDaten) -> str | None:
    """`did` des Roboters, für den die API spricht, oder None, wenn das nicht eindeutig ist."""
    if daten.api_did in daten.roboter:
        return daten.api_did
    if len(daten.roboter) == 1:
        daten.api_did = next(iter(daten.roboter))
        return daten.api_did
    api = {(r.id, r.name) for r in raum_daten.raeume}
    if not api:
        return None
    passend = [did for did, r in daten.roboter.items() if api <= karten_raeume(hass, r)]
    if not passend and all(_OHNE_NAMEN.fullmatch(name) for _, name in api):
        passend = await _nach_firmware(hass, daten, raum_daten)
    if len(passend) != 1:
        _LOGGER.debug("Roboter der Add-on-API nicht eindeutig: %s", passend)
        return None
    daten.api_did = passend[0]
    _LOGGER.info("Add-on-API spricht für %s", daten.roboter[passend[0]].info.name)
    return daten.api_did


def _eintrag(hass: HomeAssistant, vacuum: str) -> tuple[MovaDaten, str] | None:
    entries: list[MovaConfigEntry] = hass.config_entries.async_entries(DOMAIN)
    for entry in entries:
        if entry.state is not ConfigEntryState.LOADED:
            continue
        daten = entry.runtime_data
        for did, r in daten.roboter.items():
            if r.info.vacuum == vacuum:
                return daten, did
    return None


def _antwort(raum_daten: RaumDaten) -> dict[str, Any]:
    return {"verfuegbar": True, **asdict(raum_daten)}


def _nicht(grund: str, **mehr: Any) -> dict[str, Any]:
    return {"verfuegbar": False, "grund": grund, **mehr}


async def _laden(
    hass: HomeAssistant, vacuum: str
) -> tuple[MovaDaten | None, RaumDaten | None, dict[str, Any] | None]:
    """Räume des Saugers; sonst eine Antwort mit Grund (nicht verfügbar)."""
    gefunden = _eintrag(hass, vacuum)
    if gefunden is None:
        return None, None, _nicht("unbekannt")
    daten, did = gefunden
    try:
        raum_daten = await daten.api.async_raeume()
    except AddonFehler as err:
        _LOGGER.debug("Räume nicht lesbar: %s", err)
        return daten, None, _nicht("keine_verbindung")
    if not raum_daten.karte:
        return daten, None, _nicht("keine_karte")
    fuer = await api_roboter(hass, daten, raum_daten)
    if fuer is None:
        return daten, None, _nicht("unklar")
    if fuer != did:
        return daten, None, _nicht("anderer_roboter", roboter=daten.roboter[fuer].info.name)
    return daten, mit_kartennamen(hass, daten.roboter[did], raum_daten), None


@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/raeume", vol.Required("sauger"): str}
)
@websocket_api.async_response
async def ws_raeume(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Räume mit Einstellungen und Reihenfolge, oder warum es sie für diesen Roboter nicht gibt."""
    _, raum_daten, nicht = await _laden(hass, msg["sauger"])
    connection.send_result(msg["id"], nicht or _antwort(raum_daten))  # type: ignore[arg-type]


async def _aendern(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    aenderung: Any,
) -> None:
    daten, raum_daten, nicht = await _laden(hass, msg["sauger"])
    if nicht is not None or daten is None or raum_daten is None:
        grund = nicht["grund"] if nicht else "unbekannt"
        connection.send_error(msg["id"], grund, grund)
        return
    try:
        await aenderung(daten.api)
    except AddonAbgelehnt as err:
        _LOGGER.warning("Add-on hat die Änderung abgelehnt: %s", err)
        code = "raumweise_aus" if err.raumweise_aus else "abgelehnt"
        connection.send_error(msg["id"], code, err.fehler)
        return
    except AddonFehler as err:
        connection.send_error(msg["id"], "keine_verbindung", str(err))
        return
    try:
        neu = await daten.api.async_raeume()
    except AddonFehler:
        neu = raum_daten
    if (roboter := daten.nach_sauger(msg["sauger"])) is not None:
        neu = mit_kartennamen(hass, roboter, neu)
    connection.send_result(msg["id"], _antwort(neu))


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/raum_einstellen",
        vol.Required("sauger"): str,
        vol.Required("raum"): int,
        vol.Optional("art"): vol.In([0, 1, 2]),
        vol.Optional("saugkraft"): vol.In([0, 1, 2, 3]),
        vol.Optional("wasser"): vol.In([1, 2, 3]),
        vol.Optional("durchgaenge"): vol.In([1, 2, 3]),
    }
)
@websocket_api.async_response
async def ws_raum_einstellen(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Werte eines Raums setzen; Antwort wie `mova/raeume`."""
    werte = {k: msg[k] for k in ("art", "saugkraft", "wasser", "durchgaenge") if k in msg}
    if not werte:
        connection.send_error(msg["id"], websocket_api.ERR_INVALID_FORMAT, "kein Wert")
        return

    async def aenderung(api: Any) -> None:
        await api.async_raum_einstellen(msg["raum"], **werte)

    await _aendern(hass, connection, msg, aenderung)


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/reihenfolge",
        vol.Required("sauger"): str,
        vol.Exclusive("raeume", "art"): [int],
        vol.Exclusive("zuruecksetzen", "art"): True,
    }
)
@websocket_api.async_response
async def ws_reihenfolge(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Reihenfolge setzen (`raeume`: diese zuerst) oder zurücksetzen; Antwort wie `mova/raeume`."""
    raeume = msg.get("raeume")
    if not msg.get("zuruecksetzen") and (not raeume or len(set(raeume)) != len(raeume)):
        connection.send_error(msg["id"], websocket_api.ERR_INVALID_FORMAT, "Räume fehlen")
        return

    async def aenderung(api: Any) -> None:
        if msg.get("zuruecksetzen"):
            await api.async_reihenfolge_zuruecksetzen()
        else:
            await api.async_reihenfolge(raeume)

    await _aendern(hass, connection, msg, aenderung)
