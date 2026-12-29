#!/usr/bin/env python3
"""Vorschau der Seitenleiste ohne Home Assistant: Bilder für Handy und Tablet.

Die Daten kommen aus dem Simulator (dieselben Entitäten und dasselbe Kartenbild wie im Sandkasten),
Archiv und Langzeitstatistik aus der erfundenen Geschichte in `langzeit.py`. Die Seite
`dev/vorschau/` lädt die gebaute `mova.js` mit einer Attrappe von hass. Vorher `npm run build` im
Ordner frontend.

Aufruf (im Hauptordner, in der .venv):  python dev/screenshot.py /tmp/shots
"""

from __future__ import annotations

from datetime import UTC, datetime, timedelta
import functools
import http.server
import json
from pathlib import Path
import re
import shutil
import sys
import threading
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "dev"))
import karten_api  # noqa: E402
import kartenbild as kb  # noqa: E402
import langzeit  # noqa: E402
import simulator as sim  # noqa: E402


def _zustand(r: sim.Roboter, component: str, suffix: str) -> Any:
    if component == "vacuum":
        return r.vacuum
    if component == "select":
        return r.auswahl.get(suffix)
    if component == "switch":
        return "on" if r.schalter.get(suffix, suffix == "detergent_a") else "off"
    if component == "number":
        return r.zahlen.get(suffix)
    if component == "text":
        return r.texte.get(suffix)
    if component == "sensor":
        for teil, (_, key, _) in sim.TEILE.items():
            if teil in r.teile and suffix == f"{key}_left":
                return r.teile[teil][0]
            if teil in r.teile and suffix == f"{key}_time_left":
                return r.teile[teil][1]
        return r.sensoren.get(suffix)
    if component == "binary_sensor":
        return "off"
    return "unknown" if component == "button" else "idle"


FAVORITEN = [
    {
        "id": "f1",
        "name": "Küche nass",
        "ziel": "raeume",
        "raeume": [2],
        "raumnamen": ["Küche"],
        "wiederholungen": 2,
        "einstellungen": {"cleaning_mode": "mopping"},
    },
    {
        "id": "f2",
        "name": "Flur und Bad",
        "ziel": "raeume",
        "raeume": [3, 5],
        "raumnamen": ["Flur", "Bad"],
        "wiederholungen": 1,
    },
]


