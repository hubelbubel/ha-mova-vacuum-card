"""Diagnose-Download: Antworten der Add-on-API (Status, Räume), alle Entitäten der Roboter und je
Roboter Favoriten, Pläne, Archiv und die Räume seiner Karte (für die Zuordnung, `raeume.py`)."""

from __future__ import annotations

from dataclasses import asdict
from itertools import zip_longest
from typing import Any

from homeassistant.core import HomeAssistant

from .const import ALT_DOMAIN, CONF_ZIELE, VERSION
from .diagnose import async_diagnose, geraete_entitaeten
from .raeume import api_roboter, karten_raeume
from .roboter import MovaConfigEntry, Roboter
from .zuordnung import zuordnen


async def async_get_config_entry_diagnostics(
    hass: HomeAssistant, entry: MovaConfigEntry
) -> dict[str, Any]:
    """Alles für Fragen zu Robotern, Karten und Add-on; Adresse und Handys sind geschwärzt."""

    async def raeume() -> dict[str, Any]:
        daten = entry.runtime_data
        if (api := await daten.api.async_roboter()) is not None:
            wer = zuordnen(hass, daten.roboter, api)
            je: dict[str, Any] = {}
            for kennung, r in daten.roboter.items():
                if praefix := wer.get(kennung):
                    je[r.info.name] = asdict(await daten.api.fuer(praefix).async_raeume())
            return {"api_roboter": [asdict(a) for a in api], "je_roboter": je}
        raum_daten = await daten.api.async_raeume()
        did = await api_roboter(hass, daten, raum_daten)
        return {**asdict(raum_daten), "fuer": daten.roboter[did].info.name if did else None}

    def quellen() -> list[str]:
        roboter = entry.runtime_data.roboter.values()
        # Die Sauger zuerst und dann abwechselnd, damit der Verlauf für jeden Roboter dabei ist
        je_roboter = [geraete_entitaeten(hass, r.info.device_id) for r in roboter]
        return [
            *(r.info.vacuum for r in roboter),
            *(e for reihe in zip_longest(*je_roboter) for e in reihe if e),
        ]

    return await async_diagnose(
        hass,
        entry,
        VERSION,
        {
            "api": lambda: entry.runtime_data.api.async_status(),  # noqa: PLW0108
            "raeume": raeume,
            "roboter": lambda: [_roboter(hass, r) for r in entry.runtime_data.roboter.values()],
            "umfeld": lambda: [
                {"domain": e.domain, "zustand": e.state, "grund": e.reason}
                for domain in ("mqtt", ALT_DOMAIN, "mova")
                for e in hass.config_entries.async_entries(domain)
            ],
        },
        quellen=quellen,
        protokoll=("mova", "mqtt"),
        geheim=(CONF_ZIELE,),
    )


def _roboter(hass: HomeAssistant, r: Roboter) -> dict[str, Any]:
    archiv = r.archiv
    return {
        **asdict(r.info),
        "karten_raeume": sorted(karten_raeume(hass, r)),
        "pause": r.waechter.pause_stand,
        "favoriten": r.planer.favoriten,
        "plaene": r.planer.plaene,
        "archiv": {
            "laeufe": len(archiv.laeufe),
            "letzte_laeufe": archiv.laeufe[-20:],
            "wechsel": archiv.wechsel,
            "raumnamen": archiv.raumnamen,
            "fahrwege": {
                start: {
                    "karte": w.get("karte"),
                    "punkte": len(w["punkte"]) // 2,
                    "genau": "spur" in w,
                    "art": w.get("art"),
                }
                for start, w in archiv.wege.items()
            },
            "letzte_spur": archiv.letzte_spur,
            "laufender_weg": {
                "wartet": archiv.weg_wartet,
                "karte": archiv.weg_karte,
                "anzahl": len(archiv.weg) // 2,
                "letzte_punkte": str(archiv.weg[-40:]),
            },
        },
    }
