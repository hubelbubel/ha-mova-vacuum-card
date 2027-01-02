"""Favoriten und geplante Läufe eines Roboters: speichern, zeitlich auslösen, ausführen.

Gespeichert wird im Speicher von Home Assistant (`.storage/mova.<did>`), damit geplante Läufe
einen Neustart überstehen. Ausgeführt wird über die Entitäten des Add-ons: erst
die Einstellungen setzen, dann den Befehl an den Sauger.
"""

from __future__ import annotations

import asyncio
from collections.abc import Awaitable, Callable
from datetime import datetime, timedelta
import logging
from typing import Any
import uuid

from homeassistant.core import CALLBACK_TYPE, Event, EventStateChangedData, HomeAssistant, callback
from homeassistant.exceptions import HomeAssistantError, ServiceValidationError
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.event import (
    async_track_point_in_utc_time,
    async_track_state_change_event,
)
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from . import regeln
from .const import ALT_DOMAIN, DOMAIN

_LOGGER = logging.getLogger(__name__)

STORE_VERSION = 1
VERSPAETET = timedelta(minutes=15)
"""Ein Lauf, den HA (etwa wegen Neustart) um höchstens so viel verpasst hat, startet noch."""
WARTEN_AUF_ROBOTER = timedelta(minutes=10)
"""So lange wartet ein fälliger Lauf, wenn der Sauger nicht erreichbar ist (etwa nach Neustart)."""
PAUSE_NACH_EINSTELLUNG = 1.0
"""Sekunden zwischen dem Setzen der Einstellungen und dem Start."""

type Melder = Callable[[str, dict[str, str]], Awaitable[None]]


def fehler(key: str, **placeholders: str) -> ServiceValidationError:
    return ServiceValidationError(
        translation_domain=DOMAIN,
        translation_key=key,
        translation_placeholders=placeholders or None,
    )


