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


async def async_fahrweg(
    hass: HomeAssistant, daten: MovaDaten, did: str, start: float | None, ab: int
) -> dict[str, Any] | None:
    """Antwort für `mova_cockpit/fahrweg`; `spur` fehlt, wenn es nur die Punkte gibt."""
    archiv = daten.roboter[did].archiv
    weg = archiv.fahrweg(start, ab)
    if weg is None or weg.get("spur") or (start is None and not weg["aktiv"]):
        return weg
    spur: Fahrspur | None = None
    try:
        if (api := await _api(hass, daten, did)) is not None:
            if start is None:
                spur = await api.async_fahrspur()
            else:
                starts = [lauf["start"] for lauf in archiv.laeufe]
                n = verlauf_zu(start, starts, await api.async_verlauf())
                spur = await api.async_fahrspur(n) if n is not None else None
    except AddonFehler as err:
        _LOGGER.debug("Fahrspur nicht lesbar: %s", err)
    if spur is None:
        return weg
    if start is not None:
        archiv.spur_merken(start, spur)
    return {**weg, "karte": weg["karte"] or spur.karte, "spur": spur.teile}


async def async_spur_sichern(hass: HomeAssistant, daten: MovaDaten, did: str, start: float) -> None:
    """Nach einer Reinigung: ihre genaue Spur ins Archiv, solange das Add-on sie noch hat."""
    try:
        api = await _api(hass, daten, did)
        spur = await api.async_fahrspur() if api is not None else None
    except AddonFehler as err:
        _LOGGER.debug("Fahrspur nicht lesbar: %s", err)
        return
    if spur is not None:
        daten.roboter[did].archiv.spur_merken(start, spur)
