"""Gemeinsame Basis der Entitäten."""

from __future__ import annotations

from typing import TYPE_CHECKING

from homeassistant.helpers.device_registry import DeviceInfo
from homeassistant.helpers.entity import Entity
from homeassistant.helpers.update_coordinator import CoordinatorEntity

from .const import DOMAIN
from .coordinator import MovaVacuumCardCoordinator

if TYPE_CHECKING:
    from .coordinator import MovaVacuumCardConfigEntry


def _geraet(entry: MovaVacuumCardConfigEntry) -> tuple[str, DeviceInfo]:
    uid = entry.unique_id or entry.entry_id
    return uid, DeviceInfo(
        identifiers={(DOMAIN, uid)},
        translation_key="verbindung",
        translation_placeholders={"name": entry.title},
        manufacturer="MOVA Local",
    )


class MovaVacuumCardBasis(Entity):
    """Eine Entität am Gerät „Add-on-Verbindung <Sauger>“, unabhängig von der Add-on-API."""

    _attr_has_entity_name = True

    def __init__(self, entry: MovaVacuumCardConfigEntry, key: str) -> None:
        uid, self._attr_device_info = _geraet(entry)
        self._attr_translation_key = key
        self._attr_unique_id = f"{uid}_{key}"


class MovaVacuumCardEntity(CoordinatorEntity[MovaVacuumCardCoordinator]):
    """Eine Entität am Gerät „Add-on-Verbindung <Sauger>“, verfügbar solange die API antwortet."""

    _attr_has_entity_name = True

    def __init__(self, coordinator: MovaVacuumCardCoordinator, key: str) -> None:
        super().__init__(coordinator)
        uid, self._attr_device_info = _geraet(coordinator.config_entry)
        self._attr_translation_key = key
        self._attr_unique_id = f"{uid}_{key}"
