"""MOVA Cockpit: Seitenleiste, Karte, Favoriten, Planen, Meldungen und Archiv für MOVA Local.

Die Roboter selbst kommen vom Add-on MOVA Local über MQTT. Die Integration hat einen Eintrag für
das Add-on, erkennt dessen Roboter und führt je Roboter Favoriten, geplante Läufe, Meldungen und
das Archiv. Ihre Entitäten hängen am Robotergerät des Add-ons. Karte und Seitenleiste stecken in
einer Datei, die die Integration selbst im Frontend lädt.
"""

from __future__ import annotations

from collections.abc import Callable
from datetime import datetime
from pathlib import Path
from typing import Any

from homeassistant.components.frontend import add_extra_js_url
from homeassistant.components.http import StaticPathConfig
from homeassistant.const import Platform
from homeassistant.core import CALLBACK_TYPE, Event, HomeAssistant, callback
from homeassistant.helpers import (
    config_validation as cv,
    device_registry as dr,
    entity_registry as er,
)
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.event import async_call_later
from homeassistant.helpers.typing import ConfigType

from . import regeln
from .archiv import Archiv
from .const import CONF_EREIGNISSE, CONF_URL, DOMAIN, JS_FILE, JS_URL, VERSION
from .dienste import async_dienste_anmelden
from .geraet import DEMO, AddonApi
from .planer import Planer
from .reparatur import async_alte_eintraege_melden
from .roboter import MovaConfigEntry, MovaDaten, Roboter, alter_eintrag, roboter_finden
from .seitenleiste import async_seitenleiste_anmelden
from .spur import async_spur_sichern
from .waechter import Waechter

PLATFORMS: list[Platform] = [Platform.SENSOR]
CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)
NEU_LADEN_NACH = 3.0
"""Sekunden: Änderungen an den Robotern (neu, entfernt, umbenannt) gesammelt abwarten."""


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """Oberfläche einmal bereitstellen und im Frontend laden, Dienste anmelden."""
    await hass.http.async_register_static_paths(
        [StaticPathConfig(JS_URL, str(Path(__file__).parent / JS_FILE), cache_headers=False)]
    )
    url = f"{JS_URL}?v={VERSION}"
    add_extra_js_url(hass, url)
    async_dienste_anmelden(hass)
    await async_seitenleiste_anmelden(hass, url)
    return True


async def async_migrate_entry(hass: HomeAssistant, entry: MovaConfigEntry) -> bool:
    """1.2: Ereignis „ungeplante Pause“ in die Auswahl. 1.3: Name des Add-ons, wenn unverändert."""
    if entry.version == 1 and entry.minor_version < 2:
        hass.config_entries.async_update_entry(
            entry, options=regeln.mit_pause(entry.options, CONF_EREIGNISSE), minor_version=2
        )
    if entry.version == 1 and entry.minor_version < 3:
        titel = "MOVA Hub" if entry.title == "MOVA Local" else entry.title
        hass.config_entries.async_update_entry(entry, title=titel, minor_version=3)
    return True


async def async_setup_entry(hass: HomeAssistant, entry: MovaConfigEntry) -> bool:
    url = entry.data[CONF_URL]
    daten = MovaDaten(AddonApi(url, None if url == DEMO else async_get_clientsession(hass)))
    entry.runtime_data = daten
    for info in roboter_finden(hass):
        alt = alter_eintrag(hass, info)
        planer = Planer(hass, info.did, info.vacuum, alt)
        waechter = Waechter(hass, info.name, planer, dict(entry.options))
        await planer.async_laden(waechter.async_plan)
        archiv = Archiv(hass, info.did, planer, alt)
        await archiv.async_laden()
        daten.roboter[info.did] = Roboter(info, planer, waechter, archiv)
        archiv.bei_lauf = _spur_sichern(hass, entry, info.did)
        entry.async_on_unload(planer.async_entladen)
        entry.async_on_unload(waechter.async_stop)
        entry.async_on_unload(archiv.async_stop)
        waechter.async_start()
    _roboter_beobachten(hass, entry)
    async_alte_eintraege_melden(hass)
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    return True


def _spur_sichern(hass: HomeAssistant, entry: MovaConfigEntry, did: str) -> Callable[[float], None]:
    """Holt nach einer Reinigung ihre genaue Spur, ohne das Archiv aufzuhalten."""

    @callback
    def holen(start: float) -> None:
        entry.async_create_background_task(
            hass, async_spur_sichern(hass, entry.runtime_data, did, start), f"{DOMAIN} Spur"
        )

    return holen


def _roboter_beobachten(hass: HomeAssistant, entry: MovaConfigEntry) -> None:
    """Lädt den Eintrag neu, wenn ein Roboter dazukommt, wegfällt oder umbenannt wird."""
    stand = roboter_finden(hass)
    geplant: list[CALLBACK_TYPE] = []

    @callback
    def pruefen(_: datetime) -> None:
        geplant.clear()
        if roboter_finden(hass) != stand:
            hass.config_entries.async_schedule_reload(entry.entry_id)

    @callback
    def geaendert(_: Event[Any]) -> None:
        if not geplant:
            geplant.append(async_call_later(hass, NEU_LADEN_NACH, pruefen))

    @callback
    def abbrechen() -> None:
        for weg in geplant:
            weg()

    entry.async_on_unload(hass.bus.async_listen(dr.EVENT_DEVICE_REGISTRY_UPDATED, geaendert))
    entry.async_on_unload(hass.bus.async_listen(er.EVENT_ENTITY_REGISTRY_UPDATED, geaendert))
    entry.async_on_unload(abbrechen)


async def async_unload_entry(hass: HomeAssistant, entry: MovaConfigEntry) -> bool:
    for roboter in entry.runtime_data.roboter.values():
        await roboter.archiv.async_sichern()
    return await hass.config_entries.async_unload_platforms(entry, PLATFORMS)


async def async_remove_entry(hass: HomeAssistant, entry: MovaConfigEntry) -> None:
    """Favoriten, Pläne und Archiv aller Roboter löschen."""
    for info in roboter_finden(hass):
        planer = Planer(hass, info.did, info.vacuum)
        await planer.async_entfernen()
        await Archiv(hass, info.did, planer).async_entfernen()
