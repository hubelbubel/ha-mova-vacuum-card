"""Einrichtung, Roboter erkennen, Entitäten am Robotergerät, Umstieg und Diagnose."""

from __future__ import annotations

from datetime import timedelta
from typing import Any

from freezegun.api import FrozenDateTimeFactory
from homeassistant.components.frontend import DATA_PANELS
from homeassistant.config_entries import ConfigEntryState
from homeassistant.core import HomeAssistant
from homeassistant.helpers import (
    device_registry as dr,
    entity_registry as er,
    issue_registry as ir,
)
from homeassistant.setup import async_setup_component
from pytest_homeassistant_custom_component.common import (
    MockConfigEntry,
    async_fire_time_changed,
    flush_store,
)
from pytest_homeassistant_custom_component.components.diagnostics import (
    get_diagnostics_for_config_entry,
)
from pytest_homeassistant_custom_component.typing import ClientSessionGenerator

from custom_components.mova_cockpit.const import DOMAIN, JS_URL
from custom_components.mova_cockpit.planer import Planer

from .conftest import DID, VACUUM, roboter_anlegen

FAVORITEN = "sensor.mova_e40_ultra_favoriten"
NAECHSTER = "sensor.mova_e40_ultra_nachster_geplanter_lauf"


async def test_entitaeten_am_robotergeraet(hass: HomeAssistant, loaded: MockConfigEntry) -> None:
    assert loaded.state is ConfigEntryState.LOADED
    assert hass.states.get(FAVORITEN).state == "0"
    assert hass.states.get(FAVORITEN).attributes["sauger"] == VACUUM
    registry = er.async_get(hass)
    geraet = registry.async_get(VACUUM).device_id
    assert registry.async_get(FAVORITEN).device_id == geraet
    assert registry.async_get(NAECHSTER).device_id == geraet
    # Das Gerät gehört weiter dem Add-on (MQTT); die Integration legt kein eigenes an.
    assert dr.async_get(hass).async_get(geraet).config_entry_id != loaded.entry_id
    assert not dr.async_entries_for_config_entry(dr.async_get(hass), loaded.entry_id)


async def test_zweiter_roboter_kommt_dazu(
    hass: HomeAssistant, loaded: MockConfigEntry, freezer: FrozenDateTimeFactory
) -> None:
    roboter_anlegen(hass, "2002", "MOVA E30 Ultra", "mova_e30_ultra")
    await hass.async_block_till_done()
    freezer.tick(timedelta(seconds=5))
    async_fire_time_changed(hass)
    await hass.async_block_till_done()
    assert loaded.state is ConfigEntryState.LOADED
    assert set(loaded.runtime_data.roboter) == {DID, "2002"}
    assert hass.states.get("sensor.mova_e30_ultra_favoriten").state == "0"


async def test_ohne_api_beim_start(hass: HomeAssistant, sauger: str) -> None:
    """Favoriten, Pläne und Meldungen brauchen die Add-on-API nicht."""
    entry = MockConfigEntry(domain=DOMAIN, data={"url": "http://addon.invalid:1"})
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    assert entry.state is ConfigEntryState.LOADED


async def test_oberflaeche_wird_ausgeliefert(
    hass: HomeAssistant, loaded: MockConfigEntry, hass_client: ClientSessionGenerator
) -> None:
    client = await hass_client()
    resp = await client.get(JS_URL)
    assert resp.status == 200
    text = await resp.text()
    assert "mova-card" in text
    assert "mova-panel" in text


async def test_entladen(hass: HomeAssistant, loaded: MockConfigEntry) -> None:
    assert await hass.config_entries.async_unload(loaded.entry_id)
    assert loaded.state is ConfigEntryState.NOT_LOADED


