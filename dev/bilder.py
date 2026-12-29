"""Bilder für das README aus den Aufnahmen des Sandkastens.

Aufruf nach ``python dev/ha_sandbox.py /tmp/ha-shots``::

    python dev/bilder.py /tmp/ha-shots

Kopiert eine feste Auswahl nach ``docs/bilder/``, auf halbe Breite verkleinert
und mit einer Palette von 256 Farben gespeichert, damit das Repo klein bleibt.
"""

from __future__ import annotations

from pathlib import Path
import sys

from PIL import Image

ZIEL = Path(__file__).resolve().parent.parent / "docs" / "bilder"

# Aufnahme im Sandkasten → Name im Repo, Breite in Pixeln
AUSWAHL: dict[str, tuple[str, int]] = {
    "handy-seitenleiste-steuerung": ("steuerung", 390),
    "handy-seitenleiste-karte": ("karteneditor", 390),
    "handy-seitenleiste-pflege": ("pflege", 390),
    "handy-seitenleiste-raeume": ("raeume", 390),
    "handy-seitenleiste-statistik": ("statistik", 390),
    "handy-karte": ("karte", 390),
    "handy-karte-dunkel": ("karte-dunkel", 390),
    "tablet-seitenleiste-steuerung": ("tablet-steuerung", 820),
    "tablet-seitenleiste-statistik": ("tablet-statistik", 820),
}


def main() -> None:
    """Bilder verkleinern und ablegen."""
    quelle = Path(sys.argv[1] if len(sys.argv) > 1 else "/tmp/ha-shots")
    ZIEL.mkdir(parents=True, exist_ok=True)
    for alt, (neu, breite) in AUSWAHL.items():
        bild = Image.open(quelle / f"{alt}.png").convert("RGB")
        hoehe = round(bild.height * breite / bild.width)
        bild = bild.resize((breite, hoehe), Image.Resampling.LANCZOS)
        bild = bild.quantize(colors=256, method=Image.Quantize.MEDIANCUT)
        ziel = ZIEL / f"{neu}.png"
        bild.save(ziel, optimize=True)
        print(f"{ziel.name}: {breite}×{hoehe}, {ziel.stat().st_size // 1024} KB")


if __name__ == "__main__":
    main()