class Planer:
    """Favoriten und Pläne eines Roboters."""

    def __init__(self, hass: HomeAssistant, did: str, vacuum: str, alt: str | None = None) -> None:
        """`alt`: Eintrag der Vorgänger-Integration, aus dem beim ersten Start übernommen wird."""
        self.hass = hass
        self.vacuum = vacuum
        self._store: Store[dict[str, Any]] = Store(hass, STORE_VERSION, f"{DOMAIN}.{did}")
        self._alt = alt
        self.favoriten: list[dict[str, Any]] = []
        self.plaene: list[dict[str, Any]] = []
        self._timer: dict[str, CALLBACK_TYPE] = {}
        self._hoerer: list[CALLBACK_TYPE] = []
        self._melden: Melder | None = None

    # Speicher und Hörer

    async def async_laden(self, melden: Melder | None = None) -> None:
        self._melden = melden
        daten = await self._store.async_load()
        if daten is None and self._alt:
            alt: Store[dict[str, Any]] = Store(
                self.hass, STORE_VERSION, f"{ALT_DOMAIN}.{self._alt}"
            )
            daten = await alt.async_load()
            if daten:
                _LOGGER.info("Favoriten und Pläne aus MOVA Vacuum Card übernommen")
        daten = daten or {}
        self.favoriten = list(daten.get("favoriten", []))
        self.plaene = list(daten.get("plaene", []))
        jetzt = dt_util.utcnow()
        for plan in list(self.plaene):
            zeit = dt_util.parse_datetime(plan["zeit"])
            if zeit is None or zeit < jetzt - VERSPAETET:
                _LOGGER.warning("Geplanter Lauf %s wurde verpasst und entfällt", plan.get("zeit"))
                self.plaene.remove(plan)
                await self._meldung("verpasst", plan)
                continue
            self._stellen(plan, max(zeit, jetzt))
        self._sortieren()
        await self._sichern()

    @callback
    def async_entladen(self) -> None:
        for unsub in self._timer.values():
            unsub()
        self._timer.clear()

    async def async_entfernen(self) -> None:
        await self._store.async_remove()

    @callback
    def async_hoeren(self, hoerer: CALLBACK_TYPE) -> CALLBACK_TYPE:
        """Hörer bei jeder Änderung (für die Sensoren)."""
        self._hoerer.append(hoerer)

        def weg() -> None:
            self._hoerer.remove(hoerer)

        return weg

    async def _sichern(self) -> None:
        await self._store.async_save({"favoriten": self.favoriten, "plaene": self.plaene})
        for hoerer in list(self._hoerer):
            hoerer()

    def _sortieren(self) -> None:
        self.plaene.sort(key=lambda p: str(p["zeit"]))

    # Favoriten

    async def async_favorit_speichern(self, name: str, daten: dict[str, Any]) -> dict[str, Any]:
        name = self._pruefen(regeln.name_ok, name)
        auftrag = self._pruefen(regeln.auftrag, daten)
        vorhanden = next(
            (f for f in self.favoriten if f["name"].casefold() == name.casefold()), None
        )
        if vorhanden is None and len(self.favoriten) >= regeln.MAX_FAVORITEN:
            raise fehler("zu_viele_favoriten", max=str(regeln.MAX_FAVORITEN))
        favorit = {"id": vorhanden["id"] if vorhanden else uuid.uuid4().hex[:8], "name": name}
        favorit.update(auftrag)
        if vorhanden:
            self.favoriten[self.favoriten.index(vorhanden)] = favorit
        else:
            self.favoriten.append(favorit)
        await self._sichern()
        return favorit

    async def async_favorit_loeschen(self, favorit_id: str) -> None:
        favorit = self.favorit(favorit_id)
        self.favoriten.remove(favorit)
        await self._sichern()

    def favorit(self, favorit_id: str) -> dict[str, Any]:
        for f in self.favoriten:
            if f["id"] == favorit_id:
                return f
        raise fehler("favorit_fehlt")

    # Pläne

    async def async_planen(
        self, zeit: datetime, daten: dict[str, Any], name: str | None = None
    ) -> dict[str, Any]:
        auftrag = self._pruefen(regeln.auftrag, daten)
        zeit = dt_util.as_utc(
            zeit if zeit.tzinfo else zeit.replace(tzinfo=dt_util.get_default_time_zone())
        ).replace(microsecond=0)
        if zeit <= dt_util.utcnow():
            raise fehler("zeit_vorbei")
        if len(self.plaene) >= regeln.MAX_PLAENE:
            raise fehler("zu_viele_plaene", max=str(regeln.MAX_PLAENE))
        plan: dict[str, Any] = {"id": uuid.uuid4().hex[:8], "zeit": zeit.isoformat()}
        if name:
            plan["name"] = name
        plan.update(auftrag)
        self.plaene.append(plan)
        self._sortieren()
        self._stellen(plan, zeit)
        await self._sichern()
        return plan

    async def async_plan_loeschen(self, plan_id: str) -> None:
        plan = next((p for p in self.plaene if p["id"] == plan_id), None)
        if plan is None:
            raise fehler("plan_fehlt")
        self.plaene.remove(plan)
        if unsub := self._timer.pop(plan_id, None):
            unsub()
        await self._sichern()

    def _stellen(self, plan: dict[str, Any], zeit: datetime) -> None:
        plan_id = plan["id"]

        async def faellig(_: datetime) -> None:
            self._timer.pop(plan_id, None)
            if plan not in self.plaene:
                return
            if self._erreichbar():
                await self._starten(plan)
            else:
                self._warten(plan)

        self._timer[plan_id] = async_track_point_in_utc_time(self.hass, faellig, zeit)

    def _erreichbar(self) -> bool:
        state = self.hass.states.get(self.vacuum)
        return state is not None and state.state not in regeln.NICHT_ERREICHBAR

    def _warten(self, plan: dict[str, Any]) -> None:
        """Fälliger Lauf, Sauger nicht erreichbar: starten, sobald er da ist, höchstens
        `WARTEN_AUF_ROBOTER` lang. Nach einem Neustart meldet das Add-on die Roboter erst nach
        einigen Sekunden. Der Plan bleibt so lange in der Liste und im Speicher."""
        plan_id = plan["id"]
        _LOGGER.info("Geplanter Lauf wartet, bis %s erreichbar ist", self.vacuum)
        abmelden: list[CALLBACK_TYPE] = []

        def beenden() -> None:
            for unsub in abmelden:
                unsub()
            abmelden.clear()

        async def geaendert(event: Event[EventStateChangedData]) -> None:
            neu = event.data["new_state"]
            if neu is None or neu.state in regeln.NICHT_ERREICHBAR:
                return
            if self._timer.pop(plan_id, None) is beenden:
                beenden()
                await self._starten(plan)

        async def zu_spaet(_: datetime) -> None:
            if self._timer.pop(plan_id, None) is beenden:
                beenden()
                await self._starten(plan)

        abmelden.append(async_track_state_change_event(self.hass, [self.vacuum], geaendert))
        abmelden.append(
            async_track_point_in_utc_time(
                self.hass, zu_spaet, dt_util.utcnow() + WARTEN_AUF_ROBOTER
            )
        )
        self._timer[plan_id] = beenden

    async def _starten(self, plan: dict[str, Any]) -> None:
        """Plan aus der Liste nehmen und ausführen; Meldung gestartet oder übersprungen."""
        if plan not in self.plaene:
            return
        self.plaene.remove(plan)
        await self._sichern()
        try:
            await self.async_ausfuehren(plan)
        except HomeAssistantError as err:
            _LOGGER.warning("Geplanter Lauf nicht gestartet: %s", err)
            await self._meldung("uebersprungen", plan)
        else:
            await self._meldung("gestartet", plan)

    async def _meldung(self, art: str, plan: dict[str, Any]) -> None:
        if self._melden:
            await self._melden(art, plan)

    # Ausführen

    async def async_ausfuehren(self, daten: dict[str, Any]) -> None:
        auftrag = self._pruefen(regeln.auftrag, daten)
        state = self.hass.states.get(self.vacuum)
        if state is None or state.state in regeln.BESCHAEFTIGT:
            raise HomeAssistantError(
                translation_domain=DOMAIN,
                translation_key="sauger_beschaeftigt",
                translation_placeholders={"state": state.state if state else "–"},
            )
        if await self._einstellen(auftrag.get("einstellungen", {})):
            await asyncio.sleep(PAUSE_NACH_EINSTELLUNG)
        dienst, daten_sauger = regeln.befehl(self.vacuum, auftrag)
        await self.hass.services.async_call("vacuum", dienst, daten_sauger, blocking=True)

    async def _einstellen(self, einstellungen: dict[str, str]) -> bool:
        """Setzt die Einstellungen des Auftrags; True, wenn sich etwas geändert hat."""
        geaendert = False
        for key, domain in regeln.EINSTELLUNGEN:
            if (wert := einstellungen.get(key)) is None:
                continue
            entity_id = self.entitaet(domain, key)
            state = self.hass.states.get(entity_id) if entity_id else None
            if state is None or state.state in ("unavailable", "unknown") or state.state == wert:
                continue
            try:
                if domain == "switch":
                    dienst = "turn_on" if wert == "on" else "turn_off"
                    await self.hass.services.async_call(
                        "switch", dienst, {"entity_id": entity_id}, blocking=True
                    )
                elif domain == "number":
                    if float(state.state) == float(wert):
                        continue
                    await self.hass.services.async_call(
                        "number",
                        "set_value",
                        {"entity_id": entity_id, "value": float(wert)},
                        blocking=True,
                    )
                elif wert in (state.attributes.get("options") or []):
                    await self.hass.services.async_call(
                        "select",
                        "select_option",
                        {"entity_id": entity_id, "option": wert},
                        blocking=True,
                    )
                else:
                    continue
            except HomeAssistantError as err:
                _LOGGER.warning("%s konnte nicht gesetzt werden: %s", entity_id, err)
                continue
            geaendert = True
        return geaendert

    def entitaet(self, domain: str, suffix: str) -> str | None:
        """Entität des Add-ons zum Sauger: `<domain>.<P>_<suffix>`, sonst über das Gerät."""
        direkt = f"{domain}.{regeln.namensteil(self.vacuum)}_{suffix}"
        if self.hass.states.get(direkt) is not None:
            return direkt
        registry = er.async_get(self.hass)
        eintrag = registry.async_get(self.vacuum)
        if eintrag is None or eintrag.device_id is None:
            return None
        for e in er.async_entries_for_device(registry, eintrag.device_id):
            if e.domain == domain and e.entity_id.endswith(f"_{suffix}"):
                return e.entity_id
        return None

    @staticmethod
    def _pruefen[T](funktion: Callable[[Any], T], wert: Any) -> T:
        try:
            return funktion(wert)
        except regeln.AuftragFehler as err:
            raise fehler(err.key) from err
        except (TypeError, ValueError) as err:
            raise fehler("auftrag_ungueltig") from err