def daten() -> dict[str, Any]:
    """States, Registry und Archiv wie im Sandkasten (ohne Home Assistant)."""
    states: dict[str, Any] = {}
    entities: dict[str, Any] = {}
    archiv: dict[str, Any] = {}
    jetzt = datetime.now(UTC)
    for r in sim.ROBOTER:
        for topic, cfg in sim.configs(r).items():
            if cfg.get("enabled_by_default") is False:
                continue
            component = topic.split("/")[1]
            suffix = cfg["unique_id"].removeprefix(f"{sim.BASE}_{r.did}_")
            eid = cfg["default_entity_id"]
            value = _zustand(r, component, suffix)
            attrs: dict[str, Any] = {
                "friendly_name": r.name if component == "vacuum" else f"{r.name} {cfg['name']}"
            }
            for key in ("options", "min", "max", "step", "mode", "unit_of_measurement", "pattern"):
                if key in cfg:
                    attrs[key] = cfg[key]
            attrs |= r.attribute.get(suffix, {}) if component == "sensor" else {}
            if component == "camera" and suffix == "map":
                attrs |= {
                    "entity_picture": f"/karte/{r.did}.png",
                    "rooms": kb.raeume_attribut(r.wohnung),
                    "calibration_points": kb.kalibrierung(r.wohnung),
                    "vacuum_position": r.pose,
                    "charger_position": kb.station_mm(r.wohnung),
                    "map_id": 1,
                    "updated_at": 1,
                }
            states[eid] = {
                "entity_id": eid,
                "state": "unknown" if value is None else str(value),
                "attributes": attrs,
                "last_updated": jetzt.isoformat(),
            }
            entities[eid] = {
                "entity_id": eid,
                "device_id": r.did,
                "platform": "mqtt",
                "entity_category": cfg.get("entity_category"),
            }
        vacuum = f"vacuum.{r.p}"
        favoriten = FAVORITEN if r.reinigungsmittel else []
        fav = f"sensor.{r.p}_favoriten"
        states[fav] = {
            "entity_id": fav,
            "state": str(len(favoriten)),
            "attributes": {"sauger": vacuum, "favoriten": favoriten, "friendly_name": "Favoriten"},
        }
        plaene = (
            [{**FAVORITEN[0], "id": "p1", "zeit": (jetzt + timedelta(days=1)).isoformat()}]
            if r.reinigungsmittel
            else []
        )
        plan = f"sensor.{r.p}_nachster_geplanter_lauf"
        states[plan] = {
            "entity_id": plan,
            "state": plaene[0]["zeit"] if plaene else "unknown",
            "attributes": {"sauger": vacuum, "plaene": plaene, "friendly_name": "Nächster Lauf"},
        }
        tage = (40, 12) if r.reinigungsmittel else (75, 30)
        archiv[vacuum] = langzeit.archiv(
            r, langzeit.laeufe(r, jetzt.timestamp()), jetzt.timestamp()
        )
        archiv[vacuum]["wechsel"] = {
            "main_brush": [(jetzt - timedelta(days=tage[0])).isoformat()],
            "filter_cleaning": [(jetzt - timedelta(days=tage[1])).isoformat()],
            "mop_pad": [(jetzt - timedelta(days=tage[1] + 3)).isoformat()],
        }
    # Raumeinstellungen: Der Fork des Add-ons antwortet für jeden Roboter.
    stufe = {5: 1, 16: 2, 27: 3}
    raeume: dict[str, Any] = {
        f"vacuum.{r.p}": {
            "verfuegbar": True,
            "karte": True,
            "raumweise": False,
            "reihenfolge": r.reihenfolge,
            "ausstehend": [],
            "raeume": [
                {
                    "id": x.room_id,
                    "name": x.name,
                    "reihenfolge": r.reihenfolge.index(x.room_id) + 1,
                    "saugkraft": r.raum_werte[x.room_id][0],
                    "wasser": stufe.get(r.raum_werte[x.room_id][1]),
                    "wasser_roh": r.raum_werte[x.room_id][1],
                    "durchgaenge": r.raum_werte[x.room_id][2],
                    "art": r.raum_werte[x.room_id][3],
                }
                for x in r.wohnung.raeume
            ],
        }
        for r in sim.ROBOTER
    }
    statistik = langzeit.perioden_antworten(jetzt.timestamp())
    return {
        "states": states,
        "entities": entities,
        "archiv": archiv,
        "raeume": raeume,
        "statistik": statistik,
    }


