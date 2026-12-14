"""Bibliothek für die HTTP-API des Add-ons MOVA Local; kennt Home Assistant nicht.

Das Add-on beantwortet seine API nur für Loopback, HA Core und den Ingress-Proxy. Aufrufe aus
Home Assistant heraus sind also erlaubt, Aufrufe aus dem Browser nicht. Mit der Adresse „demo“
liefert die Bibliothek für den Status Beispielwerte (Tests), Räume gibt es dann nicht.

Raumeinstellungen und Reihenfolge (Add-on `rooms.py`, ab 0.3.13): Die API spricht bei mehreren
Robotern (`extra_robots`) nur für den ersten. Nach einer Änderung lädt der Roboter seine Karte
neu hoch; bis dahin liefert GET die gesendeten Werte und nennt die Art unter `pending`.
"""

from __future__ import annotations

from dataclasses import dataclass
from typing import Any

import aiohttp

DEMO = "demo"
TIMEOUT = aiohttp.ClientTimeout(total=10)


class AddonFehler(Exception):
    """Das Add-on antwortet nicht oder unerwartet."""


class AddonAbgelehnt(AddonFehler):
    """Das Add-on hat eine Änderung abgelehnt (400, 404, 409) oder der Roboter (502)."""

    def __init__(self, status: int, fehler: str) -> None:
        super().__init__(f"{status}: {fehler}")
        self.status = status
        self.fehler = fehler

    @property
    def raumweise_aus(self) -> bool:
        """409, weil „raumweise Einstellungen“ (Customized Cleaning) am Roboter aus ist."""
        return self.status == 409 and "customised cleaning" in self.fehler


@dataclass(frozen=True)
class AddonStatus:
    """Antwort von GET /api/state."""

    roboter_online: bool
    firmware: str | None
    einrichtungsmodus: bool


@dataclass(frozen=True)
class Raum:
    """Ein sichtbarer Raum mit seinen Einstellungen (None: der Roboter kennt keinen Wert)."""

    id: int
    name: str
    reihenfolge: int | None
    """Platz in der Reihenfolge, ab 1."""
    art: int | None
    """0 saugen, 1 wischen, 2 saugen und wischen."""
    saugkraft: int | None
    """0 leise, 1 standard, 2 stark, 3 turbo."""
    wasser: int | None
    """Stufe 1 bis 3; None bei einem anderen Rohwert (siehe `wasser_roh`)."""
    wasser_roh: int | None
    durchgaenge: int | None


@dataclass(frozen=True)
class RaumDaten:
    """Antwort von GET /api/rooms."""

    karte: bool
    """False, solange der Roboter keine Karte hochgeladen hat."""
    raumweise: bool | None
    """Customized Cleaning am Roboter; None, wenn unbekannt."""
    reihenfolge: list[int]
    ausstehend: list[str]
    """Änderungen, die der Roboter noch nicht mit einer neuen Karte bestätigt hat."""
    raeume: list[Raum]


def _zahl(wert: Any) -> int | None:
    return wert if type(wert) is int else None


def raum_daten(data: Any) -> RaumDaten:
    """Liest die Antwort von GET /api/rooms; versteckte Räume fallen weg."""
    if not isinstance(data, dict) or "rooms" not in data:
        raise AddonFehler("unerwartete Antwort auf /api/rooms")
    raeume = []
    for r in data.get("rooms") or []:
        if not isinstance(r, dict) or r.get("hidden") or type(r.get("id")) is not int:
            continue
        raeume.append(
            Raum(
                id=r["id"],
                name=str(r.get("name") or f"Raum {r['id']}"),
                reihenfolge=_zahl(r.get("order")),
                art=_zahl(r.get("mode")),
                saugkraft=_zahl(r.get("suction")),
                wasser=_zahl(r.get("water_level")),
                wasser_roh=_zahl(r.get("water")),
                durchgaenge=_zahl(r.get("times")),
            )
        )
    custom = data.get("customized_cleaning")
    return RaumDaten(
        karte=bool(data.get("map")),
        raumweise=custom if isinstance(custom, bool) else None,
        reihenfolge=[i for i in data.get("order") or [] if type(i) is int],
        ausstehend=[str(k) for k in data.get("pending") or []],
        raeume=raeume,
    )


