"""Favoriten, Starten und geplante Läufe über die Aktionen, in einem echten Home Assistant."""

from __future__ import annotations

from datetime import timedelta
from typing import Any
from unittest.mock import patch

from freezegun.api import FrozenDateTimeFactory
from homeassistant.core import Event, EventStateChangedData, HomeAssistant, ServiceCall, callback
from homeassistant.exceptions import HomeAssistantError, ServiceValidationError
from homeassistant.helpers.event import async_track_state_change_event
from homeassistant.util import dt as dt_util
import pytest
from pytest_homeassistant_custom_component.common import (
    MockConfigEntry,
    async_fire_time_changed,
    async_mock_service,
)

from custom_components.mova_cockpit.const import CONF_EREIGNISSE, CONF_ZIELE, DOMAIN

from .conftest import DID, VACUUM

FAVORITEN = "sensor.mova_e40_ultra_favoriten"
NAECHSTER = "sensor.mova_e40_ultra_nachster_geplanter_lauf"
MODUS = "select.mova_e40_ultra_cleaning_mode"
SAUGEN = "select.mova_e40_ultra_suction_level"


@pytest.fixture(autouse=True)
def ohne_pause() -> Any:
    with patch("custom_components.mova_cockpit.planer.PAUSE_NACH_EINSTELLUNG", 0):
        yield


@pytest.fixture
def dienste(hass: HomeAssistant) -> dict[str, list[ServiceCall]]:
    """Entitäten des Add-ons und mitgeschriebene Aufrufe."""
    hass.states.async_set(
        MODUS, "sweeping_and_mopping", {"options": ["sweeping", "mopping", "sweeping_and_mopping"]}
    )
    hass.states.async_set(SAUGEN, "standard", {"options": ["quiet", "standard", "strong"]})
    return {
        "send_command": async_mock_service(hass, "vacuum", "send_command"),
        "start": async_mock_service(hass, "vacuum", "start"),
        "select": async_mock_service(hass, "select", "select_option"),
        "notify": async_mock_service(hass, "notify", "handy"),
    }


async def _rufen(hass: HomeAssistant, dienst: str, **daten: Any) -> Any:
    return await hass.services.async_call(
        DOMAIN,
        dienst,
        {"sauger": VACUUM, **daten},
        blocking=True,
        return_response=dienst in ("favorit_speichern", "planen"),
    )


async def test_favorit_speichern_starten_loeschen(
    hass: HomeAssistant, loaded: MockConfigEntry, dienste: dict[str, list[ServiceCall]]
) -> None:
    antwort = await _rufen(
        hass,
        "favorit_speichern",
        name="Flur 2× saugen",
        ziel="raeume",
        raeume=[4],
        raumnamen=["Flur"],
        wiederholungen=2,
        einstellungen={"cleaning_mode": "sweeping", "suction_level": "standard"},
    )
    state = hass.states.get(FAVORITEN)
    assert state.state == "1"
    favorit = state.attributes["favoriten"][0]
    assert favorit["id"] == antwort["favorit"]
    assert favorit["name"] == "Flur 2× saugen"
    assert state.attributes["sauger"] == VACUUM

    await _rufen(hass, "starten", favorit=favorit["id"])
    # Nur der Modus weicht ab; die Saugstärke stimmt schon.
    assert [c.data for c in dienste["select"]] == [{"entity_id": MODUS, "option": "sweeping"}]
    assert dienste["send_command"][0].data == {
        "entity_id": VACUUM,
        "command": "clean_segment",
        "params": {"segments": [4], "repeats": 2},
    }

    # Gleicher Name ersetzt den Favoriten.
    await _rufen(hass, "favorit_speichern", name="flur 2× SAUGEN", ziel="alles")
    assert hass.states.get(FAVORITEN).state == "1"
    await _rufen(hass, "favorit_loeschen", favorit=favorit["id"])
    assert hass.states.get(FAVORITEN).state == "0"
    with pytest.raises(ServiceValidationError):
        await _rufen(hass, "starten", favorit=favorit["id"])


async def test_start_setzt_die_wassermenge(
    hass: HomeAssistant, loaded: MockConfigEntry, dienste: dict[str, list[ServiceCall]]
) -> None:
    gesetzt = async_mock_service(hass, "number", "set_value")
    entity_id = "number.mova_e40_ultra_wetness_level"
    hass.states.async_set(entity_id, "16.0")
    await _rufen(hass, "starten", ziel="alles", einstellungen={"wetness_level": "16"})
    assert not gesetzt
    await _rufen(hass, "starten", ziel="alles", einstellungen={"wetness_level": "18"})
    assert [c.data for c in gesetzt] == [{"entity_id": entity_id, "value": 18.0}]


