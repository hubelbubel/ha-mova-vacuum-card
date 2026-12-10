"""Fragt regelmäßig den Zustand des Add-ons ab."""

from __future__ import annotations

import logging

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers.update_coordinator import DataUpdateCoordinator, UpdateFailed

from .const import DOMAIN, SCAN_INTERVAL
from .geraet import AddonApi, AddonFehler, AddonStatus

_LOGGER = logging.getLogger(__name__)

type MovaVacuumCardConfigEntry = ConfigEntry[MovaVacuumCardCoordinator]


class MovaVacuumCardCoordinator(DataUpdateCoordinator[AddonStatus]):
    """Liest /api/state des Add-ons jede Minute."""

    config_entry: MovaVacuumCardConfigEntry

    def __init__(
        self, hass: HomeAssistant, entry: MovaVacuumCardConfigEntry, api: AddonApi
    ) -> None:
        super().__init__(
            hass, _LOGGER, config_entry=entry, name=DOMAIN, update_interval=SCAN_INTERVAL
        )
        self.api = api

    async def _async_update_data(self) -> AddonStatus:
        try:
            return await self.api.async_status()
        except AddonFehler as err:
            raise UpdateFailed(
                translation_domain=DOMAIN,
                translation_key="read_failed",
                translation_placeholders={"error": str(err)},
            ) from err
