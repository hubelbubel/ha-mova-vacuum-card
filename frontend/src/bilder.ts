/**
 * Plastische Bilder der Roboter und Stationen für Kopf, Roboterwahl und Karte.
 *
 * Gezeichnet, nicht fotografiert: weiche Verläufe, Licht von oben links, ein Schatten am Boden.
 * Vorlage sind die Produktfotos des MOVA E40 Ultra: hohe weiße Station mit Wassertanks oben,
 * Schublade in der Mitte und offener Einfahrt mit Rampe unten; flacher weißer Roboter mit
 * niedrigem Laserturm und schwarzer Kamerablende vorn. Der E30 Ultra bekommt dieselben Bilder.
 */
import { svg, type SVGTemplateResult } from "lit";

/** Bekannte Bauformen; alle teilen sich vorerst ein Bild, die Erkennung bleibt für später. */
export type Bauform = "e40" | "e30" | "allgemein";

/** Bauform aus Modell oder Namen („MOVA E40 Ultra“ → e40). */
export function bauformVon(text: string | undefined): Bauform {
  const t = (text ?? "").toLowerCase();
  if (t.includes("e40")) return "e40";
  if (t.includes("e30")) return "e30";
  return "allgemein";
}

const P = "ds-mova";

/** Verläufe für Gehäuse, Blende, Schatten. */
const DEFS = svg`<defs>
  <radialGradient id="${P}-top" cx="0.3" cy="0.15" r="0.95">
    <stop offset="0" stop-color="#ffffff"></stop>
    <stop offset="0.6" stop-color="#f3f2ef"></stop>
    <stop offset="1" stop-color="#dcd9d3"></stop>
  </radialGradient>
  <linearGradient id="${P}-side" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#d3d0ca"></stop>
    <stop offset="0.3" stop-color="#f6f5f2"></stop>
    <stop offset="0.7" stop-color="#eceae5"></stop>
    <stop offset="1" stop-color="#b9b5ae"></stop>
  </linearGradient>
  <linearGradient id="${P}-blende" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#3b3c40"></stop>
    <stop offset="1" stop-color="#141517"></stop>
  </linearGradient>
  <linearGradient id="${P}-modul" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#55565b"></stop>
    <stop offset="1" stop-color="#26272a"></stop>
  </linearGradient>
  <linearGradient id="${P}-front" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#eeece8"></stop>
    <stop offset="0.3" stop-color="#fdfcfa"></stop>
    <stop offset="1" stop-color="#ebe9e4"></stop>
  </linearGradient>
  <linearGradient id="${P}-flanke" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#dedbd5"></stop>
    <stop offset="1" stop-color="#c3bfb8"></stop>
  </linearGradient>
  <linearGradient id="${P}-nische" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#c9c6c0"></stop>
    <stop offset="0.35" stop-color="#e4e2dd"></stop>
    <stop offset="1" stop-color="#d6d3cd"></stop>
  </linearGradient>
  <linearGradient id="${P}-rampe" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#e2dfd9"></stop>
    <stop offset="1" stop-color="#c8c4bd"></stop>
  </linearGradient>
  <radialGradient id="${P}-schatten" cx="0.5" cy="0.5" r="0.5">
    <stop offset="0" style="stop-color: var(--ds-img-shadow, rgba(0,0,0,.5))"></stop>
    <stop offset="1" style="stop-color: var(--ds-img-shadow, rgba(0,0,0,.5))" stop-opacity="0"></stop>
  </radialGradient>
  <radialGradient id="${P}-boden" cx="0.5" cy="0.5" r="0.5">
    <stop offset="0" style="stop-color: var(--ds-img-floor, rgba(237,201,110,.1))"></stop>
    <stop offset="1" style="stop-color: var(--ds-img-floor, rgba(237,201,110,.1))" stop-opacity="0"></stop>
  </radialGradient>
</defs>`;

/** Streifen auf der vorderen Rundung zwischen den Tiefen d1 und d2 unter der Oberkante, halbe Breite a. */
function frontband(cx: number, cy: number, r: number, ry: number, a: number, d1: number, d2: number): string {
  const ye = ry * Math.sqrt(1 - (a / r) ** 2);
  return `M${cx - a} ${cy + ye + d1} A${r} ${ry} 0 0 0 ${cx + a} ${cy + ye + d1} L${cx + a} ${cy + ye + d2} A${r} ${ry} 0 0 1 ${cx - a} ${cy + ye + d2} Z`;
}

