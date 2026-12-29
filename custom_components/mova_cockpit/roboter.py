"""Roboter des Add-ons finden und ihre Laufzeitdaten.

Das Add-on legt je Roboter ein MQTT-Gerät mit der Kennung `mova_local_<did>` an. Jedes solche Gerät
mit einer Sauger-Entität ist ein Roboter. Gesucht wird in den Registern, nicht in den Zuständen:
So sind die Roboter auch bekannt, wenn MQTT beim Start von Home Assistant noch nicht läuft.
"""

from __future__ import annotations

from dataclasses import dataclass, field
from typing import TYPE_CHECKING

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers import device_registry as dr, entity_registry as er

from .const import ALT_DOMAIN, GERAET_PREFIX

if TYPE_CHECKING:
    from .archiv import Archiv
    from .geraet import AddonApi
    from .planer import Planer
    from .waechter import Waechter


@dataclass(frozen=True)
class RoboterInfo:
    """Ein Roboter des Add-ons."""

    did: str
    """Kennung des Roboters; bleibt gleich, auch wenn der Sauger umbenannt wird."""
    device_id: str
    vacuum: str
    name: str


@dataclass
class Roboter:
    """Laufzeitdaten eines Roboters."""

    info: RoboterInfo
    planer: Planer
    waechter: Waechter
    archiv: Archiv


@dataclass
class MovaDaten:
    """Laufzeitdaten des Eintrags."""

    api: AddonApi
    roboter: dict[str, Roboter] = field(default_factory=dict)
    """Nach `did`."""
    api_did: str | None = None
    """Roboter, für den die API des ursprünglichen Add-ons spricht (erkannt in `raeume.py`)."""
    zuordnung: dict[str, str] | None = None
    """`did` → Präfix für `?robot=`; None beim ursprünglichen Add-on (siehe `zuordnung.py`)."""
    zuordnung_bis: float = 0.0
    """Bis dahin (`monotonic`) gilt `zuordnung`, dann wird neu gefragt."""

    def nach_sauger(self, vacuum: str) -> Roboter | None:
        return next((r for r in self.roboter.values() if r.info.vacuum == vacuum), None)


type MovaConfigEntry = ConfigEntry[MovaDaten]


def did_von(device: dr.DeviceEntry) -> str | None:
    for domain, kennung in device.identifiers:
        if domain == "mqtt" and kennung.startswith(GERAET_PREFIX):
            return kennung.removeprefix(GERAET_PREFIX)
    return None


def roboter_finden(hass: HomeAssistant) -> list[RoboterInfo]:
    """Alle Roboter des Add-ons, nach Namen sortiert."""
    geraete = dr.async_get(hass)
    entitaeten = er.async_get(hass)
    gefunden: list[RoboterInfo] = []
    devices = (
        device
        for mqtt in hass.config_entries.async_entries("mqtt", include_ignore=False)
        for device in dr.async_entries_for_config_entry(geraete, mqtt.entry_id)
    )
    for device in devices:
        if (did := did_von(device)) is None:
            continue
        vacuum = next(
            (
                e.entity_id
                for e in er.async_entries_for_device(entitaeten, device.id)
                if e.domain == "vacuum"
            ),
            None,
        )
        if vacuum is None:
            continue
        name = device.name_by_user or device.name or vacuum
        gefunden.append(RoboterInfo(did, device.id, vacuum, name))
    return sorted(gefunden, key=lambda r: r.name.casefold())


def alter_eintrag(hass: HomeAssistant, info: RoboterInfo) -> str | None:
    """Eintrag der Vorgänger-Integration für diesen Roboter (über den Sauger), sonst None."""
    unique_id = None
    if eintrag := er.async_get(hass).async_get(info.vacuum):
        unique_id = eintrag.unique_id
    for entry in hass.config_entries.async_entries(ALT_DOMAIN):
        if entry.data.get("vacuum") == info.vacuum or (unique_id and entry.unique_id == unique_id):
            return entry.entry_id
    return None
