"""Benachrichtigungen: Optionen und wann welche Meldung kommt."""

from __future__ import annotations

from datetime import timedelta

from freezegun.api import FrozenDateTimeFactory
from homeassistant.core import HomeAssistant, ServiceCall
from homeassistant.data_entry_flow import FlowResultType
import pytest
from pytest_homeassistant_custom_component.common import (
    MockConfigEntry,
    async_fire_time_changed,
    async_mock_service,
)

from custom_components.mova_cockpit.const import CONF_EREIGNISSE, CONF_ZIELE

from .conftest import VACUUM

P = "mova_e40_ultra"


@pytest.fixture
async def gemeldet(hass: HomeAssistant, entry: MockConfigEntry, sauger: str) -> list[ServiceCall]:
    """Eintrag mit allen Ereignissen an notify.handy; Entitäten des Add-ons im Normalzustand."""
    aufrufe = async_mock_service(hass, "notify", "handy")
    hass.states.async_set(f"binary_sensor.{P}_problem", "off", {"type": None, "code": None})
    hass.states.async_set(f"sensor.{P}_filter_left", "12")
    hass.states.async_set(f"sensor.{P}_clean_water_tank_status", "installed")
    hass.states.async_set(
        f"sensor.{P}_cleaning_history",
        "2026-05-01T10:00:00+00:00",
        {"05-01 12:00": {"timestamp": 100.0, "cleaning_time": "30 min", "cleaned_area": "40 m²"}},
    )
    await hass.config.async_update(language="de")
    entry.add_to_hass(hass)
    hass.config_entries.async_update_entry(
        entry,
        options={
            CONF_ZIELE: ["notify.handy"],
            CONF_EREIGNISSE: ["fertig", "fehler", "wartung", "station", "offline"],
        },
    )
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    return aufrufe


async def test_optionen(hass: HomeAssistant, loaded: MockConfigEntry) -> None:
    async_mock_service(hass, "notify", "mobile_app_handy")
    result = await hass.config_entries.options.async_init(loaded.entry_id)
    assert result["type"] is FlowResultType.FORM
    result = await hass.config_entries.options.async_configure(
        result["flow_id"],
        {CONF_ZIELE: ["notify.mobile_app_handy"], CONF_EREIGNISSE: ["fertig"]},
    )
    assert result["type"] is FlowResultType.CREATE_ENTRY
    await hass.async_block_till_done()
    assert loaded.options[CONF_ZIELE] == ["notify.mobile_app_handy"]
    assert next(iter(loaded.runtime_data.roboter.values())).waechter.ereignisse == {"fertig"}


async def test_reinigung_fertig(hass: HomeAssistant, gemeldet: list[ServiceCall]) -> None:
    hass.states.async_set(
        f"sensor.{P}_cleaning_history",
        "2026-05-02T10:00:00+00:00",
        {
            "05-01 12:00": {"timestamp": 100.0, "cleaning_time": "30 min", "cleaned_area": "40 m²"},
            "05-02 12:00": {
                "timestamp": 200.0,
                "cleaning_time": "38 min",
                "cleaned_area": "42 m²",
                "completed": True,
            },
        },
    )
    await hass.async_block_till_done()
    assert gemeldet[0].data == {
        "title": "MOVA E40 Ultra: Reinigung fertig",
        "message": "42 m² in 38 min.",
    }


async def test_fehler_wartung_station_nur_einmal(
    hass: HomeAssistant, gemeldet: list[ServiceCall]
) -> None:
    hass.states.async_set(
        f"binary_sensor.{P}_problem", "on", {"type": "error", "code": "robot_stuck"}
    )
    hass.states.async_set(f"sensor.{P}_filter_left", "5")
    hass.states.async_set(f"sensor.{P}_filter_left", "4")
    hass.states.async_set(f"sensor.{P}_clean_water_tank_status", "low_water")
    await hass.async_block_till_done()
    assert [(c.data["title"], c.data["message"]) for c in gemeldet] == [
        ("MOVA E40 Ultra: Problem", "Festgefahren"),
        ("MOVA E40 Ultra: Wartung fällig", "Filter: noch 5 %."),
        ("MOVA E40 Ultra: Station", "Frischwasser fast leer"),
    ]


async def test_station_problem_vom_dock_wird_nicht_doppelt_gemeldet(
    hass: HomeAssistant, gemeldet: list[ServiceCall]
) -> None:
    hass.states.async_set(f"binary_sensor.{P}_problem", "on", {"type": "dock", "code": "x"})
    await hass.async_block_till_done()
    assert not gemeldet


async def test_offline_erst_nach_zehn_minuten(
    hass: HomeAssistant, gemeldet: list[ServiceCall], freezer: FrozenDateTimeFactory
) -> None:
    hass.states.async_set(VACUUM, "unavailable")
    await hass.async_block_till_done()
    freezer.tick(timedelta(minutes=5))
    async_fire_time_changed(hass)
    hass.states.async_set(VACUUM, "docked")
    await hass.async_block_till_done()
    freezer.tick(timedelta(minutes=10))
    async_fire_time_changed(hass)
    await hass.async_block_till_done()
    assert not gemeldet

    hass.states.async_set(VACUUM, "unavailable")
    await hass.async_block_till_done()
    freezer.tick(timedelta(minutes=11))
    async_fire_time_changed(hass)
    await hass.async_block_till_done()
    assert gemeldet[0].data["title"] == "MOVA E40 Ultra: nicht erreichbar"


async def test_ohne_ziel_keine_meldung(hass: HomeAssistant, loaded: MockConfigEntry) -> None:
    aufrufe = async_mock_service(hass, "notify", "handy")
    hass.states.async_set(f"sensor.{P}_filter_left", "12")
    await hass.async_block_till_done()
    hass.states.async_set(f"sensor.{P}_filter_left", "3")
    await hass.async_block_till_done()
    assert not aufrufe
