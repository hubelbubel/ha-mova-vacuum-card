"""Erfundene Wohnungen als Kartenbild, so wie das Add-on MOVA Local sie veröffentlicht.

Das Add-on rendert die gespeicherte Karte als PNG mit Palette (0 außen transparent, 1 Wand,
2 Boden ohne Raum, 3–6 die vier Raumfarben nach `color_index`), 4 Bildpixel je Rasterzelle,
gespiegelt (Bild-y wächst nach unten, Roboter-y nach oben). Dazu die Kamera-Attribute `rooms`,
`calibration_points`, `charger_position` (alles in Roboter-mm). Nur Standardbibliothek.
"""

from __future__ import annotations

from dataclasses import dataclass
import struct
import zlib

GRID = 50  # mm je Rasterzelle
S = 4  # Bildpixel je Rasterzelle
PALETTE = [
    (0, 0, 0, 0),
    (120, 120, 120, 255),
    (200, 200, 200, 255),
    (170, 200, 240, 255),
    (240, 200, 160, 255),
    (180, 225, 180, 255),
    (225, 180, 225, 255),
]
WALL, FLOOR, OUTSIDE = 255, 254, 0


@dataclass(frozen=True)
class Raum:
    room_id: int
    name: str
    typ: int  # Raumtyp des Add-ons (0 Sonstiges, 1 Wohnzimmer, 2 Schlafzimmer, 3 Arbeitszimmer, 4 Küche, 5 Bad, 9 Flur …)
    x0: int  # Rasterzellen, einschließlich
    y0: int
    x1: int
    y1: int


@dataclass(frozen=True)
class Wohnung:
    breite: int
    hoehe: int
    left: int  # mm der Zelle x = 0
    top: int  # mm der Zelle y = 0
    raeume: tuple[Raum, ...]
    tueren: tuple[tuple[int, int, int, int], ...]  # Zellen-Rechtecke, die zum Raum davor gehören
    station: tuple[int, int]  # Zelle


EG = Wohnung(
    breite=180,
    hoehe=130,
    left=-6000,
    top=-3500,
    raeume=(
        Raum(1, "Wohnzimmer", 1, 0, 50, 79, 129),
        Raum(2, "Küche", 4, 80, 80, 129, 129),
        Raum(3, "Flur", 9, 80, 50, 179, 79),
        Raum(4, "Schlafzimmer", 2, 0, 0, 59, 49),
        Raum(5, "Bad", 5, 60, 0, 99, 49),
        Raum(6, "Arbeitszimmer", 3, 100, 0, 179, 49),
        Raum(7, "Kinderzimmer", 2, 130, 80, 179, 129),
    ),
    tueren=(
        (79, 56, 80, 73),  # Wohnzimmer ↔ Flur
        (95, 79, 112, 80),  # Flur ↔ Küche
        (150, 79, 166, 80),  # Flur ↔ Kinderzimmer
        (20, 49, 36, 50),  # Wohnzimmer ↔ Schlafzimmer
        (84, 49, 96, 50),  # Flur ↔ Bad
        (120, 49, 140, 50),  # Flur ↔ Arbeitszimmer
    ),
    station=(176, 65),
)

OG = Wohnung(
    breite=140,
    hoehe=100,
    left=-3000,
    top=-2500,
    raeume=(
        Raum(1, "Schlafzimmer", 2, 0, 40, 69, 99),
        Raum(2, "Ankleide", 0, 70, 70, 139, 99),
        Raum(3, "Flur", 9, 70, 40, 139, 69),
        Raum(4, "Bad", 5, 0, 0, 59, 39),
        Raum(5, "Gästezimmer", 2, 60, 0, 139, 39),
    ),
    tueren=((69, 48, 70, 62), (90, 69, 106, 70), (20, 39, 36, 40), (96, 39, 116, 40)),
    station=(136, 55),
)


def raster(w: Wohnung) -> list[list[int]]:
    """Zellen [y][x]: 0 außen, 1–63 Raum, 255 Wand."""
    grid = [[OUTSIDE] * w.breite for _ in range(w.hoehe)]
    for r in w.raeume:
        for y in range(r.y0, r.y1 + 1):
            for x in range(r.x0, r.x1 + 1):
                rand = x in (r.x0, r.x1) or y in (r.y0, r.y1)
                grid[y][x] = WALL if rand else r.room_id
    for x0, y0, x1, y1 in w.tueren:
        for y in range(y0, y1 + 1):
            for x in range(x0, x1 + 1):
                if grid[y][x] == WALL:
                    grid[y][x] = FLOOR
    return grid


def nachbarn(w: Wohnung) -> dict[int, set[int]]:
    out: dict[int, set[int]] = {r.room_id: set() for r in w.raeume}
    for a in w.raeume:
        for b in w.raeume:
            if a is b:
                continue
            beruehrt_x = a.x0 <= b.x1 + 1 and b.x0 <= a.x1 + 1
            beruehrt_y = a.y0 <= b.y1 + 1 and b.y0 <= a.y1 + 1
            if beruehrt_x and beruehrt_y:
                out[a.room_id].add(b.room_id)
    return out


