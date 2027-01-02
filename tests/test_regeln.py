"""Regeln ohne Home Assistant: Aufträge, Befehle, wann eine Meldung fällig ist."""

from __future__ import annotations

import pytest

from custom_components.mova_cockpit import regeln


def test_auftrag_raeume() -> None:
    a = regeln.auftrag(
        {
            "ziel": "raeume",
            "raeume": [3, "1", 3],
            "raumnamen": ["Küche", "Flur"],
            "wiederholungen": 5,
            "einstellungen": {"cleaning_mode": "sweeping", "fremd": "x", "suction_level": ""},
        }
    )
    assert a == {
        "ziel": "raeume",
        "raeume": [3, 1],
        "raumnamen": ["Küche", "Flur"],
        "wiederholungen": 3,
        "einstellungen": {"cleaning_mode": "sweeping"},
    }
    assert regeln.befehl("vacuum.v", a) == (
        "send_command",
        {
            "entity_id": "vacuum.v",
            "command": "clean_segment",
            "params": {"segments": [3, 1], "repeats": 3},
        },
    )


def test_auftrag_zone_wird_sortiert_und_vergroessert() -> None:
    a = regeln.auftrag({"ziel": "zonen", "zonen": [[2000, 900, 1000, 950]]})
    assert a["zonen"] == [[1000, 825, 2000, 1025]]
    assert regeln.befehl("vacuum.v", a)[1]["command"] == "clean_zone"


def test_auftrag_punkt_und_alles() -> None:
    a = regeln.auftrag({"ziel": "punkt", "punkt": [1.4, 99999]})
    assert a["punkt"] == [1, 32767]
    assert regeln.befehl("vacuum.v", a)[1]["params"] == {"points": [[1, 32767]], "repeats": 1}
    assert regeln.befehl("vacuum.v", regeln.auftrag({})) == ("start", {"entity_id": "vacuum.v"})


@pytest.mark.parametrize(
    ("daten", "key"),
    [
        ({"ziel": "irgendwo"}, "ziel_ungueltig"),
        ({"ziel": "raeume"}, "raeume_fehlen"),
        ({"ziel": "zonen", "zonen": []}, "zonen_fehlen"),
        ({"ziel": "zonen", "zonen": [[0, 0, 500, 500]] * 11}, "zu_viele_zonen"),
        ({"ziel": "punkt"}, "punkt_fehlt"),
    ],
)
def test_auftrag_fehler(daten: dict[str, object], key: str) -> None:
    with pytest.raises(regeln.AuftragFehler) as err:
        regeln.auftrag(daten)
    assert err.value.key == key


def test_name() -> None:
    assert regeln.name_ok("  Flur   2×  ") == "Flur 2×"
    with pytest.raises(regeln.AuftragFehler):
        regeln.name_ok(" ")


def test_wartung_nur_beim_uebergang() -> None:
    assert regeln.wartung_faellig("6", "5")
    assert not regeln.wartung_faellig("5", "4")
    assert not regeln.wartung_faellig(None, "3")
    assert not regeln.wartung_faellig("unavailable", "3")
    assert not regeln.wartung_faellig("4", "100")


def test_station_nur_beim_uebergang() -> None:
    assert regeln.station_problem("clean_water_tank_status", "installed", "low_water")
    assert not regeln.station_problem("clean_water_tank_status", "low_water", "not_installed")
    assert not regeln.station_problem("clean_water_tank_status", None, "low_water")
    assert not regeln.station_problem("dust_bag_status", "installed", "installed")


def test_letzter_lauf() -> None:
    lauf = regeln.letzter_lauf(
        {
            "05-01 10:00": {"timestamp": 100.0, "cleaning_time": "30 min", "cleaned_area": "40 m²"},
            "05-02 10:00": {
                "timestamp": 200.0,
                "cleaning_time": "12 min",
                "cleaned_area": "9 m²",
                "completed": False,
            },
            "friendly_name": "Verlauf",
        }
    )
    assert lauf == regeln.Lauf(start=200.0, minuten=12, flaeche=9, fertig=False)
    assert regeln.letzter_lauf({}) is None


def test_wassermenge_im_auftrag() -> None:
    def wasser(wert: str) -> dict[str, str]:
        einstellungen = {"mop_pad_humidity": "moist", "wetness_level": wert}
        return regeln.auftrag({"einstellungen": einstellungen})["einstellungen"]

    assert wasser("18.0") == {"wetness_level": "18"}
    assert wasser("99") == {"wetness_level": "32"}
    with pytest.raises(ValueError):
        wasser("nass")
