"""Gemeinsame Fixtures: echtes Home Assistant, Add-on im Demo-Modus."""

from __future__ import annotations

from typing import Any

from homeassistant.core import HomeAssistant
import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.mova_vacuum_card.const import CONF_URL, CONF_VACUUM, DOMAIN

VACUUM = "vacuum.mova_e40_ultra"
URL = "http://addon.local:8099"


@pytest.fixture(autouse=True)
def auto_enable_custom_integrations(enable_custom_integrations: Any) -> None:
    """Die Integration aus custom_components laden."""


@pytest.fixture
def sauger(hass: HomeAssistant) -> str:
    """Ein Sauger, wie ihn das Add-on über MQTT anlegt."""
    hass.states.async_set(VACUUM, "docked", {"friendly_name": "MOVA E40 Ultra"})
    return VACUUM


@pytest.fixture
def entry() -> MockConfigEntry:
    return MockConfigEntry(
        domain=DOMAIN,
        title="MOVA E40 Ultra",
        data={CONF_VACUUM: VACUUM, CONF_URL: "demo"},
        unique_id=VACUUM,
    )


@pytest.fixture
async def loaded(hass: HomeAssistant, entry: MockConfigEntry, sauger: str) -> MockConfigEntry:
    await hass.config.async_update(language="de")
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    return entry
