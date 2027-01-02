"""Archiv: Läufe mit Räumen, Teilewechsel, Abfrage über den Websocket, Seitenleiste."""

from __future__ import annotations

from typing import Any

from homeassistant.core import HomeAssistant
from pytest_homeassistant_custom_component.common import MockConfigEntry
from pytest_homeassistant_custom_component.typing import WebSocketGenerator

from custom_components.mova_cockpit import regeln

from .conftest import VACUUM

P = "mova_e40_ultra"
VERLAUF = f"sensor.{P}_cleaning_history"
KARTE = f"camera.{P}_map"


def _lauf(ts: float, flaeche: int, **extra: Any) -> dict[str, Any]:
    return {
        "timestamp": ts,
        "cleaning_time": f"{flaeche} min",
        "cleaned_area": f"{flaeche} m²",
        "status": "Room cleaning",
        "completed": True,
        "cleanup_method": "Default mode",
        **extra,
    }


async def _archiv(hass: HomeAssistant, ws: WebSocketGenerator, sauger: str = VACUUM) -> Any:
    client = await ws()
    await client.send_json_auto_id({"type": "mova_cockpit/archiv", "sauger": sauger})
    return await client.receive_json()


async def test_laeufe_mit_raeumen_und_wechsel(
    hass: HomeAssistant,
    entry: MockConfigEntry,
    sauger: str,
    hass_ws_client: WebSocketGenerator,
) -> None:
    hass.states.async_set(VERLAUF, "t1", {"05-01 10:00": _lauf(100.0, 30)})
    hass.states.async_set(
        KARTE,
        "idle",
        {
            "rooms": {
                "1": {"room_id": 1, "name": "Küche"},
                "3": {"room_id": 3, "name": "Flur", "custom_name": "Diele"},
            }
        },
    )
    hass.states.async_set(f"sensor.{P}_filter_left", "4")
    await hass.config.async_update(language="de")
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()

    # Während der Reinigung meldet die Karte erledigte Räume, dann kommt der Eintrag im Verlauf.
    hass.states.async_set(KARTE, "idle", {"completed_segments": [1]})
    hass.states.async_set(KARTE, "idle", {"completed_segments": [1, 3]})
    hass.states.async_set(
        VERLAUF,
        "t2",
        {
            "05-01 10:00": _lauf(100.0, 30),
            "05-02 10:00": _lauf(200.0, 12, multiple_cleaning_time=2, blocked_rooms={"5": "x"}),
        },
    )
    # Filter gewechselt: Sprung von 4 auf 100 %.
    hass.states.async_set(f"sensor.{P}_filter_left", "100")
    await hass.async_block_till_done()

    antwort = await _archiv(hass, hass_ws_client)
    assert antwort["success"]
    daten = antwort["result"]
    assert [lauf["start"] for lauf in daten["laeufe"]] == [100.0, 200.0]
    assert "raeume" not in daten["laeufe"][0]
    assert daten["laeufe"][1] == {
        "start": 200.0,
        "minuten": 12,
        "flaeche": 12,
        "fertig": True,
        "art": "Room cleaning",
        "verfahren": "Default mode",
        "durchgaenge": 2,
        "gesperrt": ["5"],
        "raeume": [1, 3],
    }
    assert daten["raumnamen"] == {"1": "Küche", "3": "Diele"}
    assert len(daten["wechsel"]["filter"]) == 1

    # Die Karte meldet die Räume noch, bis der Auftrag schließt: Sie gehören nicht zum nächsten Lauf.
    hass.states.async_set(KARTE, "idle", {"completed_segments": [1, 3], "x": 1})
    hass.states.async_set(KARTE, "idle", {"completed_segments": None})
    hass.states.async_set(KARTE, "idle", {"completed_segments": [2]})
    hass.states.async_set(
        VERLAUF,
        "t3",
        {"05-02 10:00": _lauf(200.0, 12), "05-03 10:00": _lauf(300.0, 8)},
    )
    await hass.async_block_till_done()
    daten = (await _archiv(hass, hass_ws_client))["result"]
    assert [lauf.get("raeume") for lauf in daten["laeufe"]] == [None, [1, 3], [2]]

    # Nach dem Neuladen ist alles noch da; der Verlauf des Add-ons doppelt nichts.
    await hass.config_entries.async_reload(entry.entry_id)
    await hass.async_block_till_done()
    daten = (await _archiv(hass, hass_ws_client))["result"]
    assert len(daten["laeufe"]) == 3
    assert daten["laeufe"][1]["raeume"] == [1, 3]


async def test_unbekannter_sauger(
    hass: HomeAssistant, loaded: MockConfigEntry, hass_ws_client: WebSocketGenerator
) -> None:
    antwort = await _archiv(hass, hass_ws_client, "vacuum.anderer")
    assert not antwort["success"]
    assert antwort["error"]["code"] == "not_found"


def test_wechsel_erkennen() -> None:
    assert regeln.gewechselt("4", "100")
    assert regeln.gewechselt("70", "100")
    assert not regeln.gewechselt("95", "100")
    assert not regeln.gewechselt(None, "100")
    assert not regeln.gewechselt("4", "60")


async def _fahrweg(hass: HomeAssistant, ws: WebSocketGenerator, **extra: Any) -> Any:
    client = await ws()
    await client.send_json_auto_id({"type": "mova_cockpit/fahrweg", "sauger": VACUUM, **extra})
    return await client.receive_json()


def _pos(x: int, y: int) -> dict[str, Any]:
    return {"vacuum_position": {"x": x, "y": y, "a": 90}, "map_id": 7}


