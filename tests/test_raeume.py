"""Raumeinstellungen und Reihenfolge über die Seitenleiste, mit nachgebauter Add-on-API."""

from __future__ import annotations

from typing import Any

from homeassistant.core import HomeAssistant
import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry
from pytest_homeassistant_custom_component.test_util.aiohttp import AiohttpClientMocker
from pytest_homeassistant_custom_component.typing import WebSocketGenerator

from custom_components.mova_cockpit.const import CONF_URL, DOMAIN

from .conftest import URL, VACUUM, altes_addon, roboter_anlegen

E30 = "vacuum.mova_e30_ultra"


def _raum(i: int, name: str, **mehr: Any) -> dict[str, Any]:
    return {
        "id": i,
        "name": name,
        "hidden": False,
        "order": i,
        "suction": 1,
        "water": 16,
        "water_level": 2,
        "times": 1,
        "mode": 2,
        **mehr,
    }


ANTWORT = {
    "map": True,
    "pending": [],
    "customized_cleaning": True,
    "order_form": "cleanOrder",
    "order": [1, 2],
    "rooms": [
        _raum(1, "Wohnzimmer"),
        _raum(2, "Küche", water=10, water_level=None),
        _raum(9, "Abstellraum", hidden=True),
    ],
    "unpinned": [],
}


def _karte(hass: HomeAssistant, objekt: str, raeume: dict[int, str]) -> None:
    hass.states.async_set(
        f"camera.{objekt}_map",
        "idle",
        {"rooms": {str(i): {"room_id": i, "name": n} for i, n in raeume.items()}},
    )


@pytest.fixture
async def zwei(
    hass: HomeAssistant, sauger: str, aioclient_mock: AiohttpClientMocker
) -> MockConfigEntry:
    """Beide Roboter mit Karte am ursprünglichen Add-on, Eintrag mit echter Adresse."""
    altes_addon(aioclient_mock)
    roboter_anlegen(hass, "2002", "MOVA E30 Ultra", "mova_e30_ultra")
    _karte(hass, "mova_e40_ultra", {1: "Wohnzimmer", 2: "Küche", 3: "Flur"})
    _karte(hass, "mova_e30_ultra", {1: "Wohnzimmer", 2: "Bad"})
    await hass.config.async_update(language="de")
    entry = MockConfigEntry(domain=DOMAIN, title="MOVA Local", data={CONF_URL: URL})
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    return entry


async def _ws(hass_ws_client: WebSocketGenerator, hass: HomeAssistant, **msg: Any) -> Any:
    client = await hass_ws_client(hass)
    await client.send_json_auto_id(msg)
    return await client.receive_json()


async def test_raeume_des_ersten_roboters(
    hass: HomeAssistant,
    zwei: MockConfigEntry,
    hass_ws_client: WebSocketGenerator,
    aioclient_mock: AiohttpClientMocker,
) -> None:
    aioclient_mock.get(f"{URL}/api/rooms", json=ANTWORT)
    antwort = await _ws(hass_ws_client, hass, type="mova_cockpit/raeume", sauger=VACUUM)
    daten = antwort["result"]
    assert daten["verfuegbar"] is True
    assert daten["raumweise"] is True
    assert [r["name"] for r in daten["raeume"]] == ["Wohnzimmer", "Küche"]
    kueche = daten["raeume"][1]
    assert (kueche["wasser"], kueche["wasser_roh"], kueche["art"]) == (None, 10, 2)
    assert zwei.runtime_data.api_did == "1001"

    antwort = await _ws(hass_ws_client, hass, type="mova_cockpit/raeume", sauger=E30)
    assert antwort["result"] == {
        "verfuegbar": False,
        "grund": "anderer_roboter",
        "roboter": "MOVA E40 Ultra",
    }


@pytest.mark.parametrize(
    ("firmware_e30", "verfuegbar"), [("4.3.9_1539", True), ("4.3.9_1803", False)]
)
async def test_zuordnung_ueber_firmware(
    hass: HomeAssistant,
    zwei: MockConfigEntry,
    hass_ws_client: WebSocketGenerator,
    aioclient_mock: AiohttpClientMocker,
    *,
    firmware_e30: str,
    verfuegbar: bool,
) -> None:
    """Werte der Anlage: Die API nennt nur „Room 1“, die Karte kennt die Namen."""
    antwort = {**ANTWORT, "rooms": [_raum(1, "Room 1"), _raum(2, "Room 2")]}
    aioclient_mock.get(f"{URL}/api/rooms", json=antwort)
    aioclient_mock.get(f"{URL}/api/state", json={"online": True, "firmware": "4.3.9_1803"})
    hass.states.async_set("sensor.mova_e40_ultra_firmware_version", "4.3.9_1803")
    hass.states.async_set("sensor.mova_e30_ultra_firmware_version", firmware_e30)
    result = (await _ws(hass_ws_client, hass, type="mova_cockpit/raeume", sauger=VACUUM))["result"]
    assert result["verfuegbar"] is verfuegbar
    if verfuegbar:
        assert [r["name"] for r in result["raeume"]] == ["Wohnzimmer", "Küche"]
        assert zwei.runtime_data.api_did == "1001"


