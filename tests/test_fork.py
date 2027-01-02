"""Zusammenspiel mit dem Fork des Add-ons: Roboter zuordnen, Karteneditor, genaue Fahrspur."""

from __future__ import annotations

from typing import Any

from homeassistant.core import HomeAssistant
from homeassistant.helpers import entity_registry as er
import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry
from pytest_homeassistant_custom_component.test_util.aiohttp import AiohttpClientMocker
from pytest_homeassistant_custom_component.typing import WebSocketGenerator

from custom_components.mova_cockpit import regeln
from custom_components.mova_cockpit.const import CONF_URL, DOMAIN
from custom_components.mova_cockpit.geraet import fahrspur
from custom_components.mova_cockpit.spur import verlauf_zu

from .conftest import DID, URL, VACUUM, altes_addon, roboter_anlegen
from .test_raeume import ANTWORT, E30, _raum

ROBOTER = {
    "robots": [
        {"robot": "mova_e40_ultra", "name": "MOVA E40 Ultra", "main": True, "online": True},
        {"robot": "mova_e30_ultra", "name": "MOVA E30 Ultra", "main": False, "online": True},
    ]
}
SPUR = {
    "available": True,
    "map_id": 7,
    "segments": [
        {"type": "sweep", "points": [[0, 0], [1000, 0], [1000, 500]]},
        {"type": "mop", "points": [[1000, 500], [0, 500]]},
        {"type": "sweep", "points": [[5, 5]]},
    ],
}


@pytest.fixture
async def zwei(
    hass: HomeAssistant, sauger: str, aioclient_mock: AiohttpClientMocker
) -> MockConfigEntry:
    roboter_anlegen(hass, "2002", "MOVA E30 Ultra", "mova_e30_ultra")
    entry = MockConfigEntry(domain=DOMAIN, title="MOVA Hub", data={CONF_URL: URL})
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    return entry


async def _ws(hass_ws_client: WebSocketGenerator, hass: HomeAssistant, **msg: Any) -> Any:
    client = await hass_ws_client(hass)
    await client.send_json_auto_id(msg)
    return await client.receive_json()


async def test_raeume_fuer_beide_roboter(
    hass: HomeAssistant,
    zwei: MockConfigEntry,
    hass_ws_client: WebSocketGenerator,
    aioclient_mock: AiohttpClientMocker,
) -> None:
    aioclient_mock.get(f"{URL}/api/robots", json=ROBOTER)
    aioclient_mock.get(f"{URL}/api/rooms?robot=mova_e40_ultra", json=ANTWORT)
    aioclient_mock.get(
        f"{URL}/api/rooms?robot=mova_e30_ultra", json={**ANTWORT, "rooms": [_raum(1, "Bad")]}
    )
    for vacuum, namen in ((VACUUM, ["Wohnzimmer", "Küche"]), (E30, ["Bad"])):
        r = (await _ws(hass_ws_client, hass, type="mova_cockpit/raeume", sauger=vacuum))["result"]
        assert r["verfuegbar"] is True
        assert [x["name"] for x in r["raeume"]] == namen


async def test_zuordnung_nach_umbenennen(
    hass: HomeAssistant,
    zwei: MockConfigEntry,
    hass_ws_client: WebSocketGenerator,
    aioclient_mock: AiohttpClientMocker,
) -> None:
    """Umbenannte Entität und neuer Name im Add-on: Der Roboter wird trotzdem gefunden."""
    er.async_get(hass).async_update_entity(E30, new_entity_id="vacuum.oben")
    zwei.runtime_data.roboter["2002"].info = type(zwei.runtime_data.roboter["2002"].info)(
        "2002", zwei.runtime_data.roboter["2002"].info.device_id, "vacuum.oben", "Oben"
    )
    namen = [{**ROBOTER["robots"][0], "name": "Neuer Name"}, ROBOTER["robots"][1]]
    aioclient_mock.get(f"{URL}/api/robots", json={"robots": namen})
    aioclient_mock.get(f"{URL}/api/map?robot=mova_e30_ultra", json={"map": True, "version": 1})
    antwort = await _ws(
        hass_ws_client, hass, type="mova_cockpit/karte_lesen", sauger="vacuum.oben", was="karte"
    )
    assert antwort["result"] == {"status": 200, "daten": {"map": True, "version": 1}}
    assert zwei.runtime_data.zuordnung == {DID: "mova_e40_ultra", "2002": "mova_e30_ultra"}


