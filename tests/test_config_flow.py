"""Einrichtung und Ändern der Verbindung."""

from __future__ import annotations

from homeassistant.config_entries import SOURCE_USER
from homeassistant.core import HomeAssistant
from homeassistant.data_entry_flow import FlowResultType
from pytest_homeassistant_custom_component.common import MockConfigEntry
from pytest_homeassistant_custom_component.test_util.aiohttp import AiohttpClientMocker

from custom_components.mova_vacuum_card.const import CONF_URL, CONF_VACUUM, DOMAIN

from .conftest import URL, VACUUM


async def test_einrichten_mit_fehler_und_erneutem_versuch(
    hass: HomeAssistant, sauger: str, aioclient_mock: AiohttpClientMocker
) -> None:
    aioclient_mock.get(f"{URL}/api/state", status=403)
    result = await hass.config_entries.flow.async_init(DOMAIN, context={"source": SOURCE_USER})
    assert result["type"] is FlowResultType.FORM
    result = await hass.config_entries.flow.async_configure(
        result["flow_id"], {CONF_VACUUM: VACUUM, CONF_URL: URL}
    )
    assert result["errors"] == {CONF_URL: "cannot_connect"}
    result = await hass.config_entries.flow.async_configure(
        result["flow_id"], {CONF_VACUUM: VACUUM, CONF_URL: "demo"}
    )
    assert result["type"] is FlowResultType.CREATE_ENTRY
    assert result["title"] == "MOVA E40 Ultra"
    assert result["result"].unique_id == VACUUM


async def test_sauger_fehlt(hass: HomeAssistant) -> None:
    result = await hass.config_entries.flow.async_init(DOMAIN, context={"source": SOURCE_USER})
    result = await hass.config_entries.flow.async_configure(
        result["flow_id"], {CONF_VACUUM: "vacuum.gibt_es_nicht", CONF_URL: "demo"}
    )
    assert result["errors"] == {CONF_VACUUM: "vacuum_missing"}


async def test_zwei_roboter(hass: HomeAssistant, loaded: MockConfigEntry) -> None:
    hass.states.async_set("vacuum.mova_e30_ultra", "docked", {"friendly_name": "MOVA E30 Ultra"})
    result = await hass.config_entries.flow.async_init(DOMAIN, context={"source": SOURCE_USER})
    result = await hass.config_entries.flow.async_configure(
        result["flow_id"], {CONF_VACUUM: "vacuum.mova_e30_ultra", CONF_URL: "demo"}
    )
    assert result["type"] is FlowResultType.CREATE_ENTRY
    assert len(hass.config_entries.async_entries(DOMAIN)) == 2


async def test_schon_eingerichtet(hass: HomeAssistant, entry: MockConfigEntry, sauger: str) -> None:
    entry.add_to_hass(hass)
    result = await hass.config_entries.flow.async_init(DOMAIN, context={"source": SOURCE_USER})
    result = await hass.config_entries.flow.async_configure(
        result["flow_id"], {CONF_VACUUM: VACUUM, CONF_URL: "demo"}
    )
    assert result["type"] is FlowResultType.ABORT
    assert result["reason"] == "already_configured"


async def test_verbindung_aendern(
    hass: HomeAssistant, loaded: MockConfigEntry, aioclient_mock: AiohttpClientMocker
) -> None:
    aioclient_mock.get(f"{URL}/api/state", json={"online": True, "firmware": "4.3.9"})
    result = await loaded.start_reconfigure_flow(hass)
    result = await hass.config_entries.flow.async_configure(
        result["flow_id"], {CONF_VACUUM: VACUUM, CONF_URL: URL}
    )
    assert result["type"] is FlowResultType.ABORT
    assert result["reason"] == "reconfigure_successful"
    assert loaded.data[CONF_URL] == URL