async def test_zuordnung_unklar(
    hass: HomeAssistant,
    zwei: MockConfigEntry,
    hass_ws_client: WebSocketGenerator,
    aioclient_mock: AiohttpClientMocker,
) -> None:
    antwort = {**ANTWORT, "rooms": [_raum(1, "Wohnzimmer")]}
    aioclient_mock.get(f"{URL}/api/rooms", json=antwort)
    result = (await _ws(hass_ws_client, hass, type="mova_cockpit/raeume", sauger=VACUUM))["result"]
    assert result == {"verfuegbar": False, "grund": "unklar"}
    assert zwei.runtime_data.api_did is None


async def test_ohne_add_on_und_ohne_karte(
    hass: HomeAssistant,
    zwei: MockConfigEntry,
    hass_ws_client: WebSocketGenerator,
    aioclient_mock: AiohttpClientMocker,
) -> None:
    aioclient_mock.get(f"{URL}/api/rooms", status=500)
    result = (await _ws(hass_ws_client, hass, type="mova_cockpit/raeume", sauger=VACUUM))["result"]
    assert result["grund"] == "keine_verbindung"

    aioclient_mock.clear_requests()
    altes_addon(aioclient_mock)
    aioclient_mock.get(f"{URL}/api/rooms", json={**ANTWORT, "map": False, "rooms": []})
    result = (await _ws(hass_ws_client, hass, type="mova_cockpit/raeume", sauger=VACUUM))["result"]
    assert result["grund"] == "keine_karte"


async def test_raum_einstellen(
    hass: HomeAssistant,
    zwei: MockConfigEntry,
    hass_ws_client: WebSocketGenerator,
    aioclient_mock: AiohttpClientMocker,
) -> None:
    aioclient_mock.get(f"{URL}/api/rooms", json=ANTWORT)
    aioclient_mock.post(f"{URL}/api/rooms/settings", json={"ok": True, "sent": {}})
    antwort = await _ws(
        hass_ws_client,
        hass,
        type="mova_cockpit/raum_einstellen",
        sauger=VACUUM,
        raum=2,
        saugkraft=3,
        durchgaenge=2,
    )
    assert antwort["success"], antwort
    assert antwort["result"]["verfuegbar"] is True
    gesendet = [c for c in aioclient_mock.mock_calls if c[0] == "POST"]
    assert gesendet[0][2] == {"room": 2, "suction": 3, "times": 2}


async def test_raumweise_aus_wird_gemeldet(
    hass: HomeAssistant,
    zwei: MockConfigEntry,
    hass_ws_client: WebSocketGenerator,
    aioclient_mock: AiohttpClientMocker,
) -> None:
    aioclient_mock.get(f"{URL}/api/rooms", json=ANTWORT)
    aioclient_mock.post(
        f"{URL}/api/rooms/settings",
        status=409,
        json={"ok": False, "error": "customised cleaning (4.26) is off"},
    )
    antwort = await _ws(
        hass_ws_client, hass, type="mova_cockpit/raum_einstellen", sauger=VACUUM, raum=1, wasser=3
    )
    assert not antwort["success"]
    assert antwort["error"]["code"] == "raumweise_aus"

    antwort = await _ws(
        hass_ws_client, hass, type="mova_cockpit/raum_einstellen", sauger=VACUUM, raum=1
    )
    assert antwort["error"]["code"] == "invalid_format"


async def test_reihenfolge(
    hass: HomeAssistant,
    zwei: MockConfigEntry,
    hass_ws_client: WebSocketGenerator,
    aioclient_mock: AiohttpClientMocker,
) -> None:
    aioclient_mock.get(f"{URL}/api/rooms", json=ANTWORT)
    aioclient_mock.post(f"{URL}/api/rooms/order", json={"ok": True, "sent": {}})
    aioclient_mock.post(f"{URL}/api/rooms/order/clear", json={"ok": True, "sent": {}})
    antwort = await _ws(
        hass_ws_client, hass, type="mova_cockpit/reihenfolge", sauger=VACUUM, raeume=[2, 1]
    )
    assert antwort["success"], antwort
    antwort = await _ws(
        hass_ws_client, hass, type="mova_cockpit/reihenfolge", sauger=VACUUM, zuruecksetzen=True
    )
    assert antwort["success"], antwort
    gesendet = [(str(c[1]), c[2]) for c in aioclient_mock.mock_calls if c[0] == "POST"]
    assert gesendet == [
        (f"{URL}/api/rooms/order", {"order": [2, 1]}),
        (f"{URL}/api/rooms/order/clear", {}),
    ]

    antwort = await _ws(
        hass_ws_client, hass, type="mova_cockpit/reihenfolge", sauger=E30, raeume=[1]
    )
    assert antwort["error"]["code"] == "anderer_roboter"


async def test_ein_roboter_ohne_karte_zuordnen(
    hass: HomeAssistant,
    aioclient_mock: AiohttpClientMocker,
    sauger: str,
    hass_ws_client: WebSocketGenerator,
) -> None:
    """Mit nur einem Roboter spricht die API für ihn, auch ohne Kartenentität."""
    entry = MockConfigEntry(domain=DOMAIN, title="MOVA Local", data={CONF_URL: URL})
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    altes_addon(aioclient_mock)
    aioclient_mock.get(f"{URL}/api/rooms", json=ANTWORT)
    result = (await _ws(hass_ws_client, hass, type="mova_cockpit/raeume", sauger=VACUUM))["result"]
    assert result["verfuegbar"] is True
