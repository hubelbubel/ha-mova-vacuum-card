"""Einrichtung, Ändern der Adresse."""

from __future__ import annotations

from homeassistant.config_entries import SOURCE_USER
from homeassistant.core import HomeAssistant
from homeassistant.data_entry_flow import FlowResultType
from pytest_homeassistant_custom_component.common import MockConfigEntry
from pytest_homeassistant_custom_component.test_util.aiohttp import AiohttpClientMocker

from custom_components.mova.const import CONF_URL, DOMAIN

from .conftest import URL, roboter_anlegen


async def test_einrichten_mit_fehler_und_erneutem_versuch(
    hass: HomeAssistant, sauger: str, aioclient_mock: AiohttpClientMocker
) -> None:
    roboter_anlegen(hass, "2002", "MOVA E30 Ultra", "mova_e30_ultra")
    aioclient_mock.get(f"{URL}/api/state", status=403)
    result = await hass.config_entries.flow.async_init(DOMAIN, context={"source": SOURCE_USER})
    assert result["type"] is FlowResultType.FORM
    assert result["description_placeholders"]["roboter"] == "MOVA E30 Ultra, MOVA E40 Ultra"
    result = await hass.config_entries.flow.async_configure(result["flow_id"], {CONF_URL: URL})
    assert result["errors"] == {CONF_URL: "cannot_connect"}
    result = await hass.config_entries.flow.async_configure(result["flow_id"], {CONF_URL: " demo "})
    assert result["type"] is FlowResultType.CREATE_ENTRY
    assert result["title"] == "MOVA Local"
    assert result["data"] == {CONF_URL: "demo"}


async def test_ohne_roboter(hass: HomeAssistant) -> None:
    result = await hass.config_entries.flow.async_init(DOMAIN, context={"source": SOURCE_USER})
    result = await hass.config_entries.flow.async_configure(result["flow_id"], {CONF_URL: "demo"})
    assert result["errors"] == {"base": "no_robots"}


async def test_adresse_aus_alter_integration(hass: HomeAssistant, sauger: str) -> None:
    MockConfigEntry(domain="mova_vacuum_card", data={"vacuum": sauger, CONF_URL: URL}).add_to_hass(
        hass
    )
    result = await hass.config_entries.flow.async_init(DOMAIN, context={"source": SOURCE_USER})
    schema = result["data_schema"].schema
    assert next(iter(schema)).default() == URL


async def test_nur_ein_eintrag(hass: HomeAssistant, loaded: MockConfigEntry) -> None:
    result = await hass.config_entries.flow.async_init(DOMAIN, context={"source": SOURCE_USER})
    assert result["type"] is FlowResultType.ABORT
    assert result["reason"] == "single_instance_allowed"


async def test_adresse_aendern(
    hass: HomeAssistant, loaded: MockConfigEntry, aioclient_mock: AiohttpClientMocker
) -> None:
    aioclient_mock.get(f"{URL}/api/state", json={"online": True, "firmware": "4.3.9"})
    result = await loaded.start_reconfigure_flow(hass)
    result = await hass.config_entries.flow.async_configure(result["flow_id"], {CONF_URL: URL})
    assert result["type"] is FlowResultType.ABORT
    assert result["reason"] == "reconfigure_successful"
    assert loaded.data[CONF_URL] == URL
