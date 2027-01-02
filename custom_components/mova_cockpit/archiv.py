"""Archiv eines Roboters: alle Reinigungen (nicht nur die letzten 20 des Add-ons) und Teilewechsel.

Das Add-on hält im Verlauf nur die letzten Reinigungen und sagt nicht, welche Räume dabei fertig
wurden. Die Integration übernimmt deshalb jeden neuen Eintrag ins eigene Archiv und hängt die
Räume an, die die Karte während der Reinigung als erledigt gemeldet hat. Wird ein Verbrauchsteil
zurückgesetzt, merkt sie sich das Datum. Die Seitenleiste liest alles über
`mova_cockpit/archiv`.

Das ursprüngliche Add-on gibt den Fahrweg des Roboters nicht heraus, nur seine Position
(`vacuum_position` der Kartenkamera, etwa alle 2 s neu). Während einer Reinigung sammelt
das Archiv diese Positionen und hängt sie wie die Räume an den Lauf, der danach im Verlauf
erscheint. Die Wege liegen in einem eigenen Speicher (`mova_cockpit.<did>.wege`, die letzten
`MAX_WEGE`), damit das Archiv klein bleibt.
Der Fork ab 0.4.0 kennt die genaue Spur: `spur.py` holt sie nach dem Lauf und legt sie dazu.
"""

from __future__ import annotations

from collections.abc import Callable
import logging
from typing import Any

from homeassistant.const import STATE_UNAVAILABLE, STATE_UNKNOWN
from homeassistant.core import CALLBACK_TYPE, Event, EventStateChangedData, HomeAssistant, callback
from homeassistant.helpers.event import async_track_state_change_event
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from . import regeln
from .const import ALT_DOMAIN, DOMAIN
from .geraet import Fahrspur
from .planer import Planer

_LOGGER = logging.getLogger(__name__)

STORE_VERSION = 1
MAX_LAEUFE = 5000
MAX_WECHSEL = 20
"""Gemerkte Wechsel je Teil."""
SPEICHERN_NACH = 10.0
"""Sekunden: Änderungen werden gesammelt gespeichert."""
MAX_WEGE = 60
"""Gemerkte Fahrwege (die jüngsten Läufe)."""
WEG_VERFALL = 12 * 3600
"""Sekunden: Ein offener Weg, der so alt ist, gehört zu keinem Lauf mehr und wird verworfen."""