async def test_aenderungen_kommen_im_browser_an(
    hass: HomeAssistant, loaded: MockConfigEntry, dienste: dict[str, list[ServiceCall]]
) -> None:
    """Home Assistant schickt dem Browser nur Attribute, die sich vom alten Zustand unterscheiden."""
    laengen: list[tuple[str, int, int]] = []

    @callback
    def mitschreiben(event: Event[EventStateChangedData]) -> None:
        alt, neu = event.data["old_state"], event.data["new_state"]
        assert alt and neu
        key = "favoriten" if neu.entity_id == FAVORITEN else "plaene"
        laengen.append((key, len(alt.attributes[key]), len(neu.attributes[key])))

    async_track_state_change_event(hass, [FAVORITEN, NAECHSTER], mitschreiben)
    antwort = await _rufen(hass, "favorit_speichern", name="Alles", ziel="alles")
    await _rufen(hass, "favorit_loeschen", favorit=antwort["favorit"])
    zeit = dt_util.utcnow() + timedelta(hours=1)
    plan = await _rufen(hass, "planen", zeitpunkt=zeit.isoformat(), ziel="alles")
    await _rufen(hass, "plan_loeschen", plan=plan["plan"])
    await hass.async_block_till_done()
    assert laengen == [("favoriten", 0, 1), ("favoriten", 1, 0), ("plaene", 0, 1), ("plaene", 1, 0)]


async def test_beschaeftigt(
    hass: HomeAssistant, loaded: MockConfigEntry, dienste: dict[str, list[ServiceCall]]
) -> None:
    hass.states.async_set(VACUUM, "cleaning")
    with pytest.raises(HomeAssistantError) as err:
        await _rufen(hass, "starten")
    assert err.value.translation_key == "sauger_beschaeftigt"
    assert not dienste["start"]


async def test_unbekannter_sauger(hass: HomeAssistant, loaded: MockConfigEntry) -> None:
    with pytest.raises(ServiceValidationError):
        await hass.services.async_call(
            DOMAIN, "starten", {"sauger": "vacuum.anderer"}, blocking=True
        )


async def test_planen_und_ausfuehren(
    hass: HomeAssistant,
    entry: MockConfigEntry,
    sauger: str,
    dienste: dict[str, list[ServiceCall]],
    freezer: FrozenDateTimeFactory,
) -> None:
    entry.add_to_hass(hass)
    hass.config_entries.async_update_entry(
        entry, options={CONF_ZIELE: ["notify.handy"], CONF_EREIGNISSE: ["plan"]}
    )
    await hass.config.async_update(language="de")
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()

    zeit = dt_util.utcnow() + timedelta(hours=2)
    antwort = await _rufen(
        hass, "planen", zeitpunkt=zeit.isoformat(), ziel="zonen", zonen=[[0, 0, 1000, 1000]]
    )
    state = hass.states.get(NAECHSTER)
    assert dt_util.parse_datetime(state.state) == zeit.replace(microsecond=0)
    assert state.attributes["plaene"][0]["id"] == antwort["plan"]

    with pytest.raises(ServiceValidationError):
        await _rufen(
            hass, "planen", zeitpunkt=(dt_util.utcnow() - timedelta(minutes=1)).isoformat()
        )

    freezer.move_to(zeit + timedelta(seconds=1))
    async_fire_time_changed(hass)
    await hass.async_block_till_done()
    assert dienste["send_command"][0].data["command"] == "clean_zone"
    assert hass.states.get(NAECHSTER).state == "unknown"
    assert dienste["notify"][0].data["title"] == "MOVA E40 Ultra: Geplanter Lauf gestartet"
    assert dienste["notify"][0].data["message"] == "Zone"


async def test_plan_uebersprungen_und_geloescht(
    hass: HomeAssistant,
    entry: MockConfigEntry,
    sauger: str,
    dienste: dict[str, list[ServiceCall]],
    freezer: FrozenDateTimeFactory,
) -> None:
    entry.add_to_hass(hass)
    hass.config_entries.async_update_entry(entry, options={CONF_ZIELE: ["notify.handy"]})
    await hass.config.async_update(language="de")
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()

    jetzt = dt_util.utcnow()
    eins = await _rufen(
        hass,
        "planen",
        zeitpunkt=(jetzt + timedelta(hours=1)).isoformat(),
        ziel="raeume",
        raeume=[1, 2],
        raumnamen=["Küche", "Bad"],
    )
    zwei = await _rufen(hass, "planen", zeitpunkt=(jetzt + timedelta(hours=3)).isoformat())
    assert [p["id"] for p in hass.states.get(NAECHSTER).attributes["plaene"]] == [
        eins["plan"],
        zwei["plan"],
    ]
    await _rufen(hass, "plan_loeschen", plan=zwei["plan"])

    hass.states.async_set(VACUUM, "cleaning")
    freezer.move_to(jetzt + timedelta(hours=1, seconds=1))
    async_fire_time_changed(hass)
    await hass.async_block_till_done()
    assert not dienste["send_command"]
    meldung = dienste["notify"][0].data
    assert meldung["title"] == "MOVA E40 Ultra: Geplanter Lauf übersprungen"
    assert meldung["message"].startswith("Küche, Bad:")

    freezer.move_to(jetzt + timedelta(hours=3, seconds=1))
    async_fire_time_changed(hass)
    await hass.async_block_till_done()
    assert not dienste["start"]