# Wie in ha_sandbox.py: vorhandenes Chrome, sonst das der Cloud-Umgebung.
CHROME = (
    shutil.which("google-chrome")
    or shutil.which("chromium")
    or ("/opt/pw-browsers/chromium" if Path("/opt/pw-browsers/chromium").exists() else None)
)
E40 = "vacuum.mova_e40_ultra"
E30 = "vacuum.mova_e30_ultra"
HANDY, TABLET = (390, 844), (820, 1180)
# Name, Größe, Sauger, Reiter, dunkel, Element zum Hinrollen, Klicks
SHOTS: list[tuple[str, tuple[int, int], str, str, bool, str | None, list[str]]] = [
    ("vorschau-handy-steuerung", HANDY, E40, "steuerung", False, None, []),
    ("vorschau-tablet-steuerung", TABLET, E40, "steuerung", False, None, []),
    ("vorschau-tablet-steuerung-quer", (1180, 820), E40, "steuerung", False, None, []),
    ("vorschau-handy-karte", HANDY, E40, "karte", True, None, []),
    (
        "vorschau-handy-karte-bearbeiten",
        HANDY,
        E40,
        "karte",
        True,
        None,
        [
            "[data-key='modus'] button:nth-child(2)",
            ".panel .btn.gold",
            "[data-kind='no_mop']",
        ],
    ),
    ("vorschau-handy-karte-e30", HANDY, E30, "karte", False, None, []),
    ("vorschau-tablet-karte", TABLET, E40, "karte", True, None, []),
    ("vorschau-tablet-karte-quer", (1180, 820), E40, "karte", False, None, []),
    ("vorschau-handy-pflege", HANDY, E40, "pflege", False, None, []),
    ("vorschau-handy-pflege-2", HANDY, E40, "pflege", False, ".part[data-part='main_brush']", []),
    (
        "vorschau-handy-zuruecksetzen",
        HANDY,
        E40,
        "pflege",
        False,
        None,
        [".part[data-part='filter'] .reset"],
    ),
    ("vorschau-tablet-pflege", TABLET, E40, "pflege", False, None, []),
    ("vorschau-handy-einstellungen", HANDY, E40, "einstellungen", False, None, []),
    ("vorschau-handy-nicht-stoeren", HANDY, E40, "einstellungen", False, "[data-group='akku']", []),
    ("vorschau-tablet-einstellungen", TABLET, E40, "einstellungen", False, None, []),
    (
        "vorschau-handy-raeume",
        HANDY,
        E40,
        "einstellungen",
        False,
        None,
        ["[data-group='raeume'] .switch", "[data-room='2'] .room-main"],
    ),
    (
        "vorschau-handy-raeume-aus",
        HANDY,
        E40,
        "einstellungen",
        False,
        None,
        ["[data-room='5'] [data-move='up']"],
    ),
    ("vorschau-handy-raeume-e30", HANDY, E30, "einstellungen", False, None, []),
    (
        "vorschau-tablet-raeume",
        TABLET,
        E40,
        "einstellungen",
        False,
        None,
        ["[data-group='raeume'] .switch", "[data-room='1'] .room-main"],
    ),
    ("vorschau-handy-e30", HANDY, E30, "pflege", False, None, []),
    ("vorschau-handy-statistik", HANDY, E40, "statistik", False, "[data-group='verlauf']", []),
    (
        "vorschau-handy-statistik-monate",
        HANDY,
        E40,
        "statistik",
        False,
        "[data-part='vergleich']",
        [
            "[data-filter='zeitraum'] [data-value='month']",
            "[data-filter='kennzahl'] [data-value='minutes']",
        ],
    ),
    (
        "vorschau-handy-statistik-tabelle",
        HANDY,
        E40,
        "statistik",
        False,
        "[data-table='verlauf']",
        ["[data-action='tabelle']"],
    ),
    (
        "vorschau-handy-statistik-raeume",
        HANDY,
        E40,
        "statistik",
        False,
        "[data-group='raeume-statistik']",
        [],
    ),
    (
        "vorschau-handy-statistik-uhrzeit",
        HANDY,
        E40,
        "statistik",
        False,
        "[data-group='uhrzeit']",
        ["[data-cell='0-4']"],
    ),
    (
        "vorschau-handy-statistik-dunkel",
        HANDY,
        E30,
        "statistik",
        True,
        "[data-group='verlauf']",
        ["[data-bucket='9'] .hit"],
    ),
    ("vorschau-tablet-statistik", TABLET, E40, "statistik", False, None, []),
    ("vorschau-handy-dunkel", HANDY, E40, "steuerung", True, None, []),
    ("vorschau-tablet-einstellungen-dunkel", TABLET, E40, "einstellungen", True, None, []),
]


KARTEN = {f"vacuum.{r.p}": karten_api.KartenApi(r.wohnung, r.name) for r in sim.ROBOTER}


def _adressen(name: str) -> dict[str, str]:
    """LESEN oder AENDERN aus `karte.py`, ohne Home Assistant zu laden."""
    text = (ROOT / "custom_components" / "mova_cockpit" / "karte.py").read_text()
    block = text.split(f"{name} = {{", 1)[1].split("\n}", 1)[0]
    return dict(re.findall(r'"(\w+)": "(/api/[^"]+)"', block))


