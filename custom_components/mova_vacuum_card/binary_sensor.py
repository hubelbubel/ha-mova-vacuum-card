"""Ist der Roboter mit dem Add-on verbunden?

Maßgeblich ist die Verfügbarkeit des Saugers über MQTT: Das Add-on meldet sie je Roboter. Die API
(`/api/state`) spricht bei mehreren Robotern in einem Add-on (`extra_robots`) nur für den ersten,
sie zeigt hier nur, ob das Add-on erreichbar ist (sonst ist der Sensor nicht verfügbar).
"""

from __future__ import annotations

from homeassistant.components.binary_sensor import BinarySensorDeviceClass, BinarySensorEntity
from homeassistant.const import STATE_UNAVAILABLE, EntityCategory
from homeassistant.core import Event, EventStateChangedData, HomeAssistant, callback
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback
from homeassistant.helpers.event import async_track_state_change_event

from .const import CONF_VACUUM
from .coordinator import MovaVacuumCardConfigEntry, MovaVacuumCardCoordinator
from .entity import MovaVacuumCardEntity

PARALLEL_UPDATES = 0


async def async_setup_entry(
    hass: HomeAssistant,
    entry: MovaVacuumCardConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    async_add_entities([RoboterOnline(entry.runtime_data.coordinator)])


class RoboterOnline(MovaVacuumCardEntity, BinarySensorEntity):
    _attr_device_class = BinarySensorDeviceClass.CONNECTIVITY
    _attr_entity_category = EntityCategory.DIAGNOSTIC

    def __init__(self, coordinator: MovaVacuumCardCoordinator) -> None:
        super().__init__(coordinator, "roboter_online")
        self._vacuum: str = coordinator.config_entry.data[CONF_VACUUM]

    async def async_added_to_hass(self) -> None:
        await super().async_added_to_hass()
        self.async_on_remove(
            async_track_state_change_event(self.hass, [self._vacuum], self._vacuum_changed)
        )

    @callback
    def _vacuum_changed(self, event: Event[EventStateChangedData]) -> None:
        self.async_write_ha_state()

    @property
    def is_on(self) -> bool:
        state = self.hass.states.get(self._vacuum)
        return state is not None and state.state != STATE_UNAVAILABLE
