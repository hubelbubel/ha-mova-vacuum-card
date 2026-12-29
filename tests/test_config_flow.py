"""Einrichtung, Ändern der Adresse."""

from __future__ import annotations

from typing import Any

from homeassistant.config_entries import SOURCE_USER
from homeassistant.core import HomeAssistant
from homeassistant.data_entry_flow import FlowResultType
from homeassistant.helpers import issue_registry as ir
import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry
from pytest_homeassistant_custom_component.test_util.aiohttp import AiohttpClientMocker

from custom_components.mova_cockpit import async_migrate_entry
from custom_components.mova_cockpit.const import CONF_EREIGNISSE, CONF_URL, CONF_ZIELE, DOMAIN

from .conftest import DID, URL, roboter_anlegen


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
    assert result["title"] == "MOVA Hub"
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


async def test_uebernahme_aus_mova(
    hass: HomeAssistant, sauger: str, hass_storage: dict[str, Any]
) -> None:
    """Die Einrichtung übernimmt Speicher und Benachrichtigungen aus „MOVA“ und entfernt es."""
    await hass.config.async_update(language="de")
    optionen = {CONF_ZIELE: ["notify.handy"], CONF_EREIGNISSE: ["fertig"]}
    MockConfigEntry(domain="mova", data={CONF_URL: URL}, options=optionen).add_to_hass(hass)
    favorit = {"id": "ab12cd34", "name": "Küche", "ziel": "raeume", "raeume": [1]}
    hass_storage[f"mova.{DID}"] = {
        "version": 1,
        "key": f"mova.{DID}",
        "data": {"favoriten": [favorit], "plaene": []},
    }
    hass_storage[f"mova.{DID}.archiv"] = {
        "version": 1,
        "key": f"mova.{DID}.archiv",
        "data": {"laeufe": [{"start": 100.0, "flaeche": 30}], "wechsel": {}, "raumnamen": {}},
    }
    result = await hass.config_entries.flow.async_init(DOMAIN, context={"source": SOURCE_USER})
    assert next(iter(result["data_schema"].schema)).default() == URL
    result = await hass.config_entries.flow.async_configure(result["flow_id"], {CONF_URL: "demo"})
    assert result["type"] is FlowResultType.FORM
    assert result["step_id"] == "uebernehmen"
    assert result["description_placeholders"]["roboter"] == "MOVA E40 Ultra"
    result = await hass.config_entries.flow.async_configure(result["flow_id"], {})
    await hass.async_block_till_done()
    assert result["type"] is FlowResultType.CREATE_ENTRY
    assert result["data"] == {CONF_URL: "demo"}
    assert result["options"] == optionen
    assert not hass.config_entries.async_entries("mova")
    assert hass_storage[f"{DOMAIN}.{DID}"]["data"]["favoriten"] == [favorit]
    assert hass_storage[f"{DOMAIN}.{DID}.archiv"]["data"]["laeufe"] == [
        {"start": 100.0, "flaeche": 30}
    ]
    state = hass.states.get("sensor.mova_e40_ultra_favoriten")
    assert state.attributes["favoriten"][0]["name"] == "Küche"
    assert ir.async_get(hass).async_get_issue(DOMAIN, "neustart") is not None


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


@pytest.mark.parametrize(("vorher", "nachher"), [("MOVA Local", "MOVA Hub"), ("Sauger", "Sauger")])
async def test_eintrag_heisst_nach_dem_update_mova_hub(
    hass: HomeAssistant, vorher: str, nachher: str
) -> None:
    """Nur der unveränderte Name wechselt; einen eigenen Namen des Nutzers lässt der Umstieg stehen."""
    entry = MockConfigEntry(domain=DOMAIN, title=vorher, data={CONF_URL: "demo"}, minor_version=2)
    entry.add_to_hass(hass)
    assert await async_migrate_entry(hass, entry)
    assert (entry.title, entry.minor_version) == (nachher, 3)
