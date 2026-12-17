/**
 * Plastische Bilder der Roboter und Stationen für Kopf, Roboterwahl und Karte.
 *
 * Gezeichnet, nicht fotografiert: weiche Verläufe, Licht von oben links, ein Schatten am Boden.
 * So wirken die Geräte greifbar, ohne mit Details unruhig zu werden. Die Formen folgen den
 * weißen MOVA-Geräten der Reihen E30/E40 (runder Roboter mit Laserturm, hohe Station mit
 * Deckel oben und Einfahrt unten), sind aber kein genaues Abbild eines Modells.
 */
import { svg, type SVGTemplateResult } from "lit";

/** Bekannte Bauformen; alles Unbekannte bekommt die allgemeine. */
export type Bauform = "e40" | "e30" | "allgemein";

/** Bauform aus Modell oder Namen („MOVA E40 Ultra“ → e40). */
export function bauformVon(text: string | undefined): Bauform {
  const t = (text ?? "").toLowerCase();
  if (t.includes("e40")) return "e40";
  if (t.includes("e30")) return "e30";
  return "allgemein";
}

interface Farben {
  /** Blende vorn an der Station (E40 dunkles Glas, E30 hellgrau). */
  blende: [string, string];
  /** Kappe des Laserturms. */
  turm: [string, string];
}

const FARBEN: Record<Bauform, Farben> = {
  e40: { blende: ["#3a3b3f", "#16171a"], turm: ["#4a4b50", "#1b1c1f"] },
  e30: { blende: ["#e9e7e2", "#c9c5bd"], turm: ["#f4f3f0", "#bdb9b1"] },
  allgemein: { blende: ["#dcd9d3", "#b9b5ad"], turm: ["#5a5b60", "#25262a"] },
};

/** Gemeinsame Verläufe; `p` macht die IDs je Bauform eindeutig. */
function defs(p: string, f: Farben): SVGTemplateResult {
  return svg`<defs>
    <radialGradient id="${p}-top" cx="0.35" cy="0.25" r="0.85">
      <stop offset="0" stop-color="#ffffff"></stop>
      <stop offset="0.55" stop-color="#f1efea"></stop>
      <stop offset="1" stop-color="#d8d4cc"></stop>
    </radialGradient>
    <linearGradient id="${p}-side" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#cfcbc3"></stop>
      <stop offset="0.35" stop-color="#ebe8e2"></stop>
      <stop offset="0.75" stop-color="#d4d0c8"></stop>
      <stop offset="1" stop-color="#a9a59d"></stop>
    </linearGradient>
    <linearGradient id="${p}-bumper" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#5b5c61"></stop>
      <stop offset="1" stop-color="#2a2b2f"></stop>
    </linearGradient>
    <linearGradient id="${p}-turm" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${f.turm[0]}"></stop>
      <stop offset="1" stop-color="${f.turm[1]}"></stop>
    </linearGradient>
    <linearGradient id="${p}-front" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#e4e1db"></stop>
      <stop offset="0.25" stop-color="#fbfaf7"></stop>
      <stop offset="1" stop-color="#e6e3dd"></stop>
    </linearGradient>
    <linearGradient id="${p}-flank" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#cdc9c1"></stop>
      <stop offset="1" stop-color="#a8a49c"></stop>
    </linearGradient>
    <linearGradient id="${p}-deckel" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffffff"></stop>
      <stop offset="1" stop-color="#e2dfd8"></stop>
    </linearGradient>
    <linearGradient id="${p}-blende" x1="0" y1="0" x2="0.6" y2="1">
      <stop offset="0" stop-color="${f.blende[0]}"></stop>
      <stop offset="1" stop-color="${f.blende[1]}"></stop>
    </linearGradient>
    <linearGradient id="${p}-glanz" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#ffffff" stop-opacity="0.55"></stop>
      <stop offset="0.5" stop-color="#ffffff" stop-opacity="0"></stop>
    </linearGradient>
    <linearGradient id="${p}-einfahrt" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2b2b2e"></stop>
      <stop offset="1" stop-color="#4a4a4e"></stop>
    </linearGradient>
    <radialGradient id="${p}-schatten" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" style="stop-color: var(--ds-img-shadow, rgba(0,0,0,.5))"></stop>
      <stop offset="1" style="stop-color: var(--ds-img-shadow, rgba(0,0,0,.5))" stop-opacity="0"></stop>
    </radialGradient>
    <radialGradient id="${p}-boden" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" style="stop-color: var(--ds-img-floor, rgba(237,201,110,.1))"></stop>
      <stop offset="1" style="stop-color: var(--ds-img-floor, rgba(237,201,110,.1))" stop-opacity="0"></stop>
    </radialGradient>
  </defs>`;
}

/**
 * Roboter schräg von vorn oben. Mittelpunkt der Oberseite bei (cx, cy), Halbachse `r`.
 * `leuchte` färbt den Ring am Turm (Gold, wenn er arbeitet).
 */
