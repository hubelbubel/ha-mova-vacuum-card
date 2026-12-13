"""Bibliothek für die HTTP-API des Add-ons MOVA Local; kennt Home Assistant nicht.

Das Add-on beantwortet seine API nur für Loopback, HA Core und den Ingress-Proxy. Aufrufe aus
Home Assistant heraus sind also erlaubt, Aufrufe aus dem Browser nicht. Mit der Adresse „demo“
liefert die Bibliothek Beispielwerte (Tests, Sandkasten).
"""

from __future__ import annotations

from dataclasses import dataclass
from typing import Any

import aiohttp

DEMO = "demo"
TIMEOUT = aiohttp.ClientTimeout(total=10)


class AddonFehler(Exception):
    """Das Add-on antwortet nicht oder unerwartet."""


@dataclass(frozen=True)
class AddonStatus:
    """Antwort von GET /api/state."""

    roboter_online: bool
    firmware: str | None
    einrichtungsmodus: bool


class AddonApi:
    """Zugriff auf eine Instanz des Add-ons (je Roboter eine)."""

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
