"""Attrappe der Karten-Adressen des Forks `ha-mova-local` ab 0.4.0, für Simulator und Vorschau.

Antwortet wie das Add-on auf /api/map, /api/map/grid, /api/map/path, /api/gallery, /api/mapedit/…
und /api/mapvault, mit der erfundenen Wohnung aus `kartenbild.py`. Eine Änderung gilt sofort, der
Roboter „lädt die Karte neu hoch“ aber erst nach `UPLOAD_S`: Bis dahin bleibt `version` stehen und
die nächste Änderung bekommt 409, genau darauf muss die Oberfläche warten. Prüfungen und Sicherungen
des echten Add-ons fehlen hier.
"""

from __future__ import annotations

import copy
from itertools import count, groupby
import math
import time
from typing import Any

import kartenbild as kb

UPLOAD_S = 1.2
LISTEN = {
    "zones": {"no_go": "no_go", "no_mop": "no_mop", "walls": "walls"},
    "thresholds": {"passable": "passable", "impassable": "impassable", "ramps": "ramps"},
    "curtains": {"lines": "curtains"},
    "low_lying": {"areas": "low_lying"},
}
ERSTER_TEPPICH = 100


def _antwort(**mehr: Any) -> tuple[int, dict[str, Any]]:
    return 200, {"ok": True, **mehr}


def _nein(status: int, fehler: str) -> tuple[int, dict[str, Any]]:
    return status, {"ok": False, "error": fehler}