/**
 * Roboter leicht von oben vorn: flacher Körper, niedriger Laserturm, schwarze Kamerablende.
 * Mittelpunkt der Oberseite bei (cx, cy), Radius r. `leuchte` färbt den Ring am Turm.
 */
function roboter(cx: number, cy: number, r: number, leuchte?: string): SVGTemplateResult {
  const ry = r * 0.3;
  const h = r * 0.31;
  const tr = r * 0.27;
  const tcy = cy - ry * 0.18;
  const th = r * 0.11;
  const tRy = tr * 0.3;
  return svg`
    <ellipse cx=${cx} cy=${cy + h + ry * 0.55} rx=${r * 1.1} ry=${ry * 0.75} fill="url(#${P}-schatten)"></ellipse>
    <path d="M${cx - r * 0.94} ${cy + h} a${r * 0.94} ${ry} 0 0 0 ${r * 1.88} 0 v${h * 0.22} a${r * 0.94} ${ry} 0 0 1 ${-r * 1.88} 0 z"
      fill="#2a2a2c"></path>
    <path d="M${cx - r} ${cy} v${h} a${r} ${ry} 0 0 0 ${2 * r} 0 v${-h} z" fill="url(#${P}-side)"></path>
    <path d=${frontband(cx, cy, r, ry, r * 0.5, h * 0.2, h * 0.86)} fill="url(#${P}-blende)"></path>
    <path d=${frontband(cx, cy, r, ry, r * 0.5, h * 0.2, h * 0.86)} fill="none" stroke="#000" stroke-width=${r * 0.012}></path>
    <path d=${frontband(cx, cy, r, ry, r * 0.36, h * 0.26, h * 0.8)} fill="#0e0e10"></path>
    <path d=${frontband(cx, cy, r, ry, r * 0.2, h * 0.3, h * 0.76)} fill="url(#${P}-modul)" stroke="#6a6b70"
      stroke-width=${r * 0.008}></path>
    <circle cx=${cx} cy=${cy + ry + h * 0.58} r=${h * 0.11} fill="#0c0c0d" stroke="#77787d" stroke-width=${r * 0.008}></circle>
    <path d=${frontband(cx, cy, r, ry, r * 0.17, h * 0.36, h * 0.4)} fill="#8a8b90" opacity="0.6"></path>
    <ellipse cx=${cx} cy=${cy} rx=${r} ry=${ry} fill="url(#${P}-top)"></ellipse>
    <ellipse cx=${cx} cy=${cy + ry * 0.04} rx=${r * 0.93} ry=${ry * 0.9} fill="none" stroke="#000" stroke-opacity="0.06"
      stroke-width=${r * 0.012}></ellipse>
    <path d="M${cx - tr} ${tcy} v${th} a${tr} ${tRy} 0 0 0 ${2 * tr} 0 v${-th} z" fill="url(#${P}-side)"></path>
    <path d=${frontband(cx, tcy, tr, tRy, tr * 0.72, th * 0.3, th * 0.72)} fill="#202123"></path>
    ${leuchte
      ? svg`<path d="M${cx - tr} ${tcy + th * 0.95} a${tr} ${tRy} 0 0 0 ${2 * tr} 0" fill="none" stroke=${leuchte}
          stroke-width=${r * 0.025} stroke-linecap="round"></path>`
      : ""}
    <ellipse cx=${cx} cy=${tcy} rx=${tr} ry=${tRy} fill="url(#${P}-top)"></ellipse>
    <ellipse cx=${cx - r * 0.42} cy=${cy - ry * 0.4} rx=${r * 0.3} ry=${ry * 0.2} fill="#fff" opacity="0.55"></ellipse>`;
}

