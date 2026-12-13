"""Archiv eines Roboters: alle Reinigungen (nicht nur die letzten 20 des Add-ons) und Teilewechsel.

Das Add-on hält im Verlauf nur die letzten Reinigungen und sagt nicht, welche Räume dabei fertig
wurden. Die Integration übernimmt deshalb jeden neuen Eintrag ins eigene Archiv und hängt die
Räume an, die die Karte während der Reinigung als erledigt gemeldet hat. Wird ein Verbrauchsteil
zurückgesetzt, merkt sie sich das Datum. Die Seitenleiste liest alles über
`mova/archiv`.
"""

from __future__ import annotations

import logging
from typing import Any

from homeassistant.const import STATE_UNAVAILABLE, STATE_UNKNOWN
from homeassistant.core import CALLBACK_TYPE, Event, EventStateChangedData, HomeAssistant, callback
from homeassistant.helpers.event import async_track_state_change_event
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from . import regeln
from .const import ALT_DOMAIN, DOMAIN
from .planer import Planer

_LOGGER = logging.getLogger(__name__)

STORE_VERSION = 1
MAX_LAEUFE = 5000
MAX_WECHSEL = 20
"""Gemerkte Wechsel je Teil."""
SPEICHERN_NACH = 10.0
"""Sekunden: Änderungen werden gesammelt gespeichert."""


class Archiv:
    """Läufe, Raumnamen und Teilewechsel eines Roboters."""

    def __init__(
        self, hass: HomeAssistant, did: str, planer: Planer, alt: str | None = None
    ) -> None:
        """`alt`: Eintrag der Vorgänger-Integration, aus dem beim ersten Start übernommen wird."""
        self.hass = hass
        self.planer = planer
        self._store: Store[dict[str, Any]] = Store(hass, STORE_VERSION, f"{DOMAIN}.{did}.archiv")
        self._alt = alt
        self.laeufe: list[dict[str, Any]] = []
        self.wechsel: dict[str, list[str]] = {}
        self.raumnamen: dict[str, str] = {}
        self._raeume: set[int] = set()
        """Erledigte Segmente seit dem letzten übernommenen Lauf."""
        self._warten = False
        """Nach einem übernommenen Lauf: Räume erst wieder sammeln, wenn die Karte keine meldet."""
        self._ids: dict[str, str] = {}
        self._weg: list[CALLBACK_TYPE] = []

    @property
    def daten(self) -> dict[str, Any]:
        return {"laeufe": self.laeufe, "wechsel": self.wechsel, "raumnamen": self.raumnamen}

    async def async_laden(self) -> None:
        daten = await self._store.async_load()
        if daten is None and self._alt:
            alt: Store[dict[str, Any]] = Store(
                self.hass, STORE_VERSION, f"{ALT_DOMAIN}.{self._alt}.archiv"
            )
            daten = await alt.async_load()
            if daten:
                _LOGGER.info("Archiv aus MOVA Vacuum Card übernommen")
        daten = daten or {}
        self.laeufe = list(daten.get("laeufe", []))
        self.wechsel = {k: list(v) for k, v in daten.get("wechsel", {}).items()}
        self.raumnamen = dict(daten.get("raumnamen", {}))
        self._raeume = set(daten.get("offene_raeume", []))
        ids = {
            self._finden("sensor", "cleaning_history"): "verlauf",
            self._finden("camera", "map"): "karte",
        }
        for teil, sensor in regeln.TEILE:
            ids[self._finden("sensor", sensor)] = f"teil:{teil}"
        self._ids = ids
        for entity_id, art in ids.items():
            if (state := self.hass.states.get(entity_id)) is None:
                continue
            if art == "verlauf":
                self._uebernehmen(state.attributes)
            elif art == "karte":
                self._karte(state.attributes)
        self._weg.append(async_track_state_change_event(self.hass, list(ids), self._geaendert))
        self._speichern()

    def _finden(self, domain: str, suffix: str) -> str:
        """Entität des Add-ons, auch wenn es sie (noch) nicht gibt: dann der übliche Name."""
        direkt = f"{domain}.{regeln.namensteil(self.planer.vacuum)}_{suffix}"
        return self.planer.entitaet(domain, suffix) or direkt

    @callback
    def async_stop(self) -> None:
        for weg in self._weg:
            weg()
        self._weg.clear()

    async def async_sichern(self) -> None:
        """Sofort speichern (beim Entladen)."""
        await self._store.async_save(self._inhalt())

    async def async_entfernen(self) -> None:
        await self._store.async_remove()

    def _inhalt(self) -> dict[str, Any]:
        return {**self.daten, "offene_raeume": sorted(self._raeume)}

    @callback
    def _speichern(self) -> None:
        self._store.async_delay_save(self._inhalt, SPEICHERN_NACH)

    @callback
    def _geaendert(self, event: Event[EventStateChangedData]) -> None:
        neu = event.data["new_state"]
        if neu is None or neu.state in (STATE_UNAVAILABLE, STATE_UNKNOWN):
            return
        art = self._ids.get(event.data["entity_id"], "")
        if art == "verlauf":
            if self._uebernehmen(neu.attributes):
                self._speichern()
        elif art == "karte":
            if self._karte(neu.attributes):
                self._speichern()
        elif art.startswith("teil:"):
            alt = event.data["old_state"]
            if regeln.gewechselt(alt.state if alt else None, neu.state):
                teil = art.removeprefix("teil:")
                liste = self.wechsel.setdefault(teil, [])
                liste.append(dt_util.utcnow().isoformat(timespec="seconds"))
                del liste[:-MAX_WECHSEL]
                _LOGGER.debug("%s gewechselt", teil)
                self._speichern()

    def _karte(self, attributes: Any) -> bool:
        """Erledigte Räume und Raumnamen aus der Karte; True, wenn sich etwas geändert hat."""
        geaendert = False
        namen = regeln.raumnamen(attributes.get("rooms"))
        if namen and any(self.raumnamen.get(k) != v for k, v in namen.items()):
            self.raumnamen.update(namen)
            geaendert = True
        erledigt = regeln.raum_ids(attributes.get("completed_segments"))
        if self._warten:
            # Ist der Auftrag noch offen, wenn der Verlauf kommt, gehören die Räume zum alten Lauf.
            self._warten = bool(erledigt)
            return geaendert
        if not erledigt <= self._raeume:
            self._raeume |= erledigt
            geaendert = True
        return geaendert

    def _uebernehmen(self, attributes: Any) -> bool:
        """Neue Läufe aus dem Verlauf übernehmen; True, wenn welche dazukamen.

        Der jüngste neue Lauf bekommt die seit dem letzten Lauf gesammelten Räume.
        """
        bekannt = {lauf["start"] for lauf in self.laeufe}
        neu = [lauf for lauf in regeln.archiv_laeufe(attributes) if lauf["start"] not in bekannt]
        if not neu:
            return False
        if self._raeume:
            neu[-1]["raeume"] = sorted(self._raeume)
            self._raeume = set()
            self._warten = True
        self.laeufe.extend(neu)
        self.laeufe.sort(key=lambda lauf: lauf["start"])
        del self.laeufe[:-MAX_LAEUFE]
        return True