class KartenApi:
    """Karte eines Roboters mit allem, was der Editor ändern kann."""

    def __init__(self, wohnung: kb.Wohnung, name: str, map_id: int = 1) -> None:
        self.w, self.map_id = wohnung, map_id
        self.umbau = True
        """Wie die Option `map_destructive`."""
        self._ids = count(ERSTER_TEPPICH)
        self._bis = 0.0
        self.aenderungen: list[dict[str, Any]] = []
        self.sicherungen: list[dict[str, Any]] = []
        r = wohnung.raeume[0]
        x, y = kb.zelle_mm(wohnung, r.x0 + 10, r.y0 + 12)
        self.neu: dict[str, Any] = {
            "version": 1,
            "name": name,
            "rotation": 0,
            "raeume": {
                a.room_id: {"name": a.name, "type": 0, "hidden": False} for a in wohnung.raeume
            },
            "listen": {
                **{k: [] for liste in LISTEN.values() for k in liste.values()},
                "no_go": [[x, y, x + 1000, y + 1200, 0]],
                "walls": [[x + 1600, y, x + 1600, y + 1500]],
            },
            "teppiche": [
                {
                    "id": next(self._ids),
                    "type": 6,
                    "box": [x + 200, y + 1700, x + 2200, y + 3000],
                    "shape": 0,
                    "raw": None,
                }
            ],
            "moebel": [],
        }
        self.alt = copy.deepcopy(self.neu)

    @property
    def stand(self) -> dict[str, Any]:
        """Die zuletzt hochgeladene Karte."""
        if time.time() >= self._bis:
            self.alt = copy.deepcopy(self.neu)
        return self.alt

    # Lesen

    def karte(self, pose: dict[str, int] | None = None) -> dict[str, Any]:
        s = self.stand
        raeume = []
        for r in kb.raeume_attribut(self.w).values():
            eigen = s["raeume"][r["room_id"]]
            kanten = {k: r[k] for k in ("x0", "y0", "x1", "y1", "x", "y")}
            raeume.append({"id": r["room_id"], "color": r["color_index"], **eigen, **kanten})
        listen = {
            art: [{"box": self._box(raw), "raw": raw} for raw in liste]
            for art, liste in s["listen"].items()
        }
        station = kb.station_mm(self.w)
        return {
            "map": True,
            "reason": None,
            "destructive_enabled": self.umbau,
            "version": s["version"],
            "map_id": self.map_id,
            "name": s["name"],
            "rotation": s["rotation"],
            "maps": [{"map_id": self.map_id, "name": s["name"], "selected": True}],
            "left": self.w.left,
            "top": self.w.top,
            "grid": kb.GRID,
            "width": self.w.breite,
            "height": self.w.hoehe,
            "rooms": raeume,
            "charger": {"x": station["x"], "y": station["y"]},
            "robot": pose or station,
            "live_frame_id": int(time.time()),
            "lists": listen,
            "carpets": s["teppiche"],
            "furniture": s["moebel"],
        }

    @staticmethod
    def _box(raw: list[int]) -> list[int]:
        if len(raw) < 8:
            return raw[:4]
        return [min(raw[::2]), min(raw[1::2]), max(raw[::2]), max(raw[1::2])]

    def raster(self) -> dict[str, Any]:
        zellen = [zelle for zeile in kb.raster(self.w) for zelle in zeile]
        laeufe = [v for wert, g in groupby(zellen) for v in (wert, len(list(g)))]
        kopf = {"map_id": self.map_id, "version": self.stand["version"]}
        return {**kopf, "width": self.w.breite, "height": self.w.hoehe, "cells": laeufe}

    def spur(self, verlauf: int | None = None) -> dict[str, Any]:
        raeume = self.w.raeume if verlauf is None else self.w.raeume[verlauf % 3 :][:3]
        arten = ("sweep", "sweep_and_mop", "mop")
        teile = [
            {"type": arten[i % 3], "points": [list(p) for p in kb.bahn(self.w, r)]}
            for i, r in enumerate(raeume)
        ]
        meter = sum(
            math.dist(a, b)
            for t in teile
            for a, b in zip(t["points"], t["points"][1:], strict=False)
        )
        kopf = {"available": True, "reason": None, "map_id": self.map_id, "time": None}
        return {**kopf, "length": round(meter / 1000, 1), "segments": teile}

    def lesen(self, pfad: str, frage: dict[str, str]) -> tuple[int, dict[str, Any]] | None:
        if pfad == "/api/map":
            return 200, self.karte()
        if pfad == "/api/map/grid":
            return 200, self.raster()
        if pfad == "/api/map/path":
            return 200, self.spur(int(frage["history"]) if "history" in frage else None)
        if pfad == "/api/gallery":
            jetzt = int(time.time())
            return 200, {
                "history_maps": [
                    {"n": n, "time": jetzt - 86400 * n - 5000, "available": True, "path": True}
                    for n in range(3)
                ]
            }
        if pfad == "/api/mapedit/edits":
            zeigen = [{k: v for k, v in e.items() if k != "_vorher"} for e in self.aenderungen]
            return 200, {"edits": zeigen[::-1]}
        if pfad == "/api/mapvault":
            return 200, {"entries": self.sicherungen[::-1]}
        return None

    # Ändern

    def aendern(self, pfad: str, body: dict[str, Any]) -> tuple[int, dict[str, Any]] | None:
        if pfad == "/api/map/request":
            return _antwort()
        if pfad == "/api/mapvault/backup":
            self._sichern()
            return _antwort()
        if not pfad.startswith("/api/mapedit/"):
            return None
        if time.time() < self._bis:
            return _nein(409, "waiting for the robot to upload the edited map")
        art = pfad.removeprefix("/api/mapedit/")
        vorher = copy.deepcopy(self.neu)
        if art == "undo":
            offen = [e for e in self.aenderungen if not e["undone"]]
            if not offen or offen[-1]["id"] != body.get("id"):
                return _nein(409, "nothing to undo")
            self.neu = copy.deepcopy(offen[-1]["_vorher"])
            self.neu["version"] = vorher["version"]
            offen[-1]["undone"] = True
        elif body.get("map_id") != self.map_id:
            return _nein(404, "unknown map")
        elif art.startswith("x/"):
            if not self.umbau:
                return _nein(409, "destructive map edits are off")
            self._sichern()
        else:
            self._anwenden(art, body)
            self.aenderungen.append(
                {
                    "id": len(self.aenderungen) + 1,
                    "kind": {"room/rename": "rename_room", "room/type": "set_room_type"}.get(
                        art, art.replace("map/rename", "rename_map").replace("/", "_")
                    ),
                    "t": time.time(),
                    "undone": False,
                    "sealed": False,
                    "_vorher": vorher,
                }
            )
        self.alt = vorher
        self.neu["version"] += 1
        self._bis = time.time() + UPLOAD_S
        return _antwort()

    def _sichern(self) -> None:
        zeit = time.strftime("%Y%m%dT%H%M%SZ", time.gmtime())
        eintrag = {"name": f"{self.map_id}-{zeit}", "kind": "archive", "time": zeit}
        self.sicherungen.append({**eintrag, "map_id": self.map_id, "size": 41000})

    def _anwenden(self, art: str, body: dict[str, Any]) -> None:
        s = self.neu
        for key, liste in LISTEN.get(art, {}).items():
            if key in body:
                s["listen"][liste] = body[key]
        if art == "carpets":
            weg = set(body.get("remove", []))
            s["teppiche"] = [t for t in s["teppiche"] if t["id"] not in weg]
            for neu in body.get("add", []):
                a, b, c, d = neu["coords"]
                rund = neu["shape"] == "ellipse"
                box = [a - c, b - d, a + c, b + d] if rund else [a, b, c, d]
                eintrag = {"id": next(self._ids), "type": neu["type"], "box": box}
                s["teppiche"].append({**eintrag, "shape": int(rund), "raw": None})
        elif art == "furniture":
            weg = set(body.get("remove", []))
            s["moebel"] = [m for m in s["moebel"] if m["id"] not in weg]
            for zug in body.get("move", []):
                m = next(m for m in s["moebel"] if m["id"] == zug["id"])
                self._stellen(m, zug)
            for neu in body.get("add", []):
                m = {"id": next(self._ids), "type": neu["type"], "raw": [neu["type"]]}
                m |= {"x0": 0, "y0": 0, "x1": 1000, "y1": 800, "angle": 0, "edit_type": 0}
                self._stellen(m, neu)
                s["moebel"].append(m)
        elif art == "room/rename":
            s["raeume"][body["room"]] |= {"name": body["name"], "type": 0}
        elif art == "room/type":
            s["raeume"][body["room"]] |= {"name": "Room type", "type": body["type"]}
        elif art == "room/hidden":
            s["raeume"][body["room"]]["hidden"] = body["hidden"]
        elif art == "map/rename":
            s["name"] = body["name"]
        elif art == "map/rotate":
            s["rotation"] = body["rotation"]

    @staticmethod
    def _stellen(m: dict[str, Any], ort: dict[str, Any]) -> None:
        b, t = m["x1"] - m["x0"], m["y1"] - m["y0"]
        if ort["angle"] % 180 != m["angle"] % 180:
            b, t = t, b
        x, y = ort["x"] - b // 2, ort["y"] - t // 2
        m |= {"x0": x, "y0": y, "x1": x + b, "y1": y + t, "angle": ort["angle"]}