class Archiv:
    """Läufe, Raumnamen und Teilewechsel eines Roboters."""

    def __init__(
        self, hass: HomeAssistant, did: str, planer: Planer, alt: str | None = None
    ) -> None:
        """`alt`: Eintrag der Vorgänger-Integration, aus dem beim ersten Start übernommen wird."""
        self.hass = hass
        self.planer = planer
        self._store: Store[dict[str, Any]] = Store(hass, STORE_VERSION, f"{DOMAIN}.{did}.archiv")
        self._wege_store: Store[dict[str, Any]] = Store(hass, STORE_VERSION, f"{DOMAIN}.{did}.wege")
        self.wege: dict[str, dict[str, Any]] = {}
        """Fahrwege fertiger Läufe: Start (ganze Sekunden als Text) → {karte, punkte}."""
        self.weg: list[int] = []
        """Weg der laufenden Reinigung, flach [x0, y0, x1, y1, …]."""
        self.weg_karte: str | None = None
        self.weg_fassung = 0
        """Steigt, wenn der laufende Weg neu beginnt oder ausgedünnt wird."""
        self._weg_seit = 0.0
        self.weg_wartet = False
        """Nach einem übernommenen Lauf: erst wieder sammeln, wenn der Sauger nicht mehr fährt."""
        self.bei_lauf: Callable[[float], None] | None = None
        """Wird mit dem Start aufgerufen, wenn eine eben beendete Reinigung im Verlauf steht."""
        self.letzte_spur: dict[str, Any] | None = None
        """Für die Diagnose: woher die zuletzt geholte Spur kam oder warum es keine gibt."""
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
        return {
            "laeufe": self.laeufe,
            "wechsel": self.wechsel,
            "raumnamen": self.raumnamen,
            "wege": sorted(float(k) for k in self.wege),
            "wege_art": {k: art for k, w in self.wege.items() if (art := w.get("art"))},
        }

    def fahrweg(self, start: float | None = None, ab: int = 0) -> dict[str, Any] | None:
        """Weg eines Laufs (`start`) oder der laufenden Reinigung, Punkte ab dem Punkt `ab`."""
        spur = art = None
        if start is not None:
            weg = self.wege.get(_schluessel(start))
            if weg is None:
                return None
            spur, art = weg.get("spur"), weg.get("art")
            punkte, karte, aktiv, fassung = weg["punkte"], weg.get("karte"), False, 0
        else:
            punkte, karte, fassung = self.weg, self.weg_karte, self.weg_fassung
            aktiv = bool(punkte) and not self.weg_wartet
        ab = max(0, ab)
        antwort = {
            "karte": karte,
            "punkte": punkte[2 * ab :],
            "anzahl": len(punkte) // 2,
            "fassung": fassung,
            "aktiv": aktiv,
        }
        return {**antwort, "spur": spur, "art": art} if spur else antwort

    def eigene_spur(self, start: float, spur: Fahrspur) -> Fahrspur | None:
        """Nur der Teil der Spur, der zu diesem Lauf gehört; None, wenn nichts übrig bleibt."""
        teile = regeln.spur_ausduennen(spur.teile)
        davor = [lauf["start"] for lauf in self.laeufe if lauf["start"] < start - 1]
        vorige = self.wege.get(_schluessel(max(davor)), {}).get("spur") if davor else None
        rest = regeln.spur_rest(teile, vorige or [])
        folgt = max(davor) if len(rest) < len(teile) else None
        return Fahrspur(spur.karte, rest, folgt) if rest else None

    def lauf_davor(self, start: float) -> float | None:
        """Start des Laufs davor, wenn beide zum selben Auftrag gehören."""
        lauf = next((x for x in self.laeufe if round(x["start"]) == round(start)), None)
        davor = [x for x in self.laeufe if x["start"] < start - 1]
        if lauf is None or not davor:
            return None
        voriger = max(davor, key=lambda x: x["start"])
        folgt = self.wege.get(_schluessel(start), {}).get("folgt")
        if folgt == voriger["start"] or regeln.gleicher_auftrag(voriger, lauf):
            return float(voriger["start"])
        return None

    @callback
    def spur_merken(self, start: float, spur: Fahrspur) -> None:
        """Genaue Spur zu einem Lauf (aus `eigene_spur`); sie ersetzt die gesammelten Punkte.

        Die Karte bleibt die der gesammelten Punkte: MOVA Local 0.4.0 nannte bei der Spur einen
        Sitzungszähler des Roboters statt der Karte.
        """
        schluessel = _schluessel(start)
        self.wege[schluessel] = {
            "karte": self.wege.get(schluessel, {}).get("karte") or spur.karte,
            "karte_gilt": True,
            "punkte": [],
            "spur": spur.teile,
            "art": regeln.spur_art(spur.teile),
            "folgt": spur.folgt,
        }
        self._wege_kuerzen()
        self._wege_speichern()

    def _wege_kuerzen(self) -> None:
        for alt in sorted(self.wege, key=float)[:-MAX_WEGE]:
            del self.wege[alt]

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
        wege = await self._wege_store.async_load() or {}
        self.wege = {
            # Bis 1.5.0 stand bei der genauen Spur ein Sitzungszähler statt der Karte.
            k: {**w, "karte": None} if w.get("spur") and not w.get("karte_gilt") else w
            for k, w in wege.get("wege", {}).items()
        }
        for w in self.wege.values():
            if w.get("spur") and "art" not in w:  # bis 1.6.0 nicht gespeichert
                w["art"] = regeln.spur_art(w["spur"])
        offen = wege.get("offen") or {}
        self.weg = list(offen.get("punkte", []))
        self.weg_karte = offen.get("karte")
        self._weg_seit = float(offen.get("seit", 0.0))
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
        await self._wege_store.async_save(self._wege_inhalt())

    async def async_entfernen(self) -> None:
        await self._store.async_remove()
        await self._wege_store.async_remove()

    def _inhalt(self) -> dict[str, Any]:
        daten = {k: v for k, v in self.daten.items() if k != "wege"}
        return {**daten, "offene_raeume": sorted(self._raeume)}

    def _wege_inhalt(self) -> dict[str, Any]:
        return {
            "wege": self.wege,
            "offen": {"punkte": self.weg, "karte": self.weg_karte, "seit": self._weg_seit},
        }

    @callback
    def _speichern(self) -> None:
        self._store.async_delay_save(self._inhalt, SPEICHERN_NACH)

    @callback
    def _wege_speichern(self) -> None:
        self._wege_store.async_delay_save(self._wege_inhalt, SPEICHERN_NACH)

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
            if self._weg_sammeln(neu.attributes):
                self._wege_speichern()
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

    def _weg_sammeln(self, attributes: Any) -> bool:
        """Position des Saugers an den laufenden Weg hängen; True, wenn er sich geändert hat."""
        sauger = self.hass.states.get(self.planer.vacuum)
        if sauger is None or sauger.state not in regeln.WEG_FAHRT:
            self.weg_wartet = False
            return False
        if self.weg_wartet and sauger.state == "cleaning" and regeln.an_station(attributes):
            # „Erst saugen, dann wischen“: Zwischen den zwei Läufen wäscht der Roboter in der
            # Station die Mopps, der Zustand bleibt „cleaning“. Ab hier beginnt der zweite Lauf.
            self.weg_wartet = False
        if self.weg_wartet:
            return False
        punkt = regeln.weg_punkt(attributes.get("vacuum_position"))
        if punkt is None:
            return False
        jetzt = dt_util.utcnow().timestamp()
        karte = attributes.get("map_id")
        karte = None if karte is None else str(karte)
        if self.weg and (jetzt - self._weg_seit > WEG_VERFALL or karte != self.weg_karte):
            self.weg = []
        if not self.weg:
            self._weg_seit = jetzt
            self.weg_karte = karte
            self.weg_fassung += 1
        ergebnis = regeln.weg_anhaengen(self.weg, punkt)
        if ergebnis == 2:
            self.weg_fassung += 1
        return ergebnis > 0

    def _weg_abgeben(self, start: float) -> None:
        """Den gesammelten Weg dem Lauf mit diesem Start geben und neu beginnen."""
        if len(self.weg) >= 4:
            self.wege[_schluessel(start)] = {"karte": self.weg_karte, "punkte": self.weg}
            self._wege_kuerzen()
        self.weg = []
        self.weg_fassung += 1
        sauger = self.hass.states.get(self.planer.vacuum)
        self.weg_wartet = sauger is not None and sauger.state in regeln.WEG_FAHRT
        self._wege_speichern()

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
        if self.weg:
            self._weg_abgeben(neu[-1]["start"])
        self.laeufe.extend(neu)
        self.laeufe.sort(key=lambda lauf: lauf["start"])
        del self.laeufe[:-MAX_LAEUFE]
        # Auch ohne gesammelte Punkte: Die genaue Spur kennt das Add-on trotzdem.
        if self.bei_lauf is not None:
            self.bei_lauf(neu[-1]["start"])
        return True


def _schluessel(start: float) -> str:
    """Schlüssel eines Laufs im Speicher der Wege: Start in ganzen Sekunden."""
    return str(round(start))