/** Station von vorn mit etwas Flanke rechts; Roboter in der Einfahrt, wenn `drin`. */
function station(drin: boolean, leuchte?: string): SVGTemplateResult {
  const x0 = 58; // linke Kante vorn
  const x1 = 142; // rechte Kante vorn
  const tief = 14; // Flanke
  const hoch = 6;
  const y0 = 12; // Deckel
  const yS = 100; // Schublade oben
  const yU = 140; // Unterkante des Oberteils
  const yB = 186; // Boden
  return svg`
    <ellipse cx="100" cy="192" rx="94" ry="14" fill="url(#${P}-boden)"></ellipse>
    <ellipse cx="104" cy="188" rx="72" ry="8" fill="url(#${P}-schatten)"></ellipse>
    <path d="M${x0 - 24} ${yB + 8} L${x0 + 4} ${yB - 6} H${x1 + 6} L${x1 + 20} ${yB + 8} Z" fill="url(#${P}-rampe)"></path>
    <path d="M${x0 - 12} ${yB + 3} H${x1 + 14} M${x0 - 4} ${yB - 1} H${x1 + 10}" stroke="#b5b1aa" stroke-width="0.8"
      stroke-dasharray="2 2.5"></path>
    <path d="M${x1 - 1} ${y0 + 6} L${x1 + tief} ${y0 + 6 - hoch} V${yB - 4 - hoch} L${x1 - 1} ${yB - 4} Z" fill="url(#${P}-flanke)"></path>
    <path d="M${x0 + 6} ${y0} H${x1 - 5} Q${x1} ${y0} ${x1} ${y0 + 6} L${x1 + tief} ${y0 + 6 - hoch} Q${x1 + tief} ${y0 - hoch} ${x1 + tief - 6} ${y0 - hoch}
      H${x0 + 6 + tief} Z" fill="#f7f6f3"></path>
    <rect x=${x1 - 8} y=${yU} width=${8 + tief * 0.6} height=${yB - 4 - yU} rx="3" fill="url(#${P}-flanke)"></rect>
    <path d="M${x0 + 8} ${yU} H${x1 - 6} V${yB - 6} H${x0 + 8} Z" fill="url(#${P}-nische)"></path>
    <path d="M${x0 + 8} ${yU} H${x1 - 6} V${yU + 5} H${x0 + 8} Z" fill="#000" opacity="0.12"></path>
    <rect x=${x1 - 8} y=${yU} width="5" height=${yB - 4 - yU} rx="2" fill="#f4f3ef"></rect>
    <path d="M${x0} ${y0 + 8} Q${x0} ${y0} ${x0 + 8} ${y0} H${x1 - 8} Q${x1} ${y0} ${x1} ${y0 + 8} V${yU} H${x0} Z" fill="url(#${P}-front)"></path>
    <path d="M${x0 + 2} ${y0 + 7} H${x1 - 2}" stroke="#000" stroke-opacity="0.08" stroke-width="0.8"></path>
    <rect x=${(x0 + x1) / 2 - 10} y=${y0 - 0.5} width="20" height="2" rx="1" fill="#d7d4ce"></rect>
    <rect x=${(x0 + x1) / 2 - 7} y=${y0 + 20} width="14" height="2.4" rx="1.2" fill="#b9b6b0"></rect>
    <path d="M${x0} ${yS} H${x1 - 6} Q${x1 + 1} ${yS} ${x1 + 1} ${yS + 7} V${yU - 7} Q${x1 + 1} ${yU} ${x1 - 6} ${yU} H${x0} Z"
      fill="url(#${P}-front)" stroke="#000" stroke-opacity="0.09" stroke-width="0.8"></path>
    <path d="M${x0} ${yU} H${x1 - 4}" stroke="#000" stroke-opacity="0.18" stroke-width="1.4"></path>
    <path d="M${x0} ${yU + 1.2} H${x1 - 4}" stroke="#fff" stroke-opacity="0.8" stroke-width="0.8"></path>
    <rect x=${x0} y=${y0 + 8} width="6" height=${yU - y0 - 8} fill="#fff" opacity="0.5"></rect>
    ${leuchte ? svg`<circle cx=${(x0 + x1) / 2} cy=${y0 + 14} r="1.8" fill=${leuchte}></circle>` : ""}
    ${drin ? roboter(x0 + 36, yB - 22, 52, leuchte) : ""}`;
}

/** Roboter allein, etwa für die Roboterwahl. Die Bauform ändert das Bild noch nicht. */
export function roboterBild(_form: Bauform, titel: string, leuchte?: string): SVGTemplateResult {
  return svg`<svg class="bild roboter-bild" viewBox="0 0 200 120" role="img" aria-label=${titel}>
    ${DEFS} ${roboter(100, 44, 88, leuchte)}
  </svg>`;
}

/**
 * Station mit Roboter, für den Kopf. Ist der Roboter unterwegs (`drin` falsch), steht die Station
 * leer und der Roboter fährt vorn links ins Bild.
 */
export function stationBild(_form: Bauform, titel: string, drin: boolean, leuchte?: string): SVGTemplateResult {
  return svg`<svg class="bild station-bild" viewBox="0 0 200 206" role="img" aria-label=${titel}>
    ${DEFS}
    ${drin ? station(true, leuchte) : svg`<g transform="translate(30 -2) scale(0.88)">${station(false, leuchte)}</g>`}
    ${drin ? "" : roboter(56, 170, 46, leuchte)}
  </svg>`;
}
