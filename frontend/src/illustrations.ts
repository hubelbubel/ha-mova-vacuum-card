/**
 * Eigene schematische Zeichnungen für die Verbrauchsteile: Roboter von unten, Roboter von oben
 * (Deckel offen) und Station. Das gemeinte Teil ist farbig, ein Ring zeigt, wo es sitzt.
 * Keine Fotos des Herstellers; die Form ist allgemein und nicht genau ein bestimmtes Modell.
 */
import { svg, type SVGTemplateResult } from "lit";
import type { View } from "./consumables";

/** Teil oder Behälter → [Ansicht, Gruppe der Zeichnung]. */
export const SPOT: Record<string, readonly [View, string]> = {
  main_brush: ["unten", "main_brush"],
  side_brush: ["unten", "side_brush"],
  sensor: ["unten", "sensor"],
  wheel: ["unten", "wheel"],
  mop_pad: ["unten", "mop_pad"],
  fluffing_roller: ["unten", "roller"],
  roller_mop_filter: ["unten", "roller"],
  filter: ["oben", "filter"],
  filter_cleaning: ["oben", "filter"],
  onboard_dirty_water_tank: ["oben", "onboard_tank"],
  silver_ion: ["station", "silver_ion"],
  tank_filter: ["station", "tank_filter"],
  squeegee: ["station", "squeegee"],
  detergent: ["station", "detergent"],
  dirty_water_channel: ["station", "channel"],
  deodorizer: ["station", "deodorizer"],
  water_outlet_filter: ["station", "outlet_filter"],
  track_cleaning: ["station", "track"],
  washboard_cleaning: ["station", "washboard"],
  antiscalant: ["station", "antiscalant"],
  clean_tank: ["station", "clean_tank"],
  dirty_tank: ["station", "dirty_tank"],
  dust_bag: ["station", "dust_bag"],
};

/** Mittelpunkt und Radius des Rings je Gruppe. */
const RING: Record<string, readonly [number, number, number]> = {
  main_brush: [80, 80, 40],
  side_brush: [36, 44, 24],
  sensor: [80, 30, 62],
  wheel: [80, 92, 70],
  mop_pad: [80, 116, 44],
  roller: [80, 141, 34],
  filter: [80, 87, 28],
  onboard_tank: [80, 120, 34],
  silver_ion: [52, 41, 16],
  tank_filter: [57, 64, 18],
  squeegee: [80, 146, 36],
  detergent: [111, 95, 16],
  channel: [116, 137, 16],
  deodorizer: [103, 26, 16],
  outlet_filter: [44, 130, 12],
  track: [80, 138, 58],
  washboard: [80, 132, 34],
  antiscalant: [49, 95, 16],
  clean_tank: [57, 44, 30],
  dirty_tank: [103, 44, 30],
  dust_bag: [80, 95, 22],
};

const cls = (key: string, hi: string) => (key === hi ? "piece hi" : "piece");

function unten(hi: string): SVGTemplateResult {
  return svg`
    <circle class="body" cx="80" cy="80" r="70"></circle>
    <path class="front" d="M80 14 l-6 8 h12 z"></path>
    <g class=${cls("sensor", hi)}>
      <rect x="34" y="24" width="12" height="6" rx="2"></rect>
      <rect x="114" y="24" width="12" height="6" rx="2"></rect>
      <rect x="15" y="58" width="6" height="12" rx="2"></rect>
      <rect x="139" y="58" width="6" height="12" rx="2"></rect>
    </g>
    <g class=${cls("wheel", hi)}>
      <rect x="16" y="76" width="12" height="32" rx="5"></rect>
      <rect x="132" y="76" width="12" height="32" rx="5"></rect>
      <circle cx="80" cy="32" r="6"></circle>
    </g>
    <g class=${cls("side_brush", hi)}>
      <path d="M36 44 L36 22 M36 44 L17 55 M36 44 L55 55" stroke-width="3" stroke-linecap="round"></path>
      <circle cx="36" cy="44" r="5"></circle>
    </g>
    <g class=${cls("main_brush", hi)}>
      <rect x="46" y="72" width="68" height="16" rx="8"></rect>
      <path d="M52 84 l5 -8 l5 8 l5 -8 l5 8 l5 -8 l5 8 l5 -8 l5 8 l5 -8 l5 8 l5 -8 l4 6" fill="none"></path>
    </g>
    <g class=${cls("mop_pad", hi)}>
      <circle cx="56" cy="116" r="16"></circle>
      <circle cx="104" cy="116" r="16"></circle>
      <circle class="inner" cx="56" cy="116" r="8"></circle>
      <circle class="inner" cx="104" cy="116" r="8"></circle>
    </g>
    <g class=${cls("roller", hi)}>
      <rect x="52" y="136" width="56" height="10" rx="5"></rect>
      <path d="M60 136 v10 M70 136 v10 M80 136 v10 M90 136 v10 M100 136 v10" fill="none"></path>
    </g>`;
}