async def test_fahrweg_aufzeichnen_und_dem_lauf_geben(
    hass: HomeAssistant,
    entry: MockConfigEntry,
    sauger: str,
    hass_ws_client: WebSocketGenerator,
) -> None:
    hass.states.async_set(VERLAUF, "t1", {"05-01 10:00": _lauf(100.0, 30)})
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()

    # In der Station wird nichts gesammelt.
    hass.states.async_set(VACUUM, "docked")
    hass.states.async_set(KARTE, "idle", _pos(1, 1))
    await hass.async_block_till_done()
    leer = (await _fahrweg(hass, hass_ws_client))["result"]
    assert leer["punkte"] == [] and not leer["aktiv"]

    # Während der Reinigung: jede Position ab 80 mm Abstand.
    hass.states.async_set(VACUUM, "cleaning")
    for x, y in ((0, 0), (500, 0), (520, 10), (500, 600)):
        hass.states.async_set(KARTE, "idle", _pos(x, y))
    await hass.async_block_till_done()
    weg = (await _fahrweg(hass, hass_ws_client))["result"]
    assert weg["punkte"] == [0, 0, 500, 0, 500, 600]
    assert weg["aktiv"] and weg["karte"] == "7" and weg["anzahl"] == 3
    ab = (await _fahrweg(hass, hass_ws_client, ab=2))["result"]
    assert ab["punkte"] == [500, 600] and ab["fassung"] == weg["fassung"]

    # Zurück zur Station; der Eintrag im Verlauf bekommt den Weg.
    hass.states.async_set(VACUUM, "returning")
    hass.states.async_set(KARTE, "idle", _pos(0, 600))
    hass.states.async_set(
        VERLAUF, "t2", {"05-01 10:00": _lauf(100.0, 30), "05-02 10:00": _lauf(200.0, 12)}
    )
    # Was nach dem Eintrag noch auf dem Rückweg kommt, gehört zu keinem neuen Lauf.
    hass.states.async_set(KARTE, "idle", _pos(0, 0))
    await hass.async_block_till_done()
    daten = (await _archiv(hass, hass_ws_client))["result"]
    assert daten["wege"] == [200.0]
    lauf = (await _fahrweg(hass, hass_ws_client, start=200.0))["result"]
    assert lauf["punkte"] == [0, 0, 500, 0, 500, 600, 0, 600]
    assert not lauf["aktiv"]
    assert (await _fahrweg(hass, hass_ws_client))["result"]["punkte"] == []
    fehlt = await _fahrweg(hass, hass_ws_client, start=100.0)
    assert fehlt["error"]["code"] == "not_found"

    # Nach dem Neuladen sind die Wege noch da, die nächste Reinigung beginnt neu.
    await hass.config_entries.async_reload(entry.entry_id)
    await hass.async_block_till_done()
    assert (await _archiv(hass, hass_ws_client))["result"]["wege"] == [200.0]
    hass.states.async_set(VACUUM, "docked")
    hass.states.async_set(KARTE, "idle", _pos(10, 10))
    hass.states.async_set(VACUUM, "cleaning")
    hass.states.async_set(KARTE, "idle", _pos(900, 900))
    await hass.async_block_till_done()
    assert (await _fahrweg(hass, hass_ws_client))["result"]["punkte"] == [900, 900]


async def test_erst_saugen_dann_wischen_sind_zwei_wege(
    hass: HomeAssistant,
    entry: MockConfigEntry,
    sauger: str,
    hass_ws_client: WebSocketGenerator,
) -> None:
    """Zwischen den Läufen wäscht der Roboter die Mopps und bleibt dabei „cleaning“."""
    station = {"charger_position": {"x": 0, "y": 0, "a": 0}}
    hass.states.async_set(VERLAUF, "t1", {"05-01 10:00": _lauf(100.0, 30)})
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    hass.states.async_set(VACUUM, "cleaning")
    for x in (1000, 2000):
        hass.states.async_set(KARTE, "idle", {**_pos(x, 0), **station})
    hass.states.async_set(VERLAUF, "t2", {"05-02 10:00": _lauf(200.0, 42)})
    # Noch unterwegs zur Station: gehört zu keinem Lauf.
    hass.states.async_set(KARTE, "idle", {**_pos(1500, 0), **station})
    for x, y in ((100, 0), (1000, 900), (2000, 900)):
        hass.states.async_set(KARTE, "idle", {**_pos(x, y), **station})
    hass.states.async_set(VERLAUF, "t3", {"05-02 11:00": _lauf(300.0, 38)})
    await hass.async_block_till_done()
    assert (await _archiv(hass, hass_ws_client))["result"]["wege"] == [200.0, 300.0]
    zweiter = (await _fahrweg(hass, hass_ws_client, start=300.0))["result"]
    assert zweiter["punkte"] == [100, 0, 1000, 900, 2000, 900]


def test_weg_punkt_und_ausduennen() -> None:
    assert regeln.weg_punkt({"x": 1.6, "y": -2}) == (2, -2)
    assert regeln.weg_punkt({"x": True, "y": 1}) is None
    assert regeln.weg_punkt(None) is None
    punkte: list[int] = []
    assert regeln.weg_anhaengen(punkte, (0, 0)) == 1
    assert regeln.weg_anhaengen(punkte, (50, 50)) == 0
    for i in range(1, regeln.WEG_MAX_PUNKTE):
        assert regeln.weg_anhaengen(punkte, (i * 100, 0)) == 1
    assert regeln.weg_anhaengen(punkte, (10**6, 0)) == 2
    assert len(punkte) // 2 <= regeln.WEG_MAX_PUNKTE // 2 + 1
    assert punkte[:2] == [0, 0] and punkte[-2:] == [10**6, 0]
