"""Bibliothek für die HTTP-API des Add-ons MOVA Local; kennt Home Assistant nicht.

Das Add-on beantwortet seine API nur für Loopback, HA Core und den Ingress-Proxy. Aufrufe aus
Home Assistant heraus sind also erlaubt, Aufrufe aus dem Browser nicht. Mit der Adresse „demo“
liefert die Bibliothek für den Status Beispielwerte (Tests), Räume gibt es dann nicht.

Der Fork `hubelbubel/ha-mova-local` (ab 0.4.0) nennt seine Roboter unter GET /api/robots und
beantwortet jede Adresse mit `?robot=<Präfix>` für genau diesen (hier `fuer(praefix)`). Das
ursprüngliche Add-on kennt das nicht: Dort spricht die API nur für den ersten Roboter.

Raumeinstellungen und Reihenfolge (Add-on `rooms.py`, ab 0.3.13): Nach einer Änderung
lädt der Roboter seine Karte neu hoch; bis dahin liefert GET die gesendeten Werte und nennt
die Art unter `pending`.
"""

from __future__ import annotations

from dataclasses import dataclass
from typing import Any

import aiohttp

DEMO = "demo"
TIMEOUT = aiohttp.ClientTimeout(total=10)
TIMEOUT_KARTE = aiohttp.ClientTimeout(total=90)
"""Änderungen der Karte: Der Roboter antwortet langsam, vor einem Umbau sichert das Add-on."""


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


@dataclass(frozen=True)
class ApiRoboter:
    """Ein Roboter aus GET /api/robots (nur im Fork)."""

    praefix: str
    """Wert für `?robot=`, zugleich der Anfang seiner Entitätsnamen beim Anlegen."""
    name: str


@dataclass(frozen=True)
class Antwort:
    """Antwort des Add-ons unverändert, für den Karteneditor."""

    status: int
    daten: Any


@dataclass(frozen=True)
class Fahrspur:
    """Genaue Spur der laufenden oder letzten Fahrt (GET /api/map/path)."""

    karte: str | None
    teile: list[dict[str, Any]]
    """[{"art": "saugen" | "wischen" | "beides", "punkte": [x0, y0, x1, y1, …]}] in mm."""
    folgt: float | None = None
    """Start des Laufs, an dessen Spur das Add-on diese angehängt hat (setzt das Archiv)."""


SPUR_ARTEN = {"sweep": "saugen", "mop": "wischen", "sweep_and_mop": "beides"}


def fahrspur(data: Any) -> Fahrspur | None:
    """Liest die Antwort von GET /api/map/path; None, wenn es keine Spur gibt."""
    if not isinstance(data, dict) or not data.get("available"):
        return None
    teile = []
    for teil in data.get("segments") or []:
        punkte = [round(v) for punkt in teil["points"] for v in punkt[:2]]
        if len(punkte) >= 4:
            teile.append({"art": SPUR_ARTEN.get(teil["type"], "saugen"), "punkte": punkte})
    karte = data.get("map_id")
    return Fahrspur(None if karte is None else str(karte), teile) if teile else None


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

    def __init__(
        self, url: str, session: aiohttp.ClientSession | None, praefix: str | None = None
    ) -> None:
        self.url = url.rstrip("/")
        self._session = session
        self.praefix = praefix
        """Roboter, für den diese Instanz spricht; None: der erste des Add-ons."""

    def fuer(self, praefix: str | None) -> AddonApi:
        """Dieselbe API, aber für einen bestimmten Roboter."""
        return AddonApi(self.url, self._session, praefix)

    def _params(self, **mehr: str) -> dict[str, str]:
        return {**mehr, **({"robot": self.praefix} if self.praefix else {})}

    @property
    def demo(self) -> bool:
        return self.url == DEMO

    async def _get(self, path: str) -> Any:
        if self._session is None:
            raise AddonFehler("keine HTTP-Sitzung")
        try:
            async with self._session.get(
                self.url + path, params=self._params(), timeout=TIMEOUT
            ) as resp:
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
            async with self._session.post(
                self.url + path, params=self._params(), json=body, timeout=TIMEOUT
            ) as resp:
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

    async def async_roh(
        self,
        methode: str,
        path: str,
        body: dict[str, Any] | None = None,
        **parameter: str,
    ) -> Antwort:
        """Eine Anfrage, deren Antwort samt Status unverändert zurückkommt."""
        if self._session is None or self.demo:
            raise AddonFehler("keine HTTP-Sitzung")
        try:
            async with self._session.request(
                methode,
                self.url + path,
                params=self._params(**parameter),
                json=body,
                timeout=TIMEOUT if body is None else TIMEOUT_KARTE,
            ) as resp:
                try:
                    daten = await resp.json(content_type=None)
                except ValueError:
                    daten = None
                return Antwort(resp.status, daten)
        except aiohttp.ClientError as err:
            raise AddonFehler(f"{type(err).__name__}: {err}") from err
        except TimeoutError as err:
            raise AddonFehler("keine Antwort") from err

    async def async_roboter(self) -> list[ApiRoboter] | None:
        """Alle Roboter; None beim ursprünglichen Add-on, das die Adresse nicht kennt."""
        if self.demo:
            return None
        antwort = await self.fuer(None).async_roh("GET", "/api/robots")
        if antwort.status in (403, 404):
            return None
        liste = antwort.daten.get("robots") if isinstance(antwort.daten, dict) else None
        if antwort.status != 200 or not isinstance(liste, list):
            raise AddonFehler("unerwartete Antwort auf /api/robots")
        return [ApiRoboter(str(r["robot"]), str(r.get("name") or r["robot"])) for r in liste]

    async def async_fahrspur(self, verlauf: int | None = None) -> Fahrspur | None:
        """Spur der laufenden oder letzten Fahrt, mit `verlauf` die einer früheren."""
        parameter = {} if verlauf is None else {"history": str(verlauf)}
        antwort = await self.async_roh("GET", "/api/map/path", None, **parameter)
        try:
            return fahrspur(antwort.daten) if antwort.status == 200 else None
        except (KeyError, TypeError, ValueError) as err:
            raise AddonFehler("unerwartete Antwort auf /api/map/path") from err

    async def async_verlauf(self) -> list[tuple[int, float]]:
        """(Nummer, Zeit) der früheren Fahrten, deren Spur der Roboter noch hat."""
        antwort = await self.async_roh("GET", "/api/gallery")
        liste = antwort.daten.get("history_maps") if isinstance(antwort.daten, dict) else None
        return [(h["n"], float(h["time"])) for h in liste or [] if h.get("path") and h.get("time")]

    async def async_raeume(self) -> RaumDaten:
        """Räume mit Einstellungen und Reihenfolge des Roboters."""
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