async def test_nicht_zuzuordnen(
    hass: HomeAssistant,
    zwei: MockConfigEntry,
    hass_ws_client: WebSocketGenerator,
    aioclient_mock: AiohttpClientMocker,
) -> None:
    """Kein Roboter passt: lieber nichts als die Karte des falschen."""
    fremd = [{"robot": "a", "name": "A"}, {"robot": "b", "name": "B"}]
    aioclient_mock.get(f"{URL}/api/robots", json={"robots": fremd})
    antwort = await _ws(
        hass_ws_client, hass, type="mova_cockpit/karte_lesen", sauger=VACUUM, was="karte"
    )
    assert antwort["error"]["code"] == "unklar"
    r = (await _ws(hass_ws_client, hass, type="mova_cockpit/raeume", sauger=VACUUM))["result"]
    assert r == {"verfuegbar": False, "grund": "unklar"}


async def test_karte_aendern_reicht_die_antwort_durch(
    hass: HomeAssistant,
    zwei: MockConfigEntry,
    hass_ws_client: WebSocketGenerator,
    aioclient_mock: AiohttpClientMocker,
) -> None:
    aioclient_mock.get(f"{URL}/api/robots", json=ROBOTER)
    fehler = {"ok": False, "error": "waiting for the robot to upload the edited map"}
    aioclient_mock.post(f"{URL}/api/mapedit/zones?robot=mova_e30_ultra", status=409, json=fehler)
    daten = {"map_id": 9, "no_go": [[0, 0, 1000, 1000]]}
    antwort = await _ws(
        hass_ws_client,
        hass,
        type="mova_cockpit/karte_aendern",
        sauger=E30,
        was="zones",
        daten=daten,
    )
    assert antwort["result"] == {"status": 409, "daten": fehler}
    assert [c[2] for c in aioclient_mock.mock_calls if c[0] == "POST"] == [daten]


async def test_karte_aendern_nur_fuer_administratoren(
    hass: HomeAssistant,
    zwei: MockConfigEntry,
    hass_ws_client: WebSocketGenerator,
    hass_read_only_access_token: str,
    aioclient_mock: AiohttpClientMocker,
) -> None:
    client = await hass_ws_client(hass, hass_read_only_access_token)
    await client.send_json_auto_id(
        {"type": "mova_cockpit/karte_aendern", "sauger": VACUUM, "was": "zones", "daten": {}}
    )
    assert (await client.receive_json())["error"]["code"] == "unauthorized"
    assert not aioclient_mock.mock_calls


async def test_unbekannte_adresse_wird_abgelehnt(
    hass: HomeAssistant, zwei: MockConfigEntry, hass_ws_client: WebSocketGenerator
) -> None:
    antwort = await _ws(
        hass_ws_client,
        hass,
        type="mova_cockpit/karte_aendern",
        sauger=VACUUM,
        was="/api/mapedit/x/delete",
        daten={},
    )
    assert antwort["error"]["code"] == "invalid_format"


async def test_altes_addon_und_keine_verbindung(
    hass: HomeAssistant,
    zwei: MockConfigEntry,
    hass_ws_client: WebSocketGenerator,
    aioclient_mock: AiohttpClientMocker,
) -> None:
    aioclient_mock.get(f"{URL}/api/robots", exc=TimeoutError())
    frage = {"type": "mova_cockpit/karte_lesen", "sauger": VACUUM, "was": "karte"}
    assert (await _ws(hass_ws_client, hass, **frage))["error"]["code"] == "keine_verbindung"
    aioclient_mock.clear_requests()
    altes_addon(aioclient_mock)
    assert (await _ws(hass_ws_client, hass, **frage))["error"]["code"] == "altes_addon"


