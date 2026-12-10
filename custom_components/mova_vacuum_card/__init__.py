"""MOVA Vacuum Card: Dashboard-Karte für Roboter am Add-on MOVA Local.

Die Integration stellt die Karte bereit (lädt sie automatisch im Frontend) und verbindet je
Roboter einen Sauger des Add-ons mit der HTTP-API seiner Add-on-Instanz.
"""

from __future__ import annotations

from pathlib import Path

from homeassistant.components.frontend import add_extra_js_url
from homeassistant.components.http import StaticPathConfig
from homeassistant.const import Platform
from homeassistant.core import HomeAssistant
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.typing import ConfigType

from .const import CARD_FILE, CARD_URL, CONF_URL, DOMAIN, VERSION
from .coordinator import MovaVacuumCardConfigEntry, MovaVacuumCardCoordinator
from .geraet import DEMO, AddonApi

PLATFORMS: list[Platform] = [Platform.BINARY_SENSOR]
CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """Karte einmal für alle Einträge bereitstellen und im Frontend laden."""
    await hass.http.async_register_static_paths(
        [StaticPathConfig(CARD_URL, str(Path(__file__).parent / CARD_FILE), cache_headers=False)]
    )
    add_extra_js_url(hass, f"{CARD_URL}?v={VERSION}")
    return True


async def async_setup_entry(hass: HomeAssistant, entry: MovaVacuumCardConfigEntry) -> bool:
    url = entry.data[CONF_URL]
    api = AddonApi(url, None if url == DEMO else async_get_clientsession(hass))
    coordinator = MovaVacuumCardCoordinator(hass, entry, api)
    await coordinator.async_config_entry_first_refresh()
    entry.runtime_data = coordinator
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    return True


async def async_unload_entry(hass: HomeAssistant, entry: MovaVacuumCardConfigEntry) -> bool:
    return await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