def farben(w: Wohnung) -> dict[int, int]:
    """Kleinster Farbindex 0–3, den kein schon gefärbter Nachbar hat (wie das Add-on)."""
    n = nachbarn(w)
    out: dict[int, int] = {}
    for rid in sorted(n):
        belegt = {out[x] for x in n[rid] if x in out}
        out[rid] = next(i for i in range(4) if i not in belegt)
    return out


def zelle_mm(w: Wohnung, x: float, y: float) -> tuple[int, int]:
    """Mitte einer Zelle in Roboter-mm."""
    return int(w.left + (x + 0.5) * GRID), int(w.top + (y + 0.5) * GRID)


def spiegelflaeche(grid: list[list[int]], rand: int) -> None:
    """Falsche Fläche, wie sie der Laser hinter einem Fenster sieht: ein Keil im Rand links der Wohnung."""
    unten = len(grid) // 2
    for y in range(unten, unten + 2 * rand):
        for x in range(max(0, rand - 4 - (y - unten) // 2), rand):
            grid[y][x] = FLOOR


def png(w: Wohnung, rand: int = 0, spiegelung: bool = False) -> bytes:
    """Kartenbild; `rand`: leere Spalten links, mit `spiegelung` steht dort eine falsche Fläche."""
    grid = [[OUTSIDE] * rand + zeile for zeile in raster(w)]
    if spiegelung:
        spiegelflaeche(grid, rand)
    farbe = farben(w)
    zeilen = []
    for bild_y in range(w.hoehe * S):
        y = w.hoehe - 1 - bild_y // S
        zeile = bytearray([0])
        for x in range(w.breite + rand):
            v = grid[y][x]
            idx = 0 if v == OUTSIDE else 1 if v == WALL else 2 if v == FLOOR else 3 + farbe[v]
            zeile.extend([idx] * S)
        zeilen.append(bytes(zeile))

    def chunk(typ: bytes, daten: bytes) -> bytes:
        return (
            struct.pack(">I", len(daten))
            + typ
            + daten
            + struct.pack(">I", zlib.crc32(typ + daten) & 0xFFFFFFFF)
        )

    ihdr = struct.pack(">IIBBBBB", (w.breite + rand) * S, w.hoehe * S, 8, 3, 0, 0, 0)
    plte = b"".join(bytes(c[:3]) for c in PALETTE)
    trns = bytes(c[3] for c in PALETTE)
    return (
        b"\x89PNG\r\n\x1a\n"
        + chunk(b"IHDR", ihdr)
        + chunk(b"PLTE", plte)
        + chunk(b"tRNS", trns)
        + chunk(b"IDAT", zlib.compress(b"".join(zeilen), 9))
        + chunk(b"IEND", b"")
    )


def kalibrierung(w: Wohnung, rand: int = 0) -> list[dict[str, dict[str, int]]]:
    def bild(vx: int, vy: int) -> dict[str, int]:
        return {
            "x": int((vx - w.left) / GRID * S) + rand * S,
            "y": int((w.top + w.hoehe * GRID - vy) / GRID * S),
        }

    return [
        {"vacuum": {"x": x, "y": y}, "map": bild(x, y)} for x, y in ((0, 0), (1000, 0), (0, 1000))
    ]


def raeume_attribut(w: Wohnung) -> dict[str, dict[str, object]]:
    farbe = farben(w)
    out: dict[str, dict[str, object]] = {}
    for r in w.raeume:
        cx, cy = zelle_mm(w, (r.x0 + r.x1) / 2, (r.y0 + r.y1) / 2)
        out[str(r.room_id)] = {
            "room_id": r.room_id,
            "name": r.name,
            "custom_name": r.name,
            "type": r.typ,
            "index": 0,
            "color_index": farbe[r.room_id],
            "x0": w.left + r.x0 * GRID,
            "y0": w.top + r.y0 * GRID,
            "x1": w.left + r.x1 * GRID + GRID,
            "y1": w.top + r.y1 * GRID + GRID,
            "x": cx,
            "y": cy,
        }
    return out


def station_mm(w: Wohnung) -> dict[str, int]:
    x, y = zelle_mm(w, *w.station)
    return {"x": x, "y": y, "a": 180}


def bahn(w: Wohnung, raum: Raum, abstand: int = 8) -> list[tuple[int, int]]:
    """Mähroboter-Bahn durch einen Raum, in mm."""
    punkte = []
    for i, y in enumerate(range(raum.y0 + 3, raum.y1 - 2, abstand)):
        xs = (raum.x0 + 3, raum.x1 - 3)
        for x in xs if i % 2 == 0 else xs[::-1]:
            punkte.append(zelle_mm(w, x, y))
    return punkte


if __name__ == "__main__":
    import sys

    sys.stdout.buffer.write(png(EG))