async def test_genaue_spur_der_laufenden_und_einer_frueheren_fahrt(
    hass: HomeAssistant,
    zwei: MockConfigEntry,
    hass_ws_client: WebSocketGenerator,
    aioclient_mock: AiohttpClientMocker,
) -> None:
    archiv = zwei.runtime_data.roboter[DID].archiv
    archiv.weg, archiv.weg_karte = [0, 0, 100, 100], "7"
    aioclient_mock.get(f"{URL}/api/robots", json=ROBOTER)
    aioclient_mock.get(f"{URL}/api/map/path?robot=mova_e40_ultra", json={**SPUR, "map_id": 1})
    r = (await _ws(hass_ws_client, hass, type="mova_cockpit/fahrweg", sauger=VACUUM))["result"]
    teile = [
        {"art": "saugen", "punkte": [0, 0, 1000, 0, 1000, 500]},
        {"art": "wischen", "punkte": [1000, 500, 0, 500]},
    ]
    assert (r["karte"], r["spur"]) == ("7", teile)

    archiv.wege = {"1000": {"karte": "7", "punkte": [0, 0, 100, 100]}}
    archiv.laeufe = [{"start": 1000.0}, {"start": 9000.0}]
    verlauf = [{"n": 0, "time": 9900, "path": True}, {"n": 1, "time": 4000, "path": True}]
    aioclient_mock.get(f"{URL}/api/gallery", json={"history_maps": verlauf})
    aioclient_mock.get(
        f"{URL}/api/map/path?history=1&robot=mova_e40_ultra", json={**SPUR, "map_id": 1}
    )
    frage = {"type": "mova_cockpit/fahrweg", "sauger": VACUUM, "start": 1000.0}
    assert (await _ws(hass_ws_client, hass, **frage))["result"]["spur"] == teile
    assert archiv.wege["1000"]["karte"] == "7"  # nicht der Sitzungszähler aus 0.4.0
    # Danach liegt sie im Archiv und das Add-on wird nicht mehr gefragt.
    aioclient_mock.clear_requests()
    assert (await _ws(hass_ws_client, hass, **frage))["result"]["spur"] == teile


async def test_spur_nach_dem_lauf_ins_archiv(
    hass: HomeAssistant, zwei: MockConfigEntry, aioclient_mock: AiohttpClientMocker
) -> None:
    aioclient_mock.get(f"{URL}/api/robots", json=ROBOTER)
    aioclient_mock.get(f"{URL}/api/map/path", json=SPUR)
    archiv = zwei.runtime_data.roboter[DID].archiv
    assert archiv.bei_lauf is not None
    archiv.bei_lauf(5000.0)
    await hass.async_block_till_done(wait_background_tasks=True)
    assert [t["art"] for t in archiv.wege["5000"]["spur"]] == ["saugen", "wischen"]


