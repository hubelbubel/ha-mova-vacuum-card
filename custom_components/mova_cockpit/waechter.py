"""Benachrichtigungen: beobachtet die Entitäten des Add-ons und meldet, was der Nutzer gewählt hat.

Jede Meldung kommt einmal beim Übergang in den Zustand (fertig, fällig, leer …), nicht beim
Start von Home Assistant und nicht wiederholt, solange der Zustand bleibt.
"""

from __future__ import annotations

from datetime import datetime, timedelta
import logging
from typing import Any

from homeassistant.components.vacuum import DOMAIN as VACUUM, SERVICE_PAUSE, SERVICE_STOP
from homeassistant.const import (
    ENTITY_MATCH_ALL,
    EVENT_CALL_SERVICE,
    STATE_PAUSED,
    STATE_UNAVAILABLE,
    STATE_UNKNOWN,
)
from homeassistant.core import CALLBACK_TYPE, Event, EventStateChangedData, HomeAssistant, callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers.event import async_call_later, async_track_state_change_event
from homeassistant.helpers.target import TargetSelection, async_extract_referenced_entity_ids
from homeassistant.helpers.translation import async_get_translations
from homeassistant.util import dt as dt_util

from . import regeln
from .const import CONF_EREIGNISSE, CONF_ZIELE, DOMAIN
from .planer import Planer

_LOGGER = logging.getLogger(__name__)

OFFLINE_NACH = timedelta(minutes=10)
PAUSE_NACH = timedelta(minutes=5)
"""So lange darf der Sauger ungeplant pausieren, bevor eine Meldung kommt."""
PAUSE_BEFEHL = timedelta(seconds=60)
"""Beginnt die Pause so kurz nach einem Pause-Befehl aus Home Assistant, ist sie gewollt."""
UNBEKANNT = (None, STATE_UNAVAILABLE, STATE_UNKNOWN)

# Station: welcher Sensor zu welchem Thema gehört (gleiches Thema ersetzt die Meldung am Handy).
THEMA = {
    "clean_water_tank_status": "frischwasser",
    "low_water_warning": "frischwasser",
    "dirty_water_tank_status": "schmutzwasser",
    "detergent_status": "reinigungsmittel",
    "dust_bag_status": "staubbeutel",
}
PREFIX = {
    "clean_water_tank_status": "clean_water_tank_",
    "dirty_water_tank_status": "dirty_water_tank_",
    "detergent_status": "detergent_",
    "dust_bag_status": "dust_bag_",
    "low_water_warning": "",
}


