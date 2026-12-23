"""Benachrichtigungen: Optionen und wann welche Meldung kommt."""

from __future__ import annotations

from datetime import timedelta

from freezegun.api import FrozenDateTimeFactory
from homeassistant.core import HomeAssistant, ServiceCall
from homeassistant.data_entry_flow import FlowResultType
from homeassistant.helpers import entity_registry as er
import pytest
from pytest_homeassistant_custom_component.common import (
    MockConfigEntry,
    async_fire_time_changed,
    async_mock_service,
)

from custom_components.mova_cockpit.const import CONF_EREIGNISSE, CONF_URL, CONF_ZIELE, DOMAIN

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
            CONF_EREIGNISSE: ["fertig", "fehler", "pause", "wartung", "station", "offline"],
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


async def _warten(hass: HomeAssistant, freezer: FrozenDateTimeFactory, minuten: float) -> None:
    freezer.tick(timedelta(minutes=minuten))
    async_fire_time_changed(hass)
    await hass.async_block_till_done()


async def _zustand(hass: HomeAssistant, *zustaende: str) -> None:
    for zustand in zustaende:
        hass.states.async_set(VACUUM, zustand)
        await hass.async_block_till_done()


async def test_ungeplante_pause_wie_beim_e40_am_22_12(
    hass: HomeAssistant, gemeldet: list[ServiceCall], freezer: FrozenDateTimeFactory
) -> None:
    """Ablauf aus der Diagnose: Moppwaschen, Pause ohne Fehler, später kurz nicht erreichbar."""
    await _zustand(hass, "cleaning", "returning", "docked", "cleaning", "paused")
    await _warten(hass, freezer, 4)
    assert not gemeldet
    await _warten(hass, freezer, 1.1)
    assert [c.data for c in gemeldet] == [
        {
            "title": "MOVA E40 Ultra: Reinigung steht",
            "message": "Pausiert seit 5 Minuten, ohne Befehl aus Home Assistant. "
            "Zum Weiterfahren „Fortsetzen“ antippen.",
        }
    ]
    await _warten(hass, freezer, 330)
    await _zustand(hass, "unavailable", "unknown", "paused")
    await _warten(hass, freezer, 10)
    assert len(gemeldet) == 1

    await _zustand(hass, "cleaning", "paused")
    await _warten(hass, freezer, 6)
    assert len(gemeldet) == 2


@pytest.mark.parametrize("dienst", ["pause", "stop"])
async def test_gewollte_pause_wird_nicht_gemeldet(
    hass: HomeAssistant,
    gemeldet: list[ServiceCall],
    freezer: FrozenDateTimeFactory,
    dienst: str,
) -> None:
    async_mock_service(hass, "vacuum", dienst)
    await _zustand(hass, "cleaning")
    await hass.services.async_call("vacuum", dienst, {"entity_id": VACUUM}, blocking=True)
    await _zustand(hass, "paused")
    await _warten(hass, freezer, 10)
    assert not gemeldet

    # Der nächste Stillstand ohne Befehl zählt wieder.
    await _zustand(hass, "cleaning", "paused")
    await _warten(hass, freezer, 6)
    assert len(gemeldet) == 1


@pytest.mark.parametrize("ziel", ["geraet", "alle"])
async def test_pause_ueber_geraet_oder_alle_ist_gewollt(
    hass: HomeAssistant,
    gemeldet: list[ServiceCall],
    freezer: FrozenDateTimeFactory,
    ziel: str,
) -> None:
    async_mock_service(hass, "vacuum", "pause")
    eintrag = er.async_get(hass).async_get(VACUUM)
    assert eintrag is not None
    await _zustand(hass, "cleaning")
    daten = {"device_id": eintrag.device_id} if ziel == "geraet" else {"entity_id": "all"}
    await hass.services.async_call("vacuum", "pause", daten)
    await _zustand(hass, "paused")
    await _warten(hass, freezer, 10)
    assert not gemeldet


async def test_pause_eines_anderen_saugers_zaehlt_nicht(
    hass: HomeAssistant, gemeldet: list[ServiceCall], freezer: FrozenDateTimeFactory
) -> None:
    async_mock_service(hass, "vacuum", "pause")
    await _zustand(hass, "cleaning")
    await hass.services.async_call("vacuum", "pause", {"entity_id": "vacuum.anderer"})
    await _zustand(hass, "paused")
    await _warten(hass, freezer, 6)
    assert len(gemeldet) == 1


async def test_kurze_pause_wird_nicht_gemeldet(
    hass: HomeAssistant, gemeldet: list[ServiceCall], freezer: FrozenDateTimeFactory
) -> None:
    await _zustand(hass, "cleaning", "paused")
    await _warten(hass, freezer, 4)
    await _zustand(hass, "cleaning")
    await _warten(hass, freezer, 10)
    assert not gemeldet


async def test_pause_waehrend_der_unterbrechung_abgelaufen(
    hass: HomeAssistant, gemeldet: list[ServiceCall], freezer: FrozenDateTimeFactory
) -> None:
    """Läuft die Zeit ab, während der Sauger weg ist, kommt die Meldung bei der Rückkehr."""
    await _zustand(hass, "cleaning", "paused", "unavailable")
    await _warten(hass, freezer, 7)
    assert not gemeldet
    await _zustand(hass, "unknown", "paused")
    assert len(gemeldet) == 1
    assert "seit 7 Minuten" in gemeldet[0].data["message"]


async def test_pause_mit_gemeldetem_fehler_nicht_doppelt(
    hass: HomeAssistant, gemeldet: list[ServiceCall], freezer: FrozenDateTimeFactory
) -> None:
    await _zustand(hass, "cleaning")
    hass.states.async_set(
        f"binary_sensor.{P}_problem", "on", {"type": "error", "code": "robot_stuck"}
    )
    await _zustand(hass, "paused")
    await _warten(hass, freezer, 6)
    assert [c.data["title"] for c in gemeldet] == ["MOVA E40 Ultra: Problem"]


async def test_pause_beim_start_wird_nicht_gemeldet(
    hass: HomeAssistant, entry: MockConfigEntry, sauger: str, freezer: FrozenDateTimeFactory
) -> None:
    """Nach einem Neustart: Der Sauger erscheint erst nach der Integration und pausiert schon."""
    aufrufe = async_mock_service(hass, "notify", "handy")
    hass.states.async_set(VACUUM, "unavailable")
    entry.add_to_hass(hass)
    hass.config_entries.async_update_entry(entry, options={CONF_ZIELE: ["notify.handy"]})
    assert await hass.config_entries.async_setup(entry.entry_id)
    await _zustand(hass, "unknown", "paused")
    await _warten(hass, freezer, 10)
    assert not aufrufe


@pytest.mark.parametrize(
    ("vorher", "nachher"),
    [
        (
            ["fertig", "fehler", "wartung", "station", "plan"],
            ["fertig", "fehler", "pause", "wartung", "station", "plan"],
        ),
        (["fertig"], ["fertig"]),
    ],
)
async def test_gespeicherte_auswahl_bekommt_die_pause(
    hass: HomeAssistant, sauger: str, vorher: list[str], nachher: list[str]
) -> None:
    entry = MockConfigEntry(
        domain=DOMAIN,
        data={CONF_URL: "demo"},
        options={CONF_ZIELE: ["notify.handy"], CONF_EREIGNISSE: vorher},
        version=1,
        minor_version=1,
    )
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    assert entry.minor_version == 2
    assert entry.options == {CONF_ZIELE: ["notify.handy"], CONF_EREIGNISSE: nachher}