async def test_plan_uebersteht_neustart(
    hass: HomeAssistant, loaded: MockConfigEntry, dienste: dict[str, list[ServiceCall]]
) -> None:
    zeit = dt_util.utcnow() + timedelta(days=1)
    await _rufen(hass, "planen", zeitpunkt=zeit.isoformat())
    await _rufen(hass, "favorit_speichern", name="Alles", ziel="alles")
    assert await hass.config_entries.async_reload(loaded.entry_id)
    await hass.async_block_till_done()
    assert len(hass.states.get(NAECHSTER).attributes["plaene"]) == 1
    assert hass.states.get(FAVORITEN).state == "1"


def _faelliger_plan(hass_storage: dict[str, Any], vor: timedelta) -> None:
    """Gespeicherter Plan, der vor `vor` fällig war (Home Assistant lief da nicht)."""
    hass_storage[f"{DOMAIN}.{DID}"] = {
        "version": 1,
        "minor_version": 1,
        "key": f"{DOMAIN}.{DID}",
        "data": {
            "favoriten": [],
            "plaene": [
                {
                    "id": "p1",
                    "zeit": (dt_util.utcnow() - vor).replace(microsecond=0).isoformat(),
                    "ziel": "alles",
                }
            ],
        },
    }


async def test_nach_neustart_wartet_plan_auf_roboter(
    hass: HomeAssistant,
    entry: MockConfigEntry,
    sauger: str,
    dienste: dict[str, list[ServiceCall]],
    hass_storage: dict[str, Any],
) -> None:
    _faelliger_plan(hass_storage, timedelta(minutes=3))
    hass.states.async_set(VACUUM, "unavailable")
    entry.add_to_hass(hass)
    await hass.config.async_update(language="de")
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    assert not dienste["start"]
    assert [p["id"] for p in hass.states.get(NAECHSTER).attributes["plaene"]] == ["p1"]

    hass.states.async_set(VACUUM, "docked")
    await hass.async_block_till_done()
    assert len(dienste["start"]) == 1
    assert hass.states.get(NAECHSTER).attributes["plaene"] == []


@pytest.mark.usefixtures("sauger")
async def test_nach_neustart_roboter_bleibt_weg(
    hass: HomeAssistant,
    entry: MockConfigEntry,
    dienste: dict[str, list[ServiceCall]],
    hass_storage: dict[str, Any],
    freezer: FrozenDateTimeFactory,
) -> None:
    _faelliger_plan(hass_storage, timedelta(minutes=3))
    hass.states.async_set(VACUUM, "unavailable")
    entry.add_to_hass(hass)
    hass.config_entries.async_update_entry(entry, options={CONF_ZIELE: ["notify.handy"]})
    await hass.config.async_update(language="de")
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()

    freezer.tick(timedelta(seconds=1))
    async_fire_time_changed(hass)
    await hass.async_block_till_done()
    freezer.tick(timedelta(minutes=9))
    async_fire_time_changed(hass)
    await hass.async_block_till_done()
    assert not dienste["start"]
    assert len(hass.states.get(NAECHSTER).attributes["plaene"]) == 1

    freezer.tick(timedelta(minutes=2))
    async_fire_time_changed(hass)
    await hass.async_block_till_done()
    assert not dienste["start"]
    assert hass.states.get(NAECHSTER).attributes["plaene"] == []
    assert dienste["notify"][0].data["title"] == "MOVA E40 Ultra: Geplanter Lauf übersprungen"

    hass.states.async_set(VACUUM, "docked")
    await hass.async_block_till_done()
    assert not dienste["start"]


async def test_lange_verpasster_plan_entfaellt(
    hass: HomeAssistant,
    entry: MockConfigEntry,
    sauger: str,
    dienste: dict[str, list[ServiceCall]],
    hass_storage: dict[str, Any],
) -> None:
    _faelliger_plan(hass_storage, timedelta(minutes=20))
    entry.add_to_hass(hass)
    await hass.config.async_update(language="de")
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    assert not dienste["start"]
    assert hass.states.get(NAECHSTER).attributes["plaene"] == []