function roboter(p: string, cx: number, cy: number, r: number, leuchte?: string): SVGTemplateResult {
  const ry = r * 0.46;
  const h = r * 0.24;
  const tr = r * 0.25;
  const tcy = cy - ry * 0.32;
  const th = r * 0.13;
  return svg`
    <ellipse cx=${cx} cy=${cy + h + ry * 0.35} rx=${r * 1.08} ry=${ry * 0.55} fill="url(#${p}-schatten)"></ellipse>
    <path d="M${cx - r} ${cy} v${h} a${r} ${ry} 0 0 0 ${2 * r} 0 v${-h} z" fill="url(#${p}-side)"></path>
    <path d="M${cx - r * 0.86} ${cy + ry * 0.5 + h * 0.2} a${r} ${ry} 0 0 0 ${r * 1.72} 0 l0 ${h * 0.65} a${r} ${ry} 0 0 1 ${-r * 1.72} 0 z"
      fill="url(#${p}-bumper)" opacity="0.92"></path>
    <ellipse cx=${cx} cy=${cy} rx=${r} ry=${ry} fill="url(#${p}-top)"></ellipse>
    <ellipse cx=${cx} cy=${cy + ry * 0.06} rx=${r * 0.8} ry=${ry * 0.78} fill="none" stroke="#000" stroke-opacity="0.07"
      stroke-width=${r * 0.012}></ellipse>
    <ellipse cx=${cx + r * 0.42} cy=${cy + ry * 0.38} rx=${r * 0.07} ry=${r * 0.035} fill="#d9d5ce"></ellipse>
    <path d="M${cx - tr} ${tcy} v${th} a${tr} ${tr * 0.45} 0 0 0 ${2 * tr} 0 v${-th} z" fill="url(#${p}-turm)"></path>
    ${leuchte
      ? svg`<path d="M${cx - tr} ${tcy + th * 0.55} a${tr} ${tr * 0.45} 0 0 0 ${2 * tr} 0" fill="none" stroke=${leuchte}
          stroke-width=${r * 0.03} stroke-linecap="round"></path>`
      : ""}
    <ellipse cx=${cx} cy=${tcy} rx=${tr} ry=${tr * 0.45} fill="url(#${p}-top)"></ellipse>
    <ellipse cx=${cx} cy=${tcy} rx=${tr * 0.62} ry=${tr * 0.28} fill="none" stroke="#000" stroke-opacity="0.08"
      stroke-width=${r * 0.012}></ellipse>
    <ellipse cx=${cx - r * 0.38} cy=${cy - ry * 0.45} rx=${r * 0.28} ry=${ry * 0.18} fill="#fff" opacity="0.6"></ellipse>`;
}

/** Station schräg von vorn, Roboter in der Einfahrt oder davor (unterwegs leer). */
function station(p: string, form: Bauform, drin: boolean, leuchte?: string): SVGTemplateResult {
  // Vorderseite 40..136 breit, 14..182 hoch; Flanke nach rechts hinten
  const x0 = 46;
  const x1 = 132;
  const y0 = form === "e30" ? 30 : 16;
  const y1 = 176;
  const tief = 22;
  const hoch = 12;
  const blendeBis = form === "e30" ? y0 + 46 : y0 + 66;
  return svg`
    <ellipse cx="100" cy="188" rx="92" ry="18" fill="url(#${p}-boden)"></ellipse>
    <ellipse cx="96" cy="182" rx="66" ry="9" fill="url(#${p}-schatten)"></ellipse>
    <path d="M${x1} ${y0 + 6} l${tief} ${-hoch} v${y1 - y0 - 6} l${-tief} ${hoch} z" fill="url(#${p}-flank)"></path>
    <path d="M${x0 + 8} ${y0} h${x1 - x0 - 8} l${tief} ${-hoch} h${-(x1 - x0) + 2} q-6 0 -10 ${hoch * 0.5} z" fill="url(#${p}-deckel)"></path>
    <rect x=${x0} y=${y0} width=${x1 - x0} height=${y1 - y0} rx="9" fill="url(#${p}-front)"></rect>
    <path d="M${x0 + 2} ${y0 + 22} h${x1 - x0 - 4}" stroke="#000" stroke-opacity="0.1" stroke-width="1"></path>
    <rect x=${x0 + 10} y=${y0 + 30} width=${x1 - x0 - 20} height=${blendeBis - y0 - 30} rx="6" fill="url(#${p}-blende)"></rect>
    <rect x=${x0 + 10} y=${y0 + 30} width=${x1 - x0 - 20} height=${blendeBis - y0 - 30} rx="6" fill="url(#${p}-glanz)"></rect>
    <circle cx=${(x0 + x1) / 2} cy=${y0 + 12} r="3" fill=${leuchte ?? "#cfcbc3"}></circle>
    <path d="M${x0 + 12} ${y1} v-40 q0 -10 10 -10 h${x1 - x0 - 44} q10 0 10 10 v40 z" fill="url(#${p}-einfahrt)"></path>
    <path d="M${x0 - 6} ${y1 + 2} h${x1 - x0 + 12} l6 6 h${-(x1 - x0) - 24} z" fill="#d7d3cb"></path>
    ${drin ? roboter(p, (x0 + x1) / 2 - 2, y1 - 6, 38, leuchte) : ""}`;
}

/** Roboter allein, etwa für die Roboterwahl. */
export function roboterBild(form: Bauform, titel: string, leuchte?: string): SVGTemplateResult {
  const p = `ds-${form}`;
  return svg`<svg class="bild roboter-bild" viewBox="0 0 200 130" role="img" aria-label=${titel}>
    ${defs(p, FARBEN[form])} ${roboter(p, 100, 58, 82, leuchte)}
  </svg>`;
}

/**
 * Station mit Roboter, für den Kopf. Ist der Roboter unterwegs (`drin` falsch), steht die Station
 * leer und der Roboter fährt vorn links ins Bild.
 */
export function stationBild(form: Bauform, titel: string, drin: boolean, leuchte?: string): SVGTemplateResult {
  const p = `ds-${form}`;
  return svg`<svg class="bild station-bild" viewBox="0 0 200 206" role="img" aria-label=${titel}>
    ${defs(p, FARBEN[form])}
    ${drin ? station(p, form, true, leuchte) : svg`<g transform="translate(26 -4) scale(0.9)">${station(p, form, false, leuchte)}</g>`}
    ${drin ? "" : roboter(p, 50, 178, 40, leuchte)}
  </svg>`;
}