class AddonApi:
    """Zugriff auf eine Instanz des Add-ons."""

    def __init__(self, url: str, session: aiohttp.ClientSession | None) -> None:
        self.url = url.rstrip("/")
        self._session = session

    @property
    def demo(self) -> bool:
        return self.url == DEMO

    async def _get(self, path: str) -> Any:
        if self._session is None:
            raise AddonFehler("keine HTTP-Sitzung")
        try:
            async with self._session.get(self.url + path, timeout=TIMEOUT) as resp:
                if resp.status == 403:
                    raise AddonFehler("Zugriff verweigert (nur HA Core und Loopback erlaubt)")
                resp.raise_for_status()
                return await resp.json(content_type=None)
        except (aiohttp.ClientError, TimeoutError, ValueError) as err:
            raise AddonFehler(f"{type(err).__name__}: {err}") from err

    async def _post(self, path: str, body: dict[str, Any]) -> Any:
        if self._session is None or self.demo:
            raise AddonFehler("keine HTTP-Sitzung")
        try:
            async with self._session.post(self.url + path, json=body, timeout=TIMEOUT) as resp:
                if resp.status == 403:
                    raise AddonFehler("Zugriff verweigert (nur HA Core und Loopback erlaubt)")
                try:
                    data = await resp.json(content_type=None)
                except ValueError:
                    data = None
                if resp.status in (400, 404, 409, 502):
                    fehler = data.get("error") if isinstance(data, dict) else None
                    raise AddonAbgelehnt(resp.status, str(fehler or "abgelehnt"))
                resp.raise_for_status()
                if not isinstance(data, dict) or data.get("ok") is not True:
                    raise AddonFehler(f"unerwartete Antwort auf {path}")
                return data
        except aiohttp.ClientError as err:
            raise AddonFehler(f"{type(err).__name__}: {err}") from err
        except TimeoutError as err:
            raise AddonFehler("keine Antwort") from err

    async def async_raeume(self) -> RaumDaten:
        """Räume mit Einstellungen und Reihenfolge des ersten Roboters."""
        if self.demo:
            raise AddonFehler("Räume gibt es nicht mit der Adresse demo")
        return raum_daten(await self._get("/api/rooms"))

    async def async_raum_einstellen(
        self,
        raum: int,
        *,
        art: int | None = None,
        saugkraft: int | None = None,
        wasser: int | None = None,
        durchgaenge: int | None = None,
    ) -> None:
        """Setzt Werte eines Raums; die übrigen Räume behalten ihre. Braucht Customized Cleaning."""
        body: dict[str, Any] = {"room": raum}
        for key, wert in (
            ("mode", art),
            ("suction", saugkraft),
            ("water", wasser),
            ("times", durchgaenge),
        ):
            if wert is not None:
                body[key] = wert
        if len(body) < 2:
            raise ValueError("kein Wert zum Setzen")
        await self._post("/api/rooms/settings", body)

    async def async_reihenfolge(self, raeume: list[int]) -> None:
        """Diese Räume zuerst, in dieser Reihenfolge; die übrigen danach wie bisher."""
        await self._post("/api/rooms/order", {"order": raeume})

    async def async_reihenfolge_zuruecksetzen(self) -> None:
        await self._post("/api/rooms/order/clear", {})

    async def async_status(self) -> AddonStatus:
        if self.demo:
            return AddonStatus(roboter_online=True, firmware="4.3.9", einrichtungsmodus=False)
        data = await self._get("/api/state")
        if not isinstance(data, dict) or "online" not in data:
            raise AddonFehler("unerwartete Antwort auf /api/state")
        firmware = data.get("firmware")
        return AddonStatus(
            roboter_online=bool(data["online"]),
            firmware=firmware if isinstance(firmware, str) else None,
            einrichtungsmodus=bool(data.get("setup_mode")),
        )
