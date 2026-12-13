"""Aktionen der Integration: Favoriten, Starten und Planen eines Auftrags.

Die Karte ruft sie auf; sie gehen auch in Automationen. Der Roboter wird über seinen Sauger
(`sauger: vacuum.…`) gewählt, wie in der Karte.
"""

from __future__ import annotations

from typing import Any

from homeassistant.config_entries import ConfigEntryState
from homeassistant.core import (
    HomeAssistant,
    ServiceCall,
    ServiceResponse,
    SupportsResponse,
    callback,
)
from homeassistant.helpers import config_validation as cv
import probatio as vol

from . import regeln
from .const import CONF_VACUUM, DOMAIN
from .coordinator import MovaVacuumCardConfigEntry
from .planer import Planer, fehler

SAUGER = "sauger"
AUFTRAG: dict[Any, Any] = {
    vol.Optional("ziel"): vol.In(regeln.ZIELE),
    vol.Optional("raeume"): [vol.Coerce(int)],
    vol.Optional("raumnamen"): [cv.string],
    vol.Optional("zonen"): [vol.All([vol.Coerce(float)], vol.Length(min=4, max=4))],
    vol.Optional("punkt"): vol.All([vol.Coerce(float)], vol.Length(min=2, max=2)),
    vol.Optional("wiederholungen"): vol.All(vol.Coerce(int), vol.Range(min=1, max=3)),
    vol.Optional("einstellungen"): {vol.In([k for k, _ in regeln.EINSTELLUNGEN]): cv.string},
}
BASIS = {vol.Required(SAUGER): cv.entity_id}

SCHEMATA = {
    "favorit_speichern": vol.Schema({**BASIS, vol.Required("name"): cv.string, **AUFTRAG}),
    "favorit_loeschen": vol.Schema({**BASIS, vol.Required("favorit"): cv.string}),
    "starten": vol.Schema({**BASIS, vol.Optional("favorit"): cv.string, **AUFTRAG}),
    "planen": vol.Schema(
        {
            **BASIS,
            vol.Required("zeitpunkt"): cv.datetime,
            vol.Optional("favorit"): cv.string,
            **AUFTRAG,
        }
    ),
    "plan_loeschen": vol.Schema({**BASIS, vol.Required("plan"): cv.string}),
}


def planer_fuer(hass: HomeAssistant, sauger: str) -> Planer:
    entries: list[MovaVacuumCardConfigEntry] = hass.config_entries.async_entries(DOMAIN)
    for entry in entries:
        if entry.data.get(CONF_VACUUM) == sauger and entry.state is ConfigEntryState.LOADED:
            return entry.runtime_data.planer
    raise fehler("sauger_unbekannt", sauger=sauger)


def _auftrag(daten: dict[str, Any]) -> dict[str, Any]:
    return {k: v for k, v in daten.items() if k not in (SAUGER, "name", "favorit", "zeitpunkt")}


@callback
def async_dienste_anmelden(hass: HomeAssistant) -> None:
    async def favorit_speichern(call: ServiceCall) -> ServiceResponse:
        planer = planer_fuer(hass, call.data[SAUGER])
        favorit = await planer.async_favorit_speichern(call.data["name"], _auftrag(dict(call.data)))
        return {"favorit": favorit["id"]}

    async def favorit_loeschen(call: ServiceCall) -> None:
        await planer_fuer(hass, call.data[SAUGER]).async_favorit_loeschen(call.data["favorit"])

    async def starten(call: ServiceCall) -> None:
        planer = planer_fuer(hass, call.data[SAUGER])
        if favorit := call.data.get("favorit"):
            await planer.async_ausfuehren(planer.favorit(favorit))
        else:
            await planer.async_ausfuehren(_auftrag(dict(call.data)))

    async def planen(call: ServiceCall) -> ServiceResponse:
        planer = planer_fuer(hass, call.data[SAUGER])
        name = None
        if favorit_id := call.data.get("favorit"):
            favorit = planer.favorit(favorit_id)
            daten, name = favorit, favorit["name"]
        else:
            daten = _auftrag(dict(call.data))
        plan = await planer.async_planen(call.data["zeitpunkt"], daten, name)
        return {"plan": plan["id"], "zeit": plan["zeit"]}

    async def plan_loeschen(call: ServiceCall) -> None:
        await planer_fuer(hass, call.data[SAUGER]).async_plan_loeschen(call.data["plan"])

    optional = SupportsResponse.OPTIONAL
    hass.services.async_register(
        DOMAIN, "favorit_speichern", favorit_speichern, SCHEMATA["favorit_speichern"], optional
    )
    hass.services.async_register(
        DOMAIN, "favorit_loeschen", favorit_loeschen, SCHEMATA["favorit_loeschen"]
    )
    hass.services.async_register(DOMAIN, "starten", starten, SCHEMATA["starten"])
    hass.services.async_register(DOMAIN, "planen", planen, SCHEMATA["planen"], optional)
    hass.services.async_register(DOMAIN, "plan_loeschen", plan_loeschen, SCHEMATA["plan_loeschen"])
