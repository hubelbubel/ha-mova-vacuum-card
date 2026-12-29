"""Gemeinsame Fixtures: echtes Home Assistant, Roboter wie vom Add-on, Add-on-API im Demo-Modus."""

from __future__ import annotations

from typing import Any

from homeassistant.core import HomeAssistant
from homeassistant.helpers import device_registry as dr, entity_registry as er
import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry
from pytest_homeassistant_custom_component.test_util.aiohttp import AiohttpClientMocker

from custom_components.mova_cockpit.const import CONF_URL, DOMAIN

VACUUM = "vacuum.mova_e40_ultra"
DID = "1001"
URL = "http://addon.local:8099"


@pytest.fixture(autouse=True)
def auto_enable_custom_integrations(enable_custom_integrations: Any) -> None:
    """Die Integration aus custom_components laden."""


def roboter_anlegen(hass: HomeAssistant, did: str, name: str, object_id: str) -> str:
    """Gerät `mova_local_<did>` mit Sauger, wie es das Add-on über MQTT anlegt."""
    mqtt = hass.config_entries.async_entries("mqtt")
    if mqtt:
        mqtt_entry = mqtt[0]
    else:
        mqtt_entry = MockConfigEntry(domain="mqtt")
        mqtt_entry.add_to_hass(hass)
    device = dr.async_get(hass).async_get_or_create(
        config_entry_id=mqtt_entry.entry_id,
        identifiers={("mqtt", f"mova_local_{did}")},
        name=name,
        manufacturer="MOVA",
    )
    eintrag = er.async_get(hass).async_get_or_create(
        "vacuum",
        "mqtt",
        f"mova_local_{did}_vacuum",
        suggested_object_id=object_id,
        device_id=device.id,
        config_entry=mqtt_entry,
    )
    hass.states.async_set(eintrag.entity_id, "docked", {"friendly_name": name})
    return eintrag.entity_id


@pytest.fixture
def sauger(hass: HomeAssistant) -> str:
    """Der Roboter E40 Ultra, wie ihn das Add-on über MQTT anlegt."""
    vacuum = roboter_anlegen(hass, DID, "MOVA E40 Ultra", "mova_e40_ultra")
    assert vacuum == VACUUM
    return vacuum


def altes_addon(aioclient_mock: AiohttpClientMocker) -> None:
    """Das ursprüngliche Add-on: kennt /api/robots nicht."""
    aioclient_mock.get(f"{URL}/api/robots", status=404, json={"error": "not found"})


@pytest.fixture
def entry() -> MockConfigEntry:
    return MockConfigEntry(domain=DOMAIN, title="MOVA Local", data={CONF_URL: "demo"})


@pytest.fixture
async def loaded(hass: HomeAssistant, entry: MockConfigEntry, sauger: str) -> MockConfigEntry:
    await hass.config.async_update(language="de")
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    return entry