function oben(hi: string): SVGTemplateResult {
  return svg`
    <circle class="body" cx="80" cy="80" r="70"></circle>
    <path class="front" d="M80 14 l-6 8 h12 z"></path>
    <circle class="body" cx="80" cy="38" r="13"></circle>
    <circle class="body" cx="80" cy="38" r="6"></circle>
    <rect class="body" x="44" y="62" width="72" height="74" rx="10"></rect>
    <rect class="body" x="50" y="68" width="60" height="40" rx="6"></rect>
    <g class=${cls("filter", hi)}>
      <rect x="58" y="74" width="44" height="26" rx="3"></rect>
      <path d="M64 74 v26 M70 74 v26 M76 74 v26 M82 74 v26 M88 74 v26 M94 74 v26" fill="none"></path>
    </g>
    <g class=${cls("onboard_tank", hi)}>
      <rect x="50" y="112" width="60" height="18" rx="5"></rect>
      <path d="M56 123 q6 -5 12 0 t12 0 t12 0 t12 0" fill="none"></path>
    </g>`;
}

function station(hi: string): SVGTemplateResult {
  return svg`
    <rect class="body" x="28" y="8" width="104" height="154" rx="12"></rect>
    <g class=${cls("clean_tank", hi)}>
      <rect x="36" y="16" width="42" height="56" rx="6"></rect>
      <path d="M40 30 q5 -4 10 0 t10 0 t10 0 t6 0" fill="none"></path>
    </g>
    <g class=${cls("silver_ion", hi)}><rect x="47" y="33" width="10" height="18" rx="5"></rect></g>
    <g class=${cls("tank_filter", hi)}>
      <rect x="44" y="60" width="26" height="8" rx="2"></rect>
      <path d="M50 60 v8 M56 60 v8 M62 60 v8" fill="none"></path>
    </g>
    <g class=${cls("dirty_tank", hi)}>
      <rect x="82" y="16" width="42" height="56" rx="6"></rect>
      <path d="M86 50 q5 -4 10 0 t10 0 t10 0 t6 0" fill="none"></path>
    </g>
    <g class=${cls("deodorizer", hi)}><rect x="92" y="22" width="22" height="8" rx="3"></rect></g>
    <rect class="body" x="36" y="78" width="88" height="34" rx="6"></rect>
    <g class=${cls("antiscalant", hi)}>
      <rect x="42" y="86" width="14" height="22" rx="4"></rect><rect x="46" y="81" width="6" height="5" rx="1"></rect>
    </g>
    <g class=${cls("dust_bag", hi)}>
      <path d="M64 84 h32 l-3 24 h-26 z"></path><path d="M72 84 v-3 h16 v3" fill="none"></path>
    </g>
    <g class=${cls("detergent", hi)}>
      <rect x="104" y="86" width="14" height="22" rx="4"></rect><rect x="108" y="81" width="6" height="5" rx="1"></rect>
    </g>
    <rect class="body" x="36" y="120" width="88" height="36" rx="6"></rect>
    <g class=${cls("track", hi)}>
      <rect x="31" y="118" width="4" height="40" rx="2"></rect>
      <rect x="125" y="118" width="4" height="40" rx="2"></rect>
    </g>
    <g class=${cls("outlet_filter", hi)}>
      <rect x="39" y="124" width="10" height="12" rx="2"></rect><path d="M39 130 h10 M44 124 v12" fill="none"></path>
    </g>
    <g class=${cls("washboard", hi)}>
      <rect x="52" y="124" width="56" height="16" rx="3"></rect>
      <path d="M58 124 v16 M64 124 v16 M70 124 v16 M76 124 v16 M82 124 v16 M88 124 v16 M94 124 v16 M100 124 v16" fill="none"></path>
    </g>
    <g class=${cls("squeegee", hi)}><rect x="48" y="144" width="64" height="5" rx="2"></rect></g>
    <g class=${cls("channel", hi)}><rect x="112" y="124" width="8" height="26" rx="3"></rect></g>`;
}

const VIEWS: Record<View, (hi: string) => SVGTemplateResult> = { unten, oben, station };

/** Zeichnung mit hervorgehobenem Teil (oder Behälter); `title` für Screenreader. */
export function illustration(key: string, title: string): SVGTemplateResult | undefined {
  const spot = SPOT[key];
  if (!spot) return undefined;
  const [view, group] = spot;
  const ring = RING[group];
  const height = view === "station" ? 170 : 160;
  return svg`<svg class="illustration" viewBox="0 0 160 ${height}" role="img" aria-label=${title}>
    ${VIEWS[view](group)}
    ${ring ? svg`<circle class="ring" cx=${ring[0]} cy=${ring[1]} r=${ring[2]}></circle>` : ""}
  </svg>`;
}
