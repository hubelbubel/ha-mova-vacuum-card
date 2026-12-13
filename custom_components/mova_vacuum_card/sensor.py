"""Favoriten und nächster geplanter Lauf als Sensoren; die Karte liest die Attribute.

Beide hängen nicht an der Add-on-API: Favoriten und Pläne liegen in Home Assistant.
"""

from __future__ import annotations

from datetime import datetime
from typing import Any

from homeassistant.components.sensor import SensorDeviceClass, SensorEntity
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback
from homeassistant.util import dt as dt_util

from .coordinator import MovaVacuumCardConfigEntry
from .entity import MovaVacuumCardBasis
from .planer import Planer

PARALLEL_UPDATES = 0


async def async_setup_entry(
    hass: HomeAssistant,
    entry: MovaVacuumCardConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    planer = entry.runtime_data.planer
    async_add_entities([Favoriten(entry, planer), NaechsterLauf(entry, planer)])


class _PlanerSensor(MovaVacuumCardBasis, SensorEntity):
    _attr_should_poll = False
    # Listen ändern sich selten und gehören nicht in den Verlauf.
    _unrecorded_attributes = frozenset({"favoriten", "plaene", "sauger"})

    def __init__(self, entry: MovaVacuumCardConfigEntry, planer: Planer, key: str) -> None:
        super().__init__(entry, key)
        self._planer = planer

    async def async_added_to_hass(self) -> None:
        await super().async_added_to_hass()
        self.async_on_remove(self._planer.async_hoeren(self._neu))

    @callback
    def _neu(self) -> None:
        self.async_write_ha_state()


class Favoriten(_PlanerSensor):
    def __init__(self, entry: MovaVacuumCardConfigEntry, planer: Planer) -> None:
        super().__init__(entry, planer, "favoriten")

    @property
    def native_value(self) -> int:
        return len(self._planer.favoriten)

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        return {"sauger": self._planer.vacuum, "favoriten": self._planer.favoriten}


class NaechsterLauf(_PlanerSensor):
    _attr_device_class = SensorDeviceClass.TIMESTAMP

    def __init__(self, entry: MovaVacuumCardConfigEntry, planer: Planer) -> None:
        super().__init__(entry, planer, "naechster_lauf")

    @property
    def native_value(self) -> datetime | None:
        if not self._planer.plaene:
            return None
        return dt_util.parse_datetime(self._planer.plaene[0]["zeit"])

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        return {"sauger": self._planer.vacuum, "plaene": self._planer.plaene}
