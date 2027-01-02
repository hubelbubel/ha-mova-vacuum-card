"""Fahrweg für die Oberfläche: die genaue Spur des Add-ons, sonst die selbst gesammelten Punkte.

Der Fork des Add-ons (ab 0.4.0) gibt die Spur heraus, die der Roboter selbst meldet, mit der Art
(saugen, wischen, beides). Nach jeder Reinigung holt die Integration sie einmal und legt sie im
Archiv zum Lauf. Ältere Läufe ohne genaue Spur werden mit den Verlaufskarten des Roboters
verglichen. Ohne diese Adressen bleibt es beim Weg aus `vacuum_position` (`archiv.py`).
"""

from __future__ import annotations

import logging
from typing import Any

from homeassistant.core import HomeAssistant

from .archiv import Archiv
from .geraet import AddonApi, AddonFehler, Fahrspur
from .roboter import MovaDaten
from .zuordnung import async_api_fuer

_LOGGER = logging.getLogger(__name__)

VERLAUF_MAX_S = 12 * 3600
"""Sekunden: So lange nach dem Start eines Laufs kann seine Verlaufskarte entstanden sein."""


async def _api(hass: HomeAssistant, daten: MovaDaten, did: str) -> AddonApi | None:
    return (await async_api_fuer(hass, daten, did))[1]


def verlauf_zu(start: float, starts: list[float], verlauf: list[tuple[int, float]]) -> int | None:
    """Nummer der Verlaufskarte zum Lauf mit diesem Start.

    Die Karte entsteht am Ende: Es ist die erste nach dem Start und vor dem nächsten Lauf.
    """
    ende = min([s for s in starts if s > start + 1], default=start + VERLAUF_MAX_S)
    ende = min(ende, start + VERLAUF_MAX_S)
    passend = [(zeit, n) for n, zeit in verlauf if start < zeit <= ende]
    return min(passend)[1] if passend else None


async def _spur_zum_lauf(
    api: AddonApi, archiv: Archiv, start: float, *, live: bool
) -> Fahrspur | None:
    """Spur eines fertigen Laufs: `live` aus der letzten Fahrt, sonst von seiner Verlaufskarte.

    Merkt sie im Archiv. Die letzte Fahrt kann schon eine andere sein oder den Lauf davor
    enthalten; `eigene_spur` lässt nur übrig, was zu diesem Lauf gehört.
    """
    quelle = "live"
    spur = await api.async_fahrspur() if live else None
    eigene = archiv.eigene_spur(start, spur) if spur is not None else None
    if eigene is None:
        quelle = "verlauf"
        starts = [lauf["start"] for lauf in archiv.laeufe]
        n = verlauf_zu(start, starts, await api.async_verlauf())
        spur = await api.async_fahrspur(n) if n is not None else None
        eigene = archiv.eigene_spur(start, spur) if spur is not None else None
    archiv.letzte_spur = {"start": start, "quelle": quelle if eigene else None}
    if eigene is not None:
        archiv.spur_merken(start, eigene)
    return eigene


async def async_fahrweg(
    hass: HomeAssistant, daten: MovaDaten, did: str, start: float | None, ab: int
) -> dict[str, Any] | None:
    """Antwort für `mova_cockpit/fahrweg`; `spur` fehlt, wenn es nur die Punkte gibt."""
    roboter = daten.roboter[did]
    archiv = roboter.archiv
    weg = archiv.fahrweg(start, ab)
    if start is None:
        if weg is None or not weg["aktiv"]:
            return weg
    elif weg is None:
        # Nichts gesammelt: Kennt das Archiv den Lauf, hat das Add-on seine Spur vielleicht noch.
        if not any(round(lauf["start"]) == round(start) for lauf in archiv.laeufe):
            return None
    elif weg.get("spur"):
        return weg
    spur: Fahrspur | None = None
    try:
        if (api := await _api(hass, daten, did)) is not None:
            if start is None:
                spur = await api.async_fahrspur()
            else:
                sauger = hass.states.get(roboter.info.vacuum)
                steht = sauger is not None and sauger.state in ("docked", "idle")
                letzter = round(archiv.laeufe[-1]["start"]) == round(start)
                spur = await _spur_zum_lauf(api, archiv, start, live=steht and letzter)
    except AddonFehler as err:
        _LOGGER.debug("Fahrspur nicht lesbar: %s", err)
        if start is not None:
            archiv.letzte_spur = {"start": start, "fehler": str(err)}
    if spur is None:
        return weg
    if start is not None:
        return archiv.fahrweg(start, ab) or weg
    assert weg is not None
    return {**weg, "karte": weg["karte"] or spur.karte, "spur": spur.teile}


async def async_auftrag_weg(
    hass: HomeAssistant, daten: MovaDaten, did: str, start: float
) -> dict[str, Any] | None:
    """Weg des Laufs; war es das Wischen nach dem Saugen, kommt das Saugen davor dazu.

    Im Verlauf bleiben es zwei Läufe, die Karte in der Steuerung zeigt den ganzen Auftrag.
    `seit` ist dann der Start des Saugens.
    """
    weg = await async_fahrweg(hass, daten, did, start, 0)
    if weg is None or weg.get("art") != "wischen":
        return weg
    davor = daten.roboter[did].archiv.lauf_davor(start)
    erster = await async_fahrweg(hass, daten, did, davor, 0) if davor is not None else None
    if erster is None or erster.get("art") != "saugen":
        return weg
    if None not in (erster["karte"], weg["karte"]) and erster["karte"] != weg["karte"]:
        return weg
    return {**weg, "spur": [*erster["spur"], *weg["spur"]], "art": "beides", "seit": davor}


async def async_spur_sichern(hass: HomeAssistant, daten: MovaDaten, did: str, start: float) -> None:
    """Nach einer Reinigung: ihre genaue Spur ins Archiv, solange das Add-on sie noch hat."""
    archiv = daten.roboter[did].archiv
    try:
        if (api := await _api(hass, daten, did)) is not None:
            await _spur_zum_lauf(api, archiv, start, live=True)
    except AddonFehler as err:
        _LOGGER.debug("Fahrspur nicht lesbar: %s", err)
        archiv.letzte_spur = {"start": start, "fehler": str(err)}
