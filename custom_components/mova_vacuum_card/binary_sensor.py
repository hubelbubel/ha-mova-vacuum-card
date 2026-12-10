"""Ist der Roboter mit dem Add-on verbunden?"""

from __future__ import annotations

from homeassistant.components.binary_sensor import BinarySensorDeviceClass, BinarySensorEntity
from homeassistant.const import EntityCategory
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from .coordinator import MovaVacuumCardConfigEntry, MovaVacuumCardCoordinator
from .entity import MovaVacuumCardEntity

PARALLEL_UPDATES = 0


async def async_setup_entry(
    hass: HomeAssistant,
    entry: MovaVacuumCardConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    async_add_entities([RoboterOnline(entry.runtime_data)])


class RoboterOnline(MovaVacuumCardEntity, BinarySensorEntity):
    _attr_device_class = BinarySensorDeviceClass.CONNECTIVITY
    _attr_entity_category = EntityCategory.DIAGNOSTIC

    def __init__(self, coordinator: MovaVacuumCardCoordinator) -> None:
        super().__init__(coordinator, "roboter_online")

    @property
    def is_on(self) -> bool:
        return self.coordinator.data.roboter_online
