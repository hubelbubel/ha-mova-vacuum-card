/**
 * Fahrweg über einer Karte: Saugen und Wischen übereinander mit Legende, Farben wie im Karteneditor.
 * Gemeinsam für Steuerung, Dashboard-Karte und Statistik.
 */
import { css, html, nothing, svg } from "lit";
import type { Hass } from "./hass";
import { t } from "./i18n";
import { apply, type Affine, type TrackKind, type TrackLine } from "./map";

/** Breite der gewischten Bahn in mm. */
const WET_MM = 220;
const LEGEND: readonly TrackKind[] = ["saugen", "wischen", "beides"];

/** Linien im SVG; unter Gewischtem liegt ein helles Band in der Breite der Mopps. */
export function trackShapes(lines: readonly TrackLine[], toImage: Affine, width: number, cls = "") {
  const a = apply(toImage, { x: 0, y: 0 });
  const b = apply(toImage, { x: 1000, y: 0 });
  const band = (Math.hypot(b.x - a.x, b.y - a.y) / 1000) * WET_MM;
  const wet = lines.filter((l) => l.kind === "wischen" || l.kind === "beides").map((l) => l.d).join(" ");
  return svg`${wet ? svg`<path class="wet" d=${wet} stroke-width=${band}></path>` : nothing}
    ${lines.map((l) => svg`<path class="track ${l.kind ?? cls}" d=${l.d} stroke-width=${width}></path>`)}`;
}

/** Legende zu den gezeigten Arten; leer beim gesammelten Weg. */
export function trackLegend(hass: Hass, lines: readonly TrackLine[]) {
  const kinds = LEGEND.filter((k) => lines.some((l) => l.kind === k));
  if (!kinds.length) return nothing;
  return html`<div class="track-legend">${kinds.map((k) => html`<span class="key ${k}">${t(hass, `way_${k}`)}</span>`)}</div>`;
}

export const trackStyles = css`
  :host {
    --way-saugen: var(--primary-text-color);
    --way-wischen: var(--ds-info, var(--info-color, #2f6f9f));
    --way-beides: var(--mvc-accent, var(--primary-color));
  }
  .track,
  .wet {
    fill: none;
    stroke: var(--mvc-accent, var(--primary-color));
    stroke-opacity: 0.8;
    stroke-linecap: round;
    stroke-linejoin: round;
    pointer-events: none;
  }
  .wet {
    stroke: var(--way-wischen);
    stroke-opacity: 0.22;
  }
  .track.last {
    stroke-opacity: 0.5;
  }
  .track.saugen {
    stroke: var(--way-saugen);
  }
  .track.wischen {
    stroke: var(--way-wischen);
  }
  .track.beides {
    stroke: var(--way-beides);
  }
  .track-legend {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 14px;
    font-size: 0.8rem;
    color: var(--secondary-text-color);
  }
  .key::before {
    content: "";
    display: inline-block;
    width: 18px;
    height: 3px;
    border-radius: 2px;
    margin-right: 6px;
    vertical-align: middle;
    background: var(--way-saugen);
  }
  .key.wischen::before {
    background: var(--way-wischen);
  }
  .key.beides::before {
    background: var(--way-beides);
  }
`;
