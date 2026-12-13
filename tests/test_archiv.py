"""Archiv: Läufe mit Räumen, Teilewechsel, Abfrage über den Websocket, Seitenleiste."""

from __future__ import annotations

from typing import Any

from homeassistant.components.frontend import DATA_PANELS
from homeassistant.core import HomeAssistant
from pytest_homeassistant_custom_component.common import MockConfigEntry
from pytest_homeassistant_custom_component.typing import WebSocketGenerator

from custom_components.mova_vacuum_card import regeln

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
    await client.send_json_auto_id({"type": "mova_vacuum_card/archiv", "sauger": sauger})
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


async def test_seitenleiste(hass: HomeAssistant, loaded: MockConfigEntry) -> None:
    panel = hass.data[DATA_PANELS]["mova-vacuum"]
    assert panel.sidebar_title == "MOVA"
    assert not panel.require_admin
    assert panel.config["_panel_custom"]["name"] == "mova-vacuum-panel"


def test_wechsel_erkennen() -> None:
    assert regeln.gewechselt("4", "100")
    assert regeln.gewechselt("70", "100")
    assert not regeln.gewechselt("95", "100")
    assert not regeln.gewechselt(None, "100")
    assert not regeln.gewechselt("4", "60")
