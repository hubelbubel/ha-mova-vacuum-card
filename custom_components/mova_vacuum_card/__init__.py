"""MOVA Vacuum Card: Dashboard-Karte für Roboter am Add-on MOVA Local.

Die Integration stellt die Karte bereit (lädt sie automatisch im Frontend), verbindet je Roboter
einen Sauger des Add-ons mit der HTTP-API seiner Add-on-Instanz und führt Favoriten, geplante
Läufe und Benachrichtigungen.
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

from .const import CARD_FILE, CARD_URL, CONF_URL, CONF_VACUUM, DOMAIN, VERSION
from .coordinator import MovaDaten, MovaVacuumCardConfigEntry, MovaVacuumCardCoordinator
from .dienste import async_dienste_anmelden
from .geraet import DEMO, AddonApi
from .planer import Planer
from .waechter import Waechter

PLATFORMS: list[Platform] = [Platform.BINARY_SENSOR, Platform.SENSOR]
CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """Karte einmal für alle Einträge bereitstellen und im Frontend laden, Dienste anmelden."""
    await hass.http.async_register_static_paths(
        [StaticPathConfig(CARD_URL, str(Path(__file__).parent / CARD_FILE), cache_headers=False)]
    )
    add_extra_js_url(hass, f"{CARD_URL}?v={VERSION}")
    async_dienste_anmelden(hass)
    return True


async def async_setup_entry(hass: HomeAssistant, entry: MovaVacuumCardConfigEntry) -> bool:
    url = entry.data[CONF_URL]
    api = AddonApi(url, None if url == DEMO else async_get_clientsession(hass))
    coordinator = MovaVacuumCardCoordinator(hass, entry, api)
    await coordinator.async_config_entry_first_refresh()
    planer = Planer(hass, entry.entry_id, entry.data[CONF_VACUUM])
    waechter = Waechter(hass, entry.title, planer, dict(entry.options))
    await planer.async_laden(waechter.async_plan)
    entry.runtime_data = MovaDaten(coordinator, planer, waechter)
    entry.async_on_unload(planer.async_entladen)
    entry.async_on_unload(waechter.async_stop)
    waechter.async_start()
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    return True


async def async_unload_entry(hass: HomeAssistant, entry: MovaVacuumCardConfigEntry) -> bool:
    return await hass.config_entries.async_unload_platforms(entry, PLATFORMS)


async def async_remove_entry(hass: HomeAssistant, entry: MovaVacuumCardConfigEntry) -> None:
    """Favoriten und Pläne des Eintrags löschen."""
    await Planer(hass, entry.entry_id, entry.data[CONF_VACUUM]).async_entfernen()
