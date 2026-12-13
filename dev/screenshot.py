#!/usr/bin/env python3
"""Vorschau der Seitenleiste ohne Home Assistant: Bilder für Handy und Tablet.

Die Daten kommen aus dem Simulator (dieselben Entitäten wie im Sandkasten), das Archiv aus dem
Verlauf wie in der Integration (`regeln.archiv_laeufe`). Die Seite `dev/vorschau/` lädt die gebaute
`mova-vacuum-panel.js` mit einer Attrappe von hass. Vorher `npm run build` im Ordner frontend.

Aufruf (im Hauptordner, in der .venv):  python dev/screenshot.py /tmp/shots
"""

from __future__ import annotations

from datetime import UTC, datetime, timedelta
import functools
import http.server
import importlib.util
import json
from pathlib import Path
import shutil
import sys
import threading
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "dev"))
import simulator as sim  # noqa: E402


def _regeln() -> Any:
    """`regeln.py` ohne das Paket der Integration (das Home Assistant braucht)."""
    spec = importlib.util.spec_from_file_location(
        "regeln", ROOT / "custom_components/mova_vacuum_card/regeln.py"
    )
    assert spec and spec.loader
    mod = importlib.util.module_from_spec(spec)
    sys.modules["regeln"] = mod
    spec.loader.exec_module(mod)
    return mod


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


def daten() -> dict[str, Any]:
    """States, Registry und Archiv wie im Sandkasten (ohne Home Assistant)."""
    regeln = _regeln()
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
        fav = f"sensor.{r.p}_favoriten"
        states[fav] = {
            "entity_id": fav,
            "state": "0",
            "attributes": {"sauger": vacuum, "favoriten": [], "friendly_name": "Favoriten"},
        }
        tage = (40, 12) if r.reinigungsmittel else (75, 30)
        archiv[vacuum] = {
            "laeufe": regeln.archiv_laeufe(r.attribute["cleaning_history"]),
            "wechsel": {
                "main_brush": [(jetzt - timedelta(days=tage[0])).isoformat()],
                "filter_cleaning": [(jetzt - timedelta(days=tage[1])).isoformat()],
                "mop_pad": [(jetzt - timedelta(days=tage[1] + 3)).isoformat()],
            },
            "raumnamen": {},
        }
    return {"states": states, "entities": entities, "archiv": archiv}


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
    ("vorschau-handy-teile", HANDY, E40, "teile", False, None, []),
    ("vorschau-handy-teile-2", HANDY, E40, "teile", False, ".part[data-part='main_brush']", []),
    (
        "vorschau-handy-zuruecksetzen",
        HANDY,
        E40,
        "teile",
        False,
        None,
        [".part[data-part='filter'] .reset"],
    ),
    ("vorschau-tablet-teile", TABLET, E40, "teile", False, None, []),
    ("vorschau-handy-einstellungen", HANDY, E40, "einstellungen", False, None, []),
    ("vorschau-handy-nicht-stoeren", HANDY, E40, "einstellungen", False, "[data-group='akku']", []),
    ("vorschau-tablet-einstellungen", TABLET, E40, "einstellungen", False, None, []),
    ("vorschau-handy-e30", HANDY, E30, "teile", False, None, []),
    ("vorschau-handy-statistik", HANDY, E40, "statistik", False, None, []),
    ("vorschau-handy-dunkel", HANDY, E40, "teile", True, None, []),
    ("vorschau-tablet-einstellungen-dunkel", TABLET, E40, "einstellungen", True, None, []),
]


class _Leise(http.server.SimpleHTTPRequestHandler):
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
                viewport={"width": w, "height": h}, device_scale_factor=2, locale="de-DE"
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
            page.wait_for_selector("mova-vacuum-panel .content")
            page.wait_for_timeout(400)
            for selector in klicks:
                page.locator(f"mova-vacuum-panel {selector}").first.click()
                page.wait_for_timeout(300)
            if ziel:
                page.locator(f"mova-vacuum-panel {ziel}").first.scroll_into_view_if_needed()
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