def karte_ws(msg: dict[str, Any]) -> dict[str, Any]:
    """Wie `mova_cockpit/karte_lesen` und `karte_aendern`, beantwortet von der Attrappe."""
    karte = KARTEN[msg["sauger"]]
    if msg["type"].endswith("karte_lesen"):
        frage = {"history": str(msg["verlauf"])} if "verlauf" in msg else {}
        antwort = karte.lesen(_adressen("LESEN")[msg["was"]], frage)
        if msg["was"] == "raeume":
            antwort = 200, {"map": True, "customized_cleaning": False, "rooms": [], "order": []}
    else:
        antwort = karte.aendern(_adressen("AENDERN")[msg["was"]], msg["daten"])
    status, daten = antwort or (404, {"ok": False, "error": "not found"})
    return {"status": status, "daten": daten}


class _Leise(http.server.SimpleHTTPRequestHandler):
    """Liefert den Hauptordner und unter /karte/<did>.png das Kartenbild des Simulators."""

    def do_POST(self) -> None:
        laenge = int(self.headers.get("Content-Length", 0))
        antwort = json.dumps(karte_ws(json.loads(self.rfile.read(laenge)))).encode()
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(antwort)))
        self.end_headers()
        self.wfile.write(antwort)

    def do_GET(self) -> None:
        if self.path.startswith("/karte/"):
            did = self.path.removeprefix("/karte/").split(".")[0]
            r = next((r for r in sim.ROBOTER if r.did == did), None)
            if r is None:
                self.send_error(404)
                return
            bild = kb.png(r.wohnung)
            self.send_response(200)
            self.send_header("Content-Type", "image/png")
            self.send_header("Content-Length", str(len(bild)))
            self.end_headers()
            self.wfile.write(bild)
            return
        super().do_GET()

    def log_message(self, *_: Any) -> None:
        pass


def main() -> int:
    from playwright.sync_api import sync_playwright

    out = Path(sys.argv[1] if len(sys.argv) > 1 else "/tmp/shots")
    out.mkdir(parents=True, exist_ok=True)
    werte = daten()
    server = http.server.ThreadingHTTPServer(
        ("127.0.0.1", 0), functools.partial(_Leise, directory=str(ROOT))
    )
    threading.Thread(target=server.serve_forever, daemon=True).start()
    url = f"http://127.0.0.1:{server.server_address[1]}/dev/vorschau/index.html"
    fehler: list[str] = []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=CHROME) if CHROME else pw.chromium.launch()
        for name, (w, h), sauger, tab, dunkel, ziel, klicks in SHOTS:
            context = browser.new_context(
                viewport={"width": w, "height": h},
                device_scale_factor=2,
                locale="de-DE",
                timezone_id="Europe/Berlin",
            )
            vorgabe = {"daten": werte, "sauger": sauger, "tab": tab, "dunkel": dunkel}
            context.add_init_script(f"window.__VORSCHAU__ = {json.dumps(vorgabe)};")
            page = context.new_page()
            page.on("pageerror", lambda e, n=name: fehler.append(f"{n}: {e}"))
            page.on(
                "console",
                lambda m, n=name: fehler.append(f"{n}: {m.text}") if m.type == "error" else None,
            )
            page.goto(url)
            page.wait_for_selector("mova-panel .content")
            page.wait_for_timeout(900 if tab == "steuerung" else 400)
            for selector in klicks:
                page.locator(f"mova-panel {selector}").first.click()
                # Nach dem Umschalten von „raumweise“ lädt die Seitenleiste die Räume nach 1,5 s neu.
                page.wait_for_timeout(1900 if selector.endswith(".switch") else 300)
            if ziel:
                page.locator(f"mova-panel {ziel}").first.scroll_into_view_if_needed()
                page.wait_for_timeout(300)
            page.screenshot(path=str(out / f"{name}.png"))
            context.close()
        browser.close()
    server.shutdown()
    for f in fehler:
        print("Fehler:", f)
    print(f"{len(SHOTS)} Bilder in {out}")
    return 1 if fehler else 0


if __name__ == "__main__":
    sys.exit(main())
