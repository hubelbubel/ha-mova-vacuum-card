"""Favoriten und nächster geplanter Lauf als Sensoren am Robotergerät des Add-ons.

Karte und Seitenleiste lesen die Attribute. Beide hängen nicht an der Add-on-API: Favoriten und
Pläne liegen in Home Assistant.
"""

from __future__ import annotations

from datetime import datetime
from typing import Any

from homeassistant.components.sensor import SensorDeviceClass, SensorEntity
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback
from homeassistant.util import dt as dt_util

from .roboter import MovaConfigEntry, Roboter

PARALLEL_UPDATES = 0


async def async_setup_entry(
    hass: HomeAssistant,
    entry: MovaConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    geraete = dr.async_get(hass)
    entitaeten: list[SensorEntity] = []
    for roboter in entry.runtime_data.roboter.values():
        device = geraete.async_get(roboter.info.device_id)
        entitaeten += [Favoriten(roboter, device), NaechsterLauf(roboter, device)]
    async_add_entities(entitaeten)


class _PlanerSensor(SensorEntity):
    """Sensor am Gerät des Roboters (das Gerät gehört dem Add-on, nicht dieser Integration).

    Die Attribute bekommen Kopien der Listen: Home Assistant vergleicht alten und neuen Zustand und
    schickt dem Browser nur Unterschiede. In derselben, später geänderten Liste fände es keine.
    """

    _attr_has_entity_name = True
    _attr_should_poll = False
    # Listen ändern sich selten und gehören nicht in den Verlauf.
    _unrecorded_attributes = frozenset({"favoriten", "plaene", "sauger"})

    def __init__(self, roboter: Roboter, device: dr.AnyDeviceEntry | None, key: str) -> None:
        self._planer = roboter.planer
        self.device_entry = device
        self._attr_translation_key = key
        self._attr_unique_id = f"{roboter.info.did}_{key}"

    async def async_added_to_hass(self) -> None:
        await super().async_added_to_hass()
        self.async_on_remove(self._planer.async_hoeren(self._neu))

    @callback
    def _neu(self) -> None:
        self.async_write_ha_state()


class Favoriten(_PlanerSensor):
    def __init__(self, roboter: Roboter, device: dr.AnyDeviceEntry | None) -> None:
        super().__init__(roboter, device, "favoriten")

    @property
    def native_value(self) -> int:
        return len(self._planer.favoriten)

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        return {"sauger": self._planer.vacuum, "favoriten": list(self._planer.favoriten)}


class NaechsterLauf(_PlanerSensor):
    _attr_device_class = SensorDeviceClass.TIMESTAMP

    def __init__(self, roboter: Roboter, device: dr.AnyDeviceEntry | None) -> None:
        super().__init__(roboter, device, "naechster_lauf")

    @property
    def native_value(self) -> datetime | None:
        if not self._planer.plaene:
            return None
        return dt_util.parse_datetime(self._planer.plaene[0]["zeit"])

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        return {"sauger": self._planer.vacuum, "plaene": list(self._planer.plaene)}
