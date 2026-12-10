"""Einrichtung, Entitäten, Ausfall, Karte und Diagnose in einem echten Home Assistant."""

from __future__ import annotations

from datetime import timedelta
from unittest.mock import patch

from freezegun.api import FrozenDateTimeFactory
from homeassistant.config_entries import ConfigEntryState
from homeassistant.const import STATE_OFF, STATE_ON, STATE_UNAVAILABLE
from homeassistant.core import HomeAssistant
from pytest_homeassistant_custom_component.common import MockConfigEntry, async_fire_time_changed
from pytest_homeassistant_custom_component.components.diagnostics import (
    get_diagnostics_for_config_entry,
)
from pytest_homeassistant_custom_component.test_util.aiohttp import AiohttpClientMocker

from custom_components.mova_vacuum_card.const import CARD_URL, CONF_URL, CONF_VACUUM, DOMAIN
from custom_components.mova_vacuum_card.geraet import AddonApi, AddonFehler

from .conftest import URL, VACUUM

ONLINE = "binary_sensor.add_on_verbindung_mova_e40_ultra_roboter_verbunden"


async def test_entitaeten(hass: HomeAssistant, loaded: MockConfigEntry) -> None:
    assert loaded.state is ConfigEntryState.LOADED
    assert hass.states.get(ONLINE).state == STATE_ON


async def test_echte_api(
    hass: HomeAssistant, sauger: str, aioclient_mock: AiohttpClientMocker
) -> None:
    """Die API meldet den ersten Roboter des Add-ons; maßgeblich ist der Sauger selbst."""
    await hass.config.async_update(language="de")
    aioclient_mock.get(
        f"{URL}/api/state",
        json={"online": False, "firmware": "4.3.9", "setup_mode": False, "properties": {}},
    )
    entry = MockConfigEntry(
        domain=DOMAIN, title="MOVA E40 Ultra", data={CONF_VACUUM: VACUUM, CONF_URL: URL}
    )
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    assert hass.states.get(ONLINE).state == STATE_ON


async def test_folgt_dem_sauger(hass: HomeAssistant, loaded: MockConfigEntry) -> None:
    """Ist der Sauger in MQTT nicht verfügbar, ist der Roboter nicht verbunden."""
    hass.states.async_set(VACUUM, STATE_UNAVAILABLE)
    await hass.async_block_till_done()
    assert hass.states.get(ONLINE).state == STATE_OFF
    hass.states.async_set(VACUUM, "cleaning")
    await hass.async_block_till_done()
    assert hass.states.get(ONLINE).state == STATE_ON


async def test_ausfall_und_rueckkehr(
    hass: HomeAssistant, loaded: MockConfigEntry, freezer: FrozenDateTimeFactory
) -> None:
    with patch.object(AddonApi, "async_status", side_effect=AddonFehler("weg")):
        freezer.tick(timedelta(seconds=61))
        async_fire_time_changed(hass)
        await hass.async_block_till_done()
        assert hass.states.get(ONLINE).state == STATE_UNAVAILABLE
    freezer.tick(timedelta(seconds=61))
    async_fire_time_changed(hass)
    await hass.async_block_till_done()
    assert hass.states.get(ONLINE).state == STATE_ON


async def test_nicht_erreichbar_beim_start(
    hass: HomeAssistant, sauger: str, aioclient_mock: AiohttpClientMocker
) -> None:
    aioclient_mock.get(f"{URL}/api/state", status=403)
    entry = MockConfigEntry(domain=DOMAIN, data={CONF_VACUUM: VACUUM, CONF_URL: URL})
    entry.add_to_hass(hass)
    await hass.config_entries.async_setup(entry.entry_id)
    assert entry.state is ConfigEntryState.SETUP_RETRY


async def test_karte_wird_ausgeliefert(
    hass: HomeAssistant, loaded: MockConfigEntry, hass_client
) -> None:
    client = await hass_client()
    resp = await client.get(CARD_URL)
    assert resp.status == 200
    assert "mova-vacuum-card" in await resp.text()


async def test_entladen(hass: HomeAssistant, loaded: MockConfigEntry) -> None:
    assert await hass.config_entries.async_unload(loaded.entry_id)
    assert loaded.state is ConfigEntryState.NOT_LOADED


async def test_diagnose(hass: HomeAssistant, loaded: MockConfigEntry, hass_client) -> None:
    result = await get_diagnostics_for_config_entry(hass, hass_client, loaded)
    assert result["entry"]["vacuum"] == VACUUM
    assert result["data"]["firmware"] == "4.3.9"