async def test_umstieg_von_mova_vacuum_card(
    hass: HomeAssistant, entry: MockConfigEntry, sauger: str, hass_storage: dict[str, Any]
) -> None:
    """Favoriten und Archiv werden übernommen; die Reparatur entfernt die alten Einträge."""
    alt = MockConfigEntry(
        domain="mova_vacuum_card",
        title="MOVA E40 Ultra",
        data={"vacuum": VACUUM, "url": "demo"},
        unique_id="mova_local_1001_vacuum",
    )
    alt.add_to_hass(hass)
    favorit = {
        "id": "ab12cd34",
        "name": "Küche",
        "ziel": "raeume",
        "raeume": [1],
        "wiederholungen": 1,
    }
    hass_storage[f"mova_vacuum_card.{alt.entry_id}"] = {
        "version": 1,
        "key": f"mova_vacuum_card.{alt.entry_id}",
        "data": {"favoriten": [favorit], "plaene": []},
    }
    hass_storage[f"mova_vacuum_card.{alt.entry_id}.archiv"] = {
        "version": 1,
        "key": f"mova_vacuum_card.{alt.entry_id}.archiv",
        "data": {"laeufe": [{"start": 100.0, "flaeche": 30}], "wechsel": {}, "raumnamen": {}},
    }
    await hass.config.async_update(language="de")
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()

    assert hass.states.get(FAVORITEN).attributes["favoriten"][0]["name"] == "Küche"
    roboter = entry.runtime_data.roboter[DID]
    assert roboter.archiv.laeufe == [{"start": 100.0, "flaeche": 30}]
    await flush_store(roboter.planer._store)
    assert hass_storage[f"mova_cockpit.{DID}"]["data"]["favoriten"] == [favorit]

    issue = ir.async_get(hass).async_get_issue(DOMAIN, "alte_integration")
    assert issue is not None
    assert issue.translation_placeholders == {"anzahl": "1"}

    assert await async_setup_component(hass, "repairs", {})
    from custom_components.mova_cockpit.repairs import async_create_fix_flow

    flow = await async_create_fix_flow(hass, "alte_integration", None)
    flow.hass = hass
    flow.handler = DOMAIN
    flow.issue_id = "alte_integration"
    await flow.async_step_confirm({})
    assert not hass.config_entries.async_entries("mova_vacuum_card")
    assert ir.async_get(hass).async_get_issue(DOMAIN, "alte_integration") is None
    # Was übernommen wurde, bleibt.
    assert hass.states.get(FAVORITEN).attributes["favoriten"][0]["name"] == "Küche"


async def test_reparatur_uebernimmt_uebrig_gebliebenes_mova(
    hass: HomeAssistant, loaded: MockConfigEntry, hass_storage: dict[str, Any]
) -> None:
    """Ist „MOVA“ neben MOVA Cockpit noch eingerichtet, holt die Reparatur seine Daten."""
    alt = MockConfigEntry(domain="mova", title="MOVA Local", data={"url": "demo"})
    alt.add_to_hass(hass)
    hass_storage[f"mova.{DID}"] = {
        "version": 1,
        "key": f"mova.{DID}",
        "data": {"favoriten": [{"id": "x1", "name": "Flur", "ziel": "alles"}], "plaene": []},
    }
    await hass.config_entries.async_reload(loaded.entry_id)
    await hass.async_block_till_done()
    issue = ir.async_get(hass).async_get_issue(DOMAIN, "alte_integration")
    assert issue is not None
    assert hass.states.get(FAVORITEN).state == "0"

    from custom_components.mova_cockpit.reparatur import async_alte_eintraege_entfernen

    await async_alte_eintraege_entfernen(hass)
    await hass.async_block_till_done()
    assert not hass.config_entries.async_entries("mova")
    assert loaded.state is ConfigEntryState.LOADED
    assert hass.states.get(FAVORITEN).attributes["favoriten"][0]["name"] == "Flur"
    assert ir.async_get(hass).async_get_issue(DOMAIN, "neustart") is not None


async def test_entfernen_loescht_speicher(
    hass: HomeAssistant, loaded: MockConfigEntry, hass_storage: dict[str, Any]
) -> None:
    planer: Planer = loaded.runtime_data.roboter[DID].planer
    await planer.async_favorit_speichern("Alles", {"ziel": "alles"})
    await flush_store(planer._store)
    assert f"mova_cockpit.{DID}" in hass_storage
    assert await hass.config_entries.async_remove(loaded.entry_id)
    await hass.async_block_till_done()
    assert f"mova_cockpit.{DID}" not in hass_storage


async def test_seitenleiste(hass: HomeAssistant, loaded: MockConfigEntry) -> None:
    panel = hass.data[DATA_PANELS]["mova-cockpit"]
    assert panel.sidebar_title == "MOVA Cockpit"
    assert not panel.require_admin
    assert panel.config["_panel_custom"]["name"] == "mova-panel"
    assert panel.config["_panel_custom"]["module_url"].startswith(JS_URL)


async def test_diagnose(
    hass: HomeAssistant, loaded: MockConfigEntry, hass_client: ClientSessionGenerator
) -> None:
    result = await get_diagnostics_for_config_entry(hass, hass_client, loaded)
    # Die Attrappe der API kennt hier keine Räume; der Fehler steht in der Datei, der Rest ist da
    assert [k for k, v in result.items() if isinstance(v, dict) and "fehler" in v] == ["raeume"]
    assert VACUUM in [e["entity_id"] for e in result["gewaehlte_entitaeten"]]
    assert result["api"]["firmware"] == "4.3.9"
    assert result["roboter"][0]["vacuum"] == VACUUM
    assert result["roboter"][0]["did"] == DID