async def test_zweiter_lauf_bekommt_nur_seine_spur(
    hass: HomeAssistant,
    zwei: MockConfigEntry,
    hass_ws_client: WebSocketGenerator,
    aioclient_mock: AiohttpClientMocker,
) -> None:
    """Erst saugen, dann wischen: Das Add-on hängt die zweite Spur an die erste."""
    saugen = {"type": "sweep", "points": [[0, 0], [1000, 0], [1000, 500]]}
    rueckweg = {"type": "sweep", "points": [*saugen["points"], [0, 500]]}
    wischen = {"type": "mop", "points": [[0, 0], [0, 900]]}
    archiv = zwei.runtime_data.roboter[DID].archiv
    archiv.laeufe = [{"start": 1000.0}, {"start": 5000.0}]
    aioclient_mock.get(f"{URL}/api/robots", json=ROBOTER)
    aioclient_mock.get(f"{URL}/api/gallery", json={"history_maps": []})
    spur = f"{URL}/api/map/path"
    aioclient_mock.get(spur, json={**SPUR, "segments": [saugen]})
    archiv.bei_lauf(1000.0)
    await hass.async_block_till_done(wait_background_tasks=True)

    # Nichts gesammelt und das Add-on kennt nur die alte Spur: kein falscher Weg.
    frage = {"type": "mova_cockpit/fahrweg", "sauger": VACUUM, "start": 5000.0}
    hass.states.async_set(VACUUM, "docked")
    assert (await _ws(hass_ws_client, hass, **frage))["error"]["code"] == "not_found"

    aioclient_mock.clear_requests()
    aioclient_mock.get(f"{URL}/api/robots", json=ROBOTER)
    aioclient_mock.get(spur, json={**SPUR, "segments": [rueckweg, wischen]})
    r = (await _ws(hass_ws_client, hass, **frage))["result"]
    assert r["spur"] == [{"art": "wischen", "punkte": [0, 0, 0, 900]}]
    assert r["art"] == "wischen"
    assert archiv.daten["wege_art"] == {"1000": "saugen", "5000": "wischen"}
    # Die Steuerung fragt nach dem ganzen Auftrag: Saugen und Wischen zusammen.
    r = (await _ws(hass_ws_client, hass, **frage, auftrag=True))["result"]
    assert [t["art"] for t in r["spur"]] == ["saugen", "wischen"]
    assert (r["art"], r["seit"]) == ("beides", 1000.0)
    archiv.wege["5000"]["folgt"] = None  # nicht angehängt und über eine Stunde später: einzeln
    r = (await _ws(hass_ws_client, hass, **frage, auftrag=True))["result"]
    assert r["art"] == "wischen"
    assert "seit" not in r
    frage["start"] = 7777.0
    assert (await _ws(hass_ws_client, hass, **frage))["error"]["code"] == "not_found"


def test_gleicher_auftrag() -> None:
    saugen = {"start": 0.0, "minuten": 40}
    assert regeln.gleicher_auftrag(saugen, {"start": 45 * 60.0})
    assert not regeln.gleicher_auftrag(saugen, {"start": 80 * 60.0})


def test_art_und_rest_der_spur() -> None:
    saugen = {"art": "saugen", "punkte": [0, 0, 1000, 0]}
    kurz = {"art": "wischen", "punkte": [0, 0, 0, 50]}
    lang = {"art": "wischen", "punkte": [0, 0, 0, 900]}
    assert regeln.spur_art([saugen, kurz]) == "saugen"
    assert regeln.spur_art([saugen, lang]) == "beides"
    assert regeln.spur_art([]) is None
    assert regeln.spur_rest([saugen, lang], [lang]) == [saugen, lang]
    assert regeln.spur_rest([lang], [saugen, lang]) == [lang]


async def test_ohne_genaue_spur_bleiben_die_punkte(
    hass: HomeAssistant,
    zwei: MockConfigEntry,
    hass_ws_client: WebSocketGenerator,
    aioclient_mock: AiohttpClientMocker,
) -> None:
    zwei.runtime_data.roboter[DID].archiv.weg = [0, 0, 100, 100]
    altes_addon(aioclient_mock)
    r = (await _ws(hass_ws_client, hass, type="mova_cockpit/fahrweg", sauger=VACUUM))["result"]
    assert r["punkte"] == [0, 0, 100, 100]
    assert "spur" not in r


def test_verlaufskarte_zum_lauf() -> None:
    verlauf = [(0, 9900.0), (1, 4000.0), (2, 500.0)]
    assert verlauf_zu(1000.0, [1000.0, 9000.0], verlauf) == 1
    assert verlauf_zu(9000.0, [1000.0, 9000.0], verlauf) == 0
    assert verlauf_zu(9950.0, [9950.0], verlauf) is None


def test_fahrspur_und_ausduennen() -> None:
    assert fahrspur({"available": False}) is None
    assert fahrspur({"available": True, "segments": []}) is None
    lang = [{"art": "saugen", "punkte": [v for x in range(40000) for v in (x * 90, 0)]}]
    kurz = regeln.spur_ausduennen(lang)[0]["punkte"]
    assert len(kurz) <= 2 * regeln.WEG_MAX_PUNKTE
    assert kurz[:2] == [0, 0]
    assert kurz[-2:] == [39999 * 90, 0]
