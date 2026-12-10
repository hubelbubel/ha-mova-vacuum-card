#!/usr/bin/env python3
"""Zeichen der Integration. Die Zeichnung in svg() für jede Integration neu gestalten.

Erzeugt docs/logo.svg, docs/logo-dark.svg und brand/icon.png, dark_icon.png (+@2x).
Aufruf: python dev/brand.py  (Playwright + Chrome/Chromium)
"""

from __future__ import annotations

from pathlib import Path
import shutil

from playwright.sync_api import sync_playwright

# Vorinstalliertes Chromium der Cloud-Sitzungen (passt zur dortigen Playwright-Version)
CLOUD_CHROME = "/opt/pw-browsers/chromium" if Path("/opt/pw-browsers/chromium").exists() else None
DOMAIN = "mova_vacuum_card"
LIGHT = {"ink": "#1c1c1c", "accent": "#2a78d6"}
DARK = {"ink": "#e8e8e8", "accent": "#4a93e8"}


def svg(c: dict[str, str], size: int = 256) -> str:
    """Saugroboter von oben: runder Körper, Stoßfänger vorne, Laserturm, Raster als Karte."""
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="{size}" height="{size}">'
        f'<circle cx="128" cy="128" r="104" fill="none" stroke="{c["ink"]}" stroke-width="18"/>'
        f'<path d="M58 92 A84 84 0 0 1 198 92" fill="none" stroke="{c["accent"]}" stroke-width="18" '
        'stroke-linecap="round"/>'
        f'<circle cx="128" cy="110" r="26" fill="{c["accent"]}"/>'
        f'<path d="M86 168 H170 M100 192 H156" stroke="{c["ink"]}" stroke-width="14" stroke-linecap="round"/>'
        "</svg>"
    )


def main() -> None:
    root = Path(__file__).resolve().parents[1]
    out = root / "custom_components" / DOMAIN / "brand"
    out.mkdir(parents=True, exist_ok=True)
    (root / "docs").mkdir(exist_ok=True)
    (root / "docs" / "logo.svg").write_text(svg(LIGHT) + "\n")
    (root / "docs" / "logo-dark.svg").write_text(svg(DARK) + "\n")
    chrome = shutil.which("google-chrome") or shutil.which("chromium") or CLOUD_CHROME
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=chrome) if chrome else pw.chromium.launch()
        for name, palette in (("icon", LIGHT), ("dark_icon", DARK)):
            for px, suffix in ((256, ""), (512, "@2x")):
                page = browser.new_page(viewport={"width": px, "height": px})
                page.set_content(
                    f'<body style="margin:0;background:transparent">{svg(palette, px)}</body>'
                )
                page.screenshot(
                    path=str(out / f"{name}{suffix}.png"),
                    omit_background=True,
                    clip={"x": 0, "y": 0, "width": px, "height": px},
                )
                page.close()
        browser.close()
    print("ok")


if __name__ == "__main__":
    main()