class Waechter:
    """Meldungen eines Eintrags (eines Saugers)."""

    def __init__(
        self,
        hass: HomeAssistant,
        name: str,
        planer: Planer,
        options: dict[str, Any],
    ) -> None:
        self.hass = hass
        self.name = name
        self.planer = planer
        self.ziele: list[str] = list(options.get(CONF_ZIELE, []))
        self.ereignisse = set(options.get(CONF_EREIGNISSE, regeln.STANDARD_EREIGNISSE))
        self._weg: list[CALLBACK_TYPE] = []
        self._offline: CALLBACK_TYPE | None = None
        self._letzter_start = 0.0
        self._bekannt: str | None = None  # letzter Zustand des Saugers außer „nicht verfügbar“
        self._pause_seit: datetime | None = None
        self._pause_offen = False  # Pause ist ungeplant und noch nicht gemeldet
        self._pause_timer: CALLBACK_TYPE | None = None
        self._pause_befehl: datetime | None = None

    @property
    def pause_stand(self) -> dict[str, Any]:
        """Für die Diagnose: laufende Pause, ob ihre Meldung noch aussteht, letzter Befehl."""
        return {
            "seit": self._pause_seit.isoformat() if self._pause_seit else None,
            "meldung_offen": self._pause_offen,
            "letzter_befehl": self._pause_befehl.isoformat() if self._pause_befehl else None,
        }

    @property
    def aktiv(self) -> bool:
        return bool(self.ziele) and bool(self.ereignisse)

    @callback
    def async_start(self) -> None:
        if not self.aktiv:
            return
        p = self.planer
        ids: dict[str, str] = {p.vacuum: "sauger"}

        def merken(domain: str, suffix: str, art: str) -> None:
            entity_id = p.entitaet(domain, suffix) or (
                f"{domain}.{regeln.namensteil(p.vacuum)}_{suffix}"
            )
            ids[entity_id] = art

        merken("binary_sensor", "problem", "problem")
        merken("sensor", "cleaning_history", "verlauf")
        for teil, sensor in regeln.TEILE:
            merken("sensor", sensor, f"teil:{teil}")
        for sensor in regeln.STATION:
            merken("sensor", sensor, f"station:{sensor}")
        self._ids = ids
        if verlauf := next((e for e, a in ids.items() if a == "verlauf"), None):
            state = self.hass.states.get(verlauf)
            lauf = regeln.letzter_lauf(state.attributes) if state else None
            self._letzter_start = lauf.start if lauf else 0.0
        if (state := self.hass.states.get(p.vacuum)) and state.state not in UNBEKANNT:
            self._bekannt = state.state
            if state.state == STATE_PAUSED:
                self._pause_seit = state.last_changed
        self._weg.append(async_track_state_change_event(self.hass, list(ids), self._geaendert))
        self._weg.append(self.hass.bus.async_listen(EVENT_CALL_SERVICE, self._befehl))

    @callback
    def async_stop(self) -> None:
        for weg in self._weg:
            weg()
        self._weg.clear()
        if self._offline:
            self._offline()
            self._offline = None
        self._pause_abbrechen()

    @callback
    def _geaendert(self, event: Event[EventStateChangedData]) -> None:
        alt, neu = event.data["old_state"], event.data["new_state"]
        if neu is None:
            return
        art = self._ids.get(event.data["entity_id"], "")
        a = alt.state if alt else None
        if art == "sauger":
            self._sauger(a, neu.state)
            self._pause(neu.state)
        elif art == "problem":
            if (
                a == "off"
                and neu.state == "on"
                and neu.attributes.get("type") in ("error", "warning")
            ):
                code = str(neu.attributes.get("code") or "")
                self._senden("fehler", "fehler", "fehler", {"problem": code})
        elif art == "verlauf":
            if a in UNBEKANNT or neu.state in UNBEKANNT or a == neu.state:
                return
            lauf = regeln.letzter_lauf(neu.attributes)
            if lauf is None or lauf.start <= self._letzter_start:
                return
            self._letzter_start = lauf.start
            self._senden(
                "fertig",
                "fertig" if lauf.fertig else "abgebrochen",
                "fertig",
                {
                    "flaeche": str(lauf.flaeche if lauf.flaeche is not None else "–"),
                    "minuten": str(lauf.minuten if lauf.minuten is not None else "–"),
                },
            )
        elif art.startswith("teil:"):
            if regeln.wartung_faellig(a, neu.state):
                teil = art.removeprefix("teil:")
                prozent = regeln.prozent(neu.state) or 0
                self._senden(
                    "wartung",
                    "wartung",
                    f"wartung_{teil}",
                    {"teil": teil, "prozent": f"{prozent:.0f}"},
                )
        elif art.startswith("station:"):
            sensor = art.removeprefix("station:")
            if regeln.station_problem(sensor, a, neu.state):
                code = PREFIX[sensor] + neu.state
                self._senden("station", "station", THEMA[sensor], {"problem": code})

    def _sauger(self, alt: str | None, neu: str) -> None:
        if neu == STATE_UNAVAILABLE and alt not in UNBEKANNT and self._offline is None:

            @callback
            def immer_noch(_: datetime) -> None:
                self._offline = None
                state = self.hass.states.get(self.planer.vacuum)
                if state is None or state.state == STATE_UNAVAILABLE:
                    minuten = str(int(OFFLINE_NACH.total_seconds() // 60))
                    self._senden("offline", "offline", "offline", {"minuten": minuten})

            self._offline = async_call_later(self.hass, OFFLINE_NACH, immer_noch)
        elif neu != STATE_UNAVAILABLE and self._offline:
            self._offline()
            self._offline = None

    @callback
    def _befehl(self, event: Event[Any]) -> None:
        """Pause oder Stopp aus Home Assistant (Karte, App, Automation) für diesen Sauger."""
        if event.data.get("domain") != VACUUM or event.data.get("service") not in (
            SERVICE_PAUSE,
            SERVICE_STOP,
        ):
            return
        ziel = TargetSelection(event.data.get("service_data") or {})
        gemeint = async_extract_referenced_entity_ids(self.hass, ziel)
        sauger = gemeint.referenced | gemeint.indirectly_referenced
        if ENTITY_MATCH_ALL not in ziel.entity_ids and self.planer.vacuum not in sauger:
            return
        self._pause_befehl = dt_util.utcnow()
        if self._pause_seit:
            # Wer jetzt noch auf Pause drückt, weiß Bescheid.
            self._pause_abbrechen()

    def _pause(self, neu: str) -> None:
        """Ungeplante Pause: Der Sauger pausiert, ohne dass Home Assistant es befohlen hat.

        Eine Unterbrechung der Verbindung beendet die Pause nicht; ist ihre Zeit dabei
        abgelaufen, kommt die Meldung, sobald der Sauger wieder da ist und noch pausiert.
        """
        if neu in UNBEKANNT:
            return
        vorher, self._bekannt = self._bekannt, neu
        if neu != STATE_PAUSED:
            self._pause_abbrechen()
            self._pause_seit = None
            return
        jetzt = dt_util.utcnow()
        if self._pause_seit is None:
            self._pause_seit = jetzt
            befohlen = self._pause_befehl and jetzt - self._pause_befehl <= PAUSE_BEFEHL
            # Ohne früheren Zustand (Start von Home Assistant) ist offen, wer pausiert hat.
            if befohlen or vorher is None:
                return
            self._pause_offen = True
            self._pause_timer = async_call_later(self.hass, PAUSE_NACH, self._pause_vorbei)
        elif self._pause_offen and self._pause_timer is None:
            self._pause_melden()

    @callback
    def _pause_vorbei(self, _: datetime) -> None:
        self._pause_timer = None
        state = self.hass.states.get(self.planer.vacuum)
        if state and state.state == STATE_PAUSED:
            self._pause_melden()

    def _pause_melden(self) -> None:
        self._pause_offen = False
        problem = self.hass.states.get(
            next((e for e, art in self._ids.items() if art == "problem"), "")
        )
        if (
            "fehler" in self.ereignisse
            and problem
            and problem.state == "on"
            and problem.attributes.get("type") in ("error", "warning")
        ):
            return  # schon als Fehler gemeldet
        seit = self._pause_seit or dt_util.utcnow()
        minuten = int((dt_util.utcnow() - seit).total_seconds() // 60)
        self._senden("pause", "pause", "pause", {"minuten": str(minuten)})

    @callback
    def _pause_abbrechen(self) -> None:
        self._pause_offen = False
        if self._pause_timer:
            self._pause_timer()
            self._pause_timer = None

    async def async_plan(self, art: str, plan: dict[str, Any]) -> None:
        """Meldung zu einem geplanten Lauf (gestartet, übersprungen, verpasst)."""
        await self.async_senden("plan", f"plan_{art}", "plan", {"auftrag": "", "_plan": plan})

    @callback
    def _senden(self, ereignis: str, art: str, thema: str, werte: dict[str, Any]) -> None:
        self.hass.async_create_task(self.async_senden(ereignis, art, thema, werte))

    async def async_senden(
        self, ereignis: str, art: str, thema: str, werte: dict[str, Any]
    ) -> None:
        if not self.aktiv or ereignis not in self.ereignisse:
            return
        texte = await Texte.async_laden(self.hass)
        werte = dict(werte)
        if plan := werte.pop("_plan", None):
            werte["auftrag"] = texte.auftrag(plan)
        for key in ("problem",):
            if key in werte:
                werte[key] = texte.option("problem", werte[key])
        if "teil" in werte:
            werte["teil"] = texte.option("teil", werte["teil"])
        werte["name"] = self.name
        titel = texte.text(f"meldung_{art}_titel", werte)
        text = texte.text(f"meldung_{art}", werte)
        for ziel in self.ziele:
            dienst = ziel.removeprefix("notify.")
            daten: dict[str, Any] = {"title": titel, "message": text}
            if dienst.startswith("mobile_app_"):
                daten["data"] = {"tag": f"{DOMAIN}_{regeln.namensteil(self.planer.vacuum)}_{thema}"}
            try:
                await self.hass.services.async_call("notify", dienst, daten, blocking=True)
            except HomeAssistantError as err:
                _LOGGER.warning("Meldung an notify.%s fehlgeschlagen: %s", dienst, err)


class Texte:
    """Übersetzte Texte der Meldungen (aus strings.json, Sprache von Home Assistant)."""

    def __init__(self, meldungen: dict[str, str], optionen: dict[str, str]) -> None:
        self._m = meldungen
        self._o = optionen

    @classmethod
    async def async_laden(cls, hass: HomeAssistant) -> Texte:
        sprache = hass.config.language
        m = await async_get_translations(hass, sprache, "exceptions", {DOMAIN})
        o = await async_get_translations(hass, sprache, "selector", {DOMAIN})
        return cls(m, o)

    def text(self, key: str, werte: dict[str, Any]) -> str:
        vorlage = self._m.get(f"component.{DOMAIN}.exceptions.{key}.message", key)
        try:
            return vorlage.format(**werte)
        except (KeyError, IndexError, ValueError):
            return vorlage

    def option(self, selector: str, key: str) -> str:
        return self._o.get(
            f"component.{DOMAIN}.selector.{selector}.options.{key}", regeln.menschlich(key)
        )

    def auftrag(self, a: dict[str, Any]) -> str:
        """Kurze Beschreibung: Name des Favoriten, sonst Räume, Zonen, Punkt oder alles."""
        if a.get("name"):
            return str(a["name"])
        ziel = a.get("ziel", "alles")
        if ziel == "raeume":
            namen = a.get("raumnamen") or []
            if namen:
                return ", ".join(namen)
            anzahl = len(a.get("raeume", []))
            if anzahl == 1:
                return self.text("beschreibung_raum", {})
            return self.text("beschreibung_raeume", {"anzahl": anzahl})
        if ziel == "zonen":
            anzahl = len(a.get("zonen", []))
            if anzahl == 1:
                return self.text("beschreibung_zone", {})
            return self.text("beschreibung_zonen", {"anzahl": anzahl})
        return self.option("ziel", ziel)
