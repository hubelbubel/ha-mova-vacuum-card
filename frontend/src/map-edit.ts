/**
 * Karteneditor, reine Funktionen ohne DOM und ohne Anfragen (Test: `test/map-edit.test.ts`).
 *
 * Was hinausgeht, prüft das Add-on (`ha-mova-local`, `mova_local/mapedit.py`); der Test „wie MOVA Hub sie
 * annimmt“ hat dort in `tests/test_ui_app.py` ein Gegenstück. Koordinaten: Roboter-Millimeter [x, y], y nach oben. Gezeichnet wird in denselben
 * Einheiten mit umgedrehtem y: (x, -y).
 */

export type Pt = [number, number];
export type Box = [number, number, number, number];
type Pair = readonly [de: string, en: string];

export interface MapRoom {
  id: number;
  name: string;
  type: number;
  hidden?: boolean;
  color?: number | null;
  x0: number | null;
  y0: number | null;
  x1: number | null;
  y1: number | null;
  x: number | null;
  y: number | null;
}

export interface SavedMap {
  map_id: number;
  name: string;
  selected: boolean;
}

/** Antwort von GET /api/map des Add-ons (nur die hier genutzten Felder). */
export interface MapData {
  map: boolean;
  version: number | string;
  live_frame_id?: number | null;
  destructive_enabled?: boolean;
  map_id: number;
  name: string;
  rotation?: number | null;
  left: number;
  top: number;
  grid: number;
  width: number;
  height: number;
  maps: SavedMap[];
  rooms: MapRoom[];
  charger?: { x: number; y: number } | null;
  robot?: { x: number; y: number; a?: number | null } | null;
  lists?: Record<string, { box: number[] | null; raw: any }[] | null> | null;
  carpets?: { box: number[] | null; id: any; type: number; shape?: any; raw?: any }[] | null;
  furniture?:
    | { id: any; type: number; x0: number; y0: number; x1: number; y1: number; angle?: number; edit_type?: number; raw?: any }[]
    | null;
}

export interface Item {
  uid: string;
  kind: Kind;
  box: Box | null;
  raw: any;
  from: Box | null;
  angle: number;
  id: any;
  type: number | null;
  round: boolean;
  /** Nur anzeigen: Der Roboter meldet es in einer Form, die sich nicht zurückschreiben lässt. */
  fixed: boolean;
  /** Lässt sich an den Ecken ziehen. */
  sized: boolean;
}

export interface View {
  k: number;
  x: number;
  y: number;
  turn: number;
}

export interface Request {
  route: Route;
  body: Record<string, any>;
}

/** Antwort einer Anfrage an das Add-on; status 0: keine Verbindung. */
export interface Res {
  status: number;
  daten: any;
}

export interface Drawing {
  rooms: Record<number, string>;
  base: string;
  box: Box | null;
}

// Umrisse der Räume

export function unpack(cells: readonly number[], size: number): Uint8Array {
  const out = new Uint8Array(size);
  let at = 0;
  for (let i = 0; i + 1 < cells.length; i += 2) {
    out.fill(cells[i], at, at + cells[i + 1]);
    at += cells[i + 1];
  }
  return out;
}

/** Geschlossene Linien aus Gitterpunkten [Spalte, Zeile] um die Zellen, die `inside` annimmt (Löcher auch). */
export function outlines(grid: Uint8Array, width: number, height: number, inside: (v: number) => boolean): Pt[][] {
  const is = (x: number, y: number) => x >= 0 && y >= 0 && x < width && y < height && inside(grid[y * width + x]);
  const next = new Map<number, number[]>();
  const w = width + 1;
  const edge = (x0: number, y0: number, x1: number, y1: number) => {
    const k = y0 * w + x0, v = y1 * w + x1;
    const ends = next.get(k);
    if (ends) ends.push(v);
    else next.set(k, [v]);
  };
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (!is(x, y)) continue;
      if (!is(x, y - 1)) edge(x, y, x + 1, y);
      if (!is(x + 1, y)) edge(x + 1, y, x + 1, y + 1);
      if (!is(x, y + 1)) edge(x + 1, y + 1, x, y + 1);
      if (!is(x - 1, y)) edge(x, y + 1, x, y);
    }
  }
  const loops: Pt[][] = [];
  for (const [start, ends] of next) {
    while (ends.length) {
      const loop: Pt[] = [];
      let at = start;
      do {
        loop.push([at % w, Math.floor(at / w)]);
        at = next.get(at)!.pop()!;
      } while (at !== start);
      loops.push(loop);
    }
  }
  return loops;
}

function away(p: Pt, a: Pt, b: Pt): number {
  const dx = b[0] - a[0], dy = b[1] - a[1], n = Math.hypot(dx, dy);
  return n ? Math.abs((p[0] - a[0]) * dy - (p[1] - a[1]) * dx) / n : Math.hypot(p[0] - a[0], p[1] - a[1]);
}

/** Douglas-Peucker auf einer offenen Linie: Die Treppe einer schrägen Wand wird eine Linie. */
export function simplify(points: Pt[], eps: number): Pt[] {
  if (points.length < 3) return points.slice();
  const keep = new Uint8Array(points.length), todo: Pt[] = [[0, points.length - 1]];
  keep[0] = keep[points.length - 1] = 1;
  while (todo.length) {
    const [a, b] = todo.pop()!;
    let best = 0, at = -1;
    for (let i = a + 1; i < b; i++) {
      const d = away(points[i], points[a], points[b]);
      if (d > best) {
        best = d;
        at = i;
      }
    }
    if (best > eps) {
      keep[at] = 1;
      todo.push([a, at], [at, b]);
    }
  }
  return points.filter((_p, i) => keep[i]);
}

export function simplifyLoop(loop: Pt[], eps: number): Pt[] {
  let far = 0, at = 0;
  loop.forEach((p, i) => {
    const d = Math.hypot(p[0] - loop[0][0], p[1] - loop[0][1]);
    if (d > far) {
      far = d;
      at = i;
    }
  });
  const half = simplify(loop.slice(0, at + 1), eps), rest = simplify([...loop.slice(at), loop[0]], eps);
  return [...half, ...rest.slice(1, -1)];
}

export function pathOf(loops: Pt[][], m: MapData): string {
  return loops.map(l => "M" + l.map(([c, r]) => (m.left + c * m.grid) + " " + -(m.top + r * m.grid)).join("L") + "Z").join("");
}

/** Pfade der Räume, dazu alles, was der Roboter kennt (`base`), und dessen Rahmen in mm. */
export function drawing(m: MapData, grid: Uint8Array): Drawing {
  const ids = [...new Set(grid)].filter(v => v >= 1 && v <= 63), rooms: Record<number, string> = {};
  const shape = (inside: (v: number) => boolean, eps: number, least: number) => outlines(grid, m.width, m.height, inside)
    .filter(l => l.length >= least).map(l => simplifyLoop(l, eps)).filter(l => l.length > 2);
  for (const id of ids) rooms[id] = pathOf(shape(v => v === id, 0.95, 8), m);
  const base = shape(v => v !== 0, 0.95, 8);
  const all = base.flat();
  const box: Box | null = all.length ? [m.left + Math.min(...all.map(p => p[0])) * m.grid, m.top + Math.min(...all.map(p => p[1])) * m.grid,
    m.left + Math.max(...all.map(p => p[0])) * m.grid, m.top + Math.max(...all.map(p => p[1])) * m.grid] : null;
  return {rooms, base: pathOf(base, m), box};
}

export function roomAt(m: MapData, grid: Uint8Array, [x, y]: Pt): number | null {
  const c = Math.floor((x - m.left) / m.grid), r = Math.floor((y - m.top) / m.grid);
  if (c < 0 || r < 0 || c >= m.width || r >= m.height) return null;
  const v = grid[r * m.width + c];
  return v >= 1 && v <= 63 ? v : null;
}

// Ausschnitt: Bildschirm = Drehung(Maßstab · (x, -y)) + Verschiebung

export const TURN: Record<number, Pt> = {0: [1, 0], 90: [0, 1], 180: [-1, 0], 270: [0, -1]};

export function toScreen(v: View, [x, y]: Pt): Pt {
  const [c, s] = TURN[v.turn], X = x * v.k, Y = -y * v.k;
  return [c * X - s * Y + v.x, s * X + c * Y + v.y];
}

export function toMap(v: View, [x, y]: Pt): Pt {
  const [c, s] = TURN[v.turn], X = x - v.x, Y = y - v.y;
  return [(c * X + s * Y) / v.k, -(-s * X + c * Y) / v.k];
}

/** Der Ausschnitt, der `box` in width × height zeigt; pad = [oben, rechts, unten, links] bleibt frei. */
export function fit(box: Box, width: number, height: number, pad: Box, turn: number): View {
  const w = Math.max(1, box[2] - box[0]), h = Math.max(1, box[3] - box[1]), flat = turn % 180 === 0;
  const W = Math.max(40, width - pad[1] - pad[3]), H = Math.max(40, height - pad[0] - pad[2]);
  const v = {k: Math.min(W / (flat ? w : h), H / (flat ? h : w)), x: 0, y: 0, turn};
  const [cx, cy] = toScreen(v, [(box[0] + box[2]) / 2, (box[1] + box[3]) / 2]);
  return {...v, x: pad[3] + W / 2 - cx, y: pad[0] + H / 2 - cy};
}

export function zoom(v: View, factor: number, [x, y]: Pt, least: number, most: number): View {
  const k = Math.min(most, Math.max(least, v.k * factor)), f = k / v.k;
  return {...v, k, x: x - (x - v.x) * f, y: y - (y - v.y) * f};
}

// Was sich bearbeiten lässt

export type Kind =
  | "no_go" | "no_mop" | "walls" | "passable" | "impassable" | "ramps" | "curtains" | "low_lying" | "carpet" | "furniture";
export type Route = "zones" | "thresholds" | "curtains" | "low_lying" | "carpets" | "furniture";

export interface KindDef {
  name: Pair;
  hint: Pair;
  icon: string;
  shape: "rect" | "line";
  /** Adresse, die diese Teile annimmt, und der Name ihrer Liste dort. */
  route: Route;
  key: string | null;
  /** Mehr nimmt der Roboter nicht an. */
  max: number;
  size: Pt;
}

export const KINDS: Record<Kind, KindDef> = {
  no_go: { name: ["Sperrzone", "No-go zone"], hint: ["Hier fährt der Roboter nie", "The robot never goes here"], icon: "mdi:cancel", shape: "rect", route: "zones", key: "no_go", max: 50, size: [1000, 1000] },
  no_mop: { name: ["Wischverbot", "No-mop zone"], hint: ["Hier wird nur gesaugt", "Vacuum only"], icon: "mdi:water-off-outline", shape: "rect", route: "zones", key: "no_mop", max: 50, size: [1200, 1000] },
  walls: { name: ["Virtuelle Wand", "Virtual wall"], hint: ["Linie, die er nicht überquert", "A line it does not cross"], icon: "mdi:wall", shape: "line", route: "zones", key: "walls", max: 50, size: [1200, 0] },
  passable: { name: ["Schwelle", "Threshold"], hint: ["Darf überfahren werden", "May be crossed"], icon: "mdi:check-underline", shape: "line", route: "thresholds", key: "passable", max: 20, size: [900, 0] },
  impassable: { name: ["Hohe Schwelle", "High threshold"], hint: ["Nicht überfahren", "Do not cross"], icon: "mdi:close-outline", shape: "line", route: "thresholds", key: "impassable", max: 20, size: [900, 0] },
  ramps: { name: ["Rampe", "Ramp"], hint: ["Schräge zwischen Räumen", "Slope between rooms"], icon: "mdi:slope-uphill", shape: "rect", route: "thresholds", key: "ramps", max: 20, size: [800, 500] },
  curtains: { name: ["Vorhang", "Curtain"], hint: ["Darf durchfahren werden", "May be driven through"], icon: "mdi:curtains", shape: "line", route: "curtains", key: "lines", max: 10, size: [1200, 0] },
  low_lying: { name: ["Niedrige Stelle", "Low area"], hint: ["Unter Sofa oder Bett", "Under a sofa or bed"], icon: "mdi:arrow-collapse-down", shape: "rect", route: "low_lying", key: "areas", max: 20, size: [1500, 900] },
  carpet: { name: ["Teppich", "Carpet"], hint: ["Den er nicht selbst erkennt", "One it does not detect"], icon: "mdi:rug", shape: "rect", route: "carpets", key: null, max: 20, size: [1600, 1200] },
  furniture: { name: ["Möbel", "Furniture"], hint: ["Sofa, Tisch, Bett und mehr", "Sofa, table, bed and more"], icon: "mdi:sofa-outline", shape: "rect", route: "furniture", key: null, max: 30, size: [1000, 1000] },
};
export const ALL_KINDS = Object.keys(KINDS) as Kind[];
export const LIST_KINDS: readonly Kind[] = ["no_go", "no_mop", "walls", "passable", "impassable", "ramps", "curtains", "low_lying"];
/** mm, kürzeste Seite eines neuen oder geänderten Teils. */
export const LEAST = 100;

/** Möbelart: Name, Breite, Tiefe in mm (Katalog des Herstellers, `mapdata.FURNITURE` des Add-ons). */
export const FURNITURE: Record<number, readonly [Pair, number, number]> = {
  1: [["Einzelbett", "Single bed"], 1000, 2000], 2: [["Doppelbett", "Double bed"], 1500, 2000], 3: [["Sessel", "Armchair"], 800, 700],
  4: [["Sofa, 2 Sitze", "Sofa, 2 seats"], 1400, 600], 5: [["Sofa, 3 Sitze", "Sofa, 3 seats"], 2300, 700], 24: [["Ecksofa", "Corner sofa"], 2800, 1700],
  6: [["Esstisch", "Dining table"], 1200, 800], 8: [["Couchtisch, rund", "Coffee table, round"], 1000, 1000],
  25: [["Couchtisch, eckig", "Coffee table, square"], 800, 800], 7: [["Nachttisch", "Nightstand"], 500, 400], 18: [["TV-Schrank", "TV cabinet"], 1600, 300],
  19: [["Bücherregal", "Bookshelf"], 800, 300], 21: [["Kleiderschrank", "Wardrobe"], 2000, 600], 20: [["Schuhschrank", "Shoe cabinet"], 800, 400],
  23: [["Standspiegel", "Standing mirror"], 800, 400], 14: [["Kühlschrank", "Fridge"], 600, 600], 15: [["Waschmaschine", "Washing machine"], 600, 600],
  17: [["Klimagerät", "Air conditioner"], 400, 400], 9: [["Toilette", "Toilet"], 400, 600], 22: [["Pflanzen", "Plants"], 300, 300],
  11: [["Tierbett", "Pet bed"], 500, 400], 12: [["Futternapf", "Pet bowl"], 400, 200], 10: [["Katzenklo, offen", "Litter box, open"], 300, 500],
  16: [["Katzenklo, zu", "Litter box, closed"], 300, 500], 13: [["Tierunterlage", "Pet mat"], 400, 600],
};

const numbers = (v: any, n: number): boolean => Array.isArray(v) && v.length >= n && v.slice(0, n).every((x) => typeof x === "number");

function ofList(kind: Kind, item: { box: number[] | null; raw: any }, n: number): Item {
  const quad = kind === "low_lying", ok = numbers(item.box, 4) && numbers(item.raw, quad ? 8 : 4);
  const turned = !quad && KINDS[kind].shape === "rect" && ok && item.raw.length > 4 && typeof item.raw[4] === "number" ? item.raw[4] : 0;
  return {uid: kind + n, kind, box: ok ? (item.box!.slice() as Box) : null, raw: item.raw, from: ok ? (item.box!.slice() as Box) : null,
          angle: turned, id: null, type: null, round: false, fixed: !ok, sized: ok && turned % 360 === 0};
}

/** Alle Teile der Karte. Eine Liste, die der Roboter nicht meldet, ergibt keine; `canAdd` sagt dann nein. */
export function itemsOf(m: MapData): Item[] {
  const out: Item[] = [], lists = m.lists || {};
  for (const kind of LIST_KINDS) (lists[kind] || []).forEach((item, n) => out.push(ofList(kind, item, n)));
  (m.carpets || []).forEach((c, n) => {
    const ok = numbers(c.box, 4) && typeof c.id === "number" && [5, 6, 7].includes(c.type);
    out.push({uid: "carpet" + n, kind: "carpet", box: numbers(c.box, 4) ? (c.box!.map(Math.round) as Box) : null, raw: c.raw, from: null,
              angle: 0, id: c.id, type: c.type, round: c.shape === "ellipse" || c.shape === 1, fixed: !ok, sized: ok});
  });
  (m.furniture || []).forEach((f, n) => {
    if (f.edit_type === 3) return;
    const box: Box = [f.x0, f.y0, f.x1, f.y1], ok = numbers(box, 4) && f.type in FURNITURE;
    out.push({uid: "furniture" + n, kind: "furniture", box: numbers(box, 4) ? box : null, raw: f.raw, from: null, angle: f.angle || 0,
              id: f.id, type: f.type, round: false, fixed: !ok, sized: false});
  });
  return out;
}

export function canAdd(m: MapData, kind: Kind): boolean {
  if (kind === "carpet") return Array.isArray(m.carpets);
  if (kind === "furniture") return Array.isArray(m.furniture);
  return !!(m.lists && Array.isArray(m.lists[kind]));
}

export function newItem(kind: Kind, uid: string, [x, y]: Pt, type?: number): Item {
  const f = kind === "furniture" ? FURNITURE[type!] : null, [w, h] = f ? [f[1], f[2]] : KINDS[kind].size;
  const X = Math.round(x / 10) * 10, Y = Math.round(y / 10) * 10;
  return {uid, kind, box: [X - w / 2, Y - h / 2, X + w / 2, Y + h / 2], raw: null, from: null, angle: 0, id: null,
          type: kind === "carpet" ? 6 : f ? Number(type) : null, round: false, fixed: false, sized: !f};
}

export function sizeText(item: Pick<Item, "kind" | "box">, komma = true): string {
  const m = (v: number) => (Math.abs(v) / 1000).toFixed(2).replace(".", komma ? "," : ".");
  const b = item.box;
  if (!b) return "";
  if (KINDS[item.kind].shape === "line") return `${m(Math.hypot(b[2] - b[0], b[3] - b[1]))} m`;
  return `${m(b[2] - b[0])} × ${m(b[3] - b[1])} m`;
}

export function moved(item: Item, dx: number, dy: number): Item {
  const b = item.box!;
  dx = Math.round(dx);
  dy = Math.round(dy);
  return {...item, box: [b[0] + dx, b[1] + dy, b[2] + dx, b[3] + dy]};
}

/** Ecke n (0 links unten, 1 rechts unten, 2 rechts oben, 3 links oben) oder Ende n einer Linie an einen Punkt gezogen. */
export function resized(item: Item, n: number, [x, y]: Pt): Item {
  const b = item.box!.slice() as Box, X = Math.round(x), Y = Math.round(y);
  if (KINDS[item.kind].shape === "line") {
    const o = n ? [b[0], b[1]] : [b[2], b[3]], near = 60; // fast waagrecht oder senkrecht: einrasten
    const p = [Math.abs(X - o[0]) < near ? o[0] : X, Math.abs(Y - o[1]) < near ? o[1] : Y];
    if (Math.hypot(p[0] - o[0], p[1] - o[1]) < LEAST) return item;
    return {...item, box: (n ? [...o, ...p] : [...p, ...o]) as Box};
  }
  if (n === 0 || n === 3) b[0] = Math.min(X, b[2] - LEAST);
  else b[2] = Math.max(X, b[0] + LEAST);
  if (n < 2) b[1] = Math.min(Y, b[3] - LEAST);
  else b[3] = Math.max(Y, b[1] + LEAST);
  return {...item, box: b};
}

export function corners(item: Item): Pt[] {
  const b = item.box!;
  return KINDS[item.kind].shape === "line" ? [[b[0], b[1]], [b[2], b[3]]] : [[b[0], b[1]], [b[2], b[1]], [b[2], b[3]], [b[0], b[3]]];
}

/** Vierteldrehung wie in der App: Breite und Tiefe tauschen um die Mitte. */
export function turned(item: Item): Item {
  const b = item.box!, x = (b[0] + b[2]) / 2, y = (b[1] + b[3]) / 2, w = b[3] - b[1], h = b[2] - b[0];
  return {...item, angle: (item.angle + 270) % 360, box: [x - w / 2, y - h / 2, x + w / 2, y + h / 2]};
}

/** Abstand eines Punkts zu einem Teil in mm; 0 innerhalb. */
export function distance(item: Item, [x, y]: Pt): number {
  const b = item.box;
  if (!b) return Infinity;
  if (KINDS[item.kind].shape === "line") {
    const dx = b[2] - b[0], dy = b[3] - b[1], n = dx * dx + dy * dy;
    const t = n ? Math.max(0, Math.min(1, ((x - b[0]) * dx + (y - b[1]) * dy) / n)) : 0;
    return Math.hypot(x - b[0] - t * dx, y - b[1] - t * dy);
  }
  return Math.hypot(Math.max(b[0] - x, 0, x - b[2]), Math.max(b[1] - y, 0, y - b[3]));
}

/** Das Teil unter einem Punkt (bis `near` mm daneben): zuerst das kleinste, dann das nächste. */
export function hit(items: readonly Item[], point: Pt, near: number): Item | null {
  const area = (i: Item) => (KINDS[i.kind].shape === "line" ? 0 : (i.box![2] - i.box![0]) * (i.box![3] - i.box![1]));
  return items.filter(i => i.box && distance(i, point) <= near)
    .sort((a, b) => area(a) - area(b) || distance(a, point) - distance(b, point))[0] || null;
}

// Was gesendet wird

const whole = (v: Box) => v.map(Math.round) as Box;
const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

/**
 * Ein Teil, wie es die Liste des Roboters erwartet: unberührt genau wie gemeldet; verschoben in der Form des
 * Roboters (Winkel, Reihenfolge der Ecken); alles andere als Rechteck.
 */
export function wire(item: Item): any {
  if (item.raw !== null && item.raw !== undefined && (!item.from || same(item.from, item.box))) return item.raw;
  const b = item.box!, f = item.from, quad = item.kind === "low_lying", rect = KINDS[item.kind].shape === "rect";
  if (f && b[2] - b[0] === f[2] - f[0] && b[3] - b[1] === f[3] - f[1]) {
    const d = [b[0] - f[0], b[1] - f[1]], n = quad ? 8 : 4;
    const out = item.raw.slice(0, n).map((v: number, i: number) => Math.round(v + d[i % 2]));
    return rect && !quad && item.raw.length > 4 ? [...out, Math.round(item.raw[4])] : out;
  }
  const w = whole(b);
  return quad ? [w[0], w[1], w[2], w[1], w[2], w[3], w[0], w[3]] : w;
}

export function carpetSpec(item: Item) {
  const b = whole(item.box!);
  return item.round ? {shape: "ellipse", coords: [Math.round((b[0] + b[2]) / 2), Math.round((b[1] + b[3]) / 2),
                                                  Math.max(1, Math.round((b[2] - b[0]) / 2)), Math.max(1, Math.round((b[3] - b[1]) / 2))], type: item.type}
    : {shape: "rect", coords: b, type: item.type};
}

const centre = (b: Box) => [Math.round((b[0] + b[2]) / 2), Math.round((b[1] + b[3]) / 2)];

/** Je Adresse, deren Teile sich geändert haben, eine Anfrage. m: die Karte, von der die Teile stammen. */
export function requests(m: MapData, items: readonly Item[]): Request[] {
  const before = itemsOf(m), out: Request[] = [], ofKind = (list: readonly Item[], k: Kind) => list.filter(i => i.kind === k);
  for (const route of ["zones", "thresholds", "curtains", "low_lying"] as const) {
    const body: Record<string, any> = {map_id: m.map_id};
    for (const kind of LIST_KINDS.filter(k => KINDS[k].route === route)) {
      const now = ofKind(items, kind).map(wire);
      if (!same(now, ofKind(before, kind).map(wire))) body[KINDS[kind].key!] = now;
    }
    if (Object.keys(body).length > 1) out.push({route, body});
  }
  const byId = (kind: Kind) => new Map(ofKind(before, kind).map(i => [i.id, i]));
  const old = byId("carpet"), rugs = ofKind(items, "carpet"), key = (i: Item) => JSON.stringify([i.box, i.type, i.round]);
  const changed = rugs.filter(i => !i.fixed && (i.id === null || key(i) !== key(old.get(i.id)!)));
  const kept = new Set(rugs.filter(i => i.id !== null && !changed.includes(i)).map(i => i.id));
  const remove = [...old.values()].filter(i => !i.fixed && !kept.has(i.id)).map(i => i.id);
  if (changed.length || remove.length) {
    out.push({route: "carpets", body: {map_id: m.map_id, ...(changed.length ? {add: changed.map(carpetSpec)} : {}),
                                       ...(remove.length ? {remove} : {})}});
  }
  const had = byId("furniture"), things = ofKind(items, "furniture").filter(i => !i.fixed), body: Record<string, any> = {map_id: m.map_id};
  const place = (i: Item) => ({x: centre(i.box!)[0], y: centre(i.box!)[1], angle: i.angle});
  const add = things.filter(i => i.id === null).map(i => ({type: i.type, ...place(i)}));
  const move = things.filter(i => i.id !== null && !same([i.box, i.angle], [had.get(i.id)?.box, had.get(i.id)?.angle]))
    .map(i => ({id: i.id, ...place(i)}));
  const gone = [...had.values()].filter(i => !i.fixed && !things.some(t => t.id === i.id)).map(i => i.id);
  if (add.length) body.add = add;
  if (move.length) body.move = move;
  if (gone.length) body.remove = gone;
  if (move.length || gone.length) body.read = (m.furniture || []).map(f => f.raw);
  if (Object.keys(body).length > 1) out.push({route: "furniture", body});
  return out;
}

/** Wie viele Teile dazugekommen, geändert oder entfernt sind. */
export function changes(m: MapData, items: readonly Item[]): number {
  const old = new Map(itemsOf(m).map(i => [i.uid, i])), look = (i: Item) => JSON.stringify([i.box, i.angle, i.type, i.round]);
  let n = 0;
  for (const i of items) {
    if (!old.has(i.uid) || look(old.get(i.uid)!) !== look(i)) n++;
    old.delete(i.uid);
  }
  return n + old.size;
}

// Namen und Texte

export const ROOM_TYPES: Record<number, Pair> = {
  1: ["Wohnzimmer", "Living room"], 2: ["Hauptschlafzimmer", "Primary bedroom"], 3: ["Arbeitszimmer", "Study"], 4: ["Küche", "Kitchen"],
  5: ["Esszimmer", "Dining room"], 6: ["Bad", "Bathroom"], 7: ["Balkon", "Balcony"], 8: ["Flur", "Corridor"],
  9: ["Hauswirtschaftsraum", "Utility room"], 10: ["Abstellraum", "Closet"], 11: ["Besprechungsraum", "Meeting room"], 12: ["Büro", "Office"],
  13: ["Fitnessraum", "Fitness area"], 14: ["Freizeitraum", "Recreation area"], 15: ["Schlafzimmer", "Secondary bedroom"],
};

/** Ein Raum mit Art trägt den englischen Namen des Herstellers; ohne Name und Art heißt er „Room <id>“. */
export function roomName(r: Pick<MapRoom, "id" | "name" | "type">, de = true): string {
  const n = / (\d+)$/.exec(r.name);
  const type = ROOM_TYPES[r.type];
  if (type) return type[de ? 0 : 1] + (n ? ` ${n[1]}` : "");
  return r.name === `Room ${r.id}` ? `${de ? "Raum" : "Room"} ${r.id}` : r.name;
}

export const EDIT_NAMES: Record<string, Pair> = {
  zones: ["Sperrzonen und Wände", "Zones and walls"], thresholds: ["Schwellen", "Thresholds"], curtains: ["Vorhänge", "Curtains"],
  low_lying: ["Niedrige Stellen", "Low areas"], carpets: ["Teppiche", "Carpets"], carpet_masks: ["Teppiche", "Carpets"],
  carpet_cleanset: ["Teppich-Reinigung", "Carpet cleaning"], furniture: ["Möbel", "Furniture"], rename_room: ["Raum umbenannt", "Room renamed"],
  set_room_type: ["Raumart", "Room type"], hide_room: ["Raum ausgeblendet", "Room hidden"], show_room: ["Raum eingeblendet", "Room shown"],
  rename_map: ["Karte umbenannt", "Map renamed"], rotate_map: ["Karte gedreht", "Map rotated"], select_map: ["Karte gewählt", "Map selected"],
  move_wall: ["Wand verschoben", "Wall moved"], reset_walls: ["Wände zurückgesetzt", "Walls reset"], router: ["Router", "Router"],
};

/** Ablehnungen des Add-ons (englisch) in Worten für den Nutzer. */
const REFUSALS: readonly (readonly [RegExp, string])[] = [
  [/robot offline/, "Der Roboter ist nicht verbunden."],
  [/no reply from the robot/, "Der Roboter hat nicht geantwortet."],
  [/robot error|non-zero code/, "Der Roboter hat die Änderung abgelehnt."],
  [/rate limit/, "Das ging zu schnell. Bitte kurz warten."],
  [/while a task is open|a task is open/, "Das geht nicht, solange der Roboter arbeitet."],
  [/must be on the dock/, "Der Roboter muss dafür in der Station stehen."],
  [/waiting for the robot to upload/, "Der Roboter übernimmt noch die letzte Änderung."],
  [/temporary map is open/, "Der Roboter hat gerade eine vorläufige Karte offen."],
  [/temporary map state unknown/, "Der Roboter hat noch keine aktuelle Karte geschickt. Bitte gleich noch einmal versuchen."],
  [/current value is unknown/, "Der Roboter meldet die bisherigen Werte nicht. Deshalb wird hier nichts überschrieben."],
  [/backup failed/, "Die Sicherung vorher ist nicht gelungen, deshalb wurde nichts geändert."],
  [/nothing to undo/, "Es gibt nichts zurückzunehmen."],
  [/furniture list (does not match|changed)|robot's furniture list/, "Die Möbel haben sich am Roboter geändert. Bitte die Karte neu laden."],
  [/customi[sz]ed cleaning/, "Eigene Einstellungen je Raum sind am Roboter ausgeschaltet."],
];

/** Text zu einer abgelehnten Anfrage. */
export function refusal(res: Res, de = true): string {
  const text = typeof res.daten?.error === "string" ? (res.daten.error as string) : "";
  const known = de ? REFUSALS.find(([re]) => re.test(text)) : undefined;
  if (known) return known[1];
  if (text) return text;
  if (res.status) return `${de ? "Fehler" : "Error"} ${res.status}`;
  return de ? "Das Add-on antwortet nicht." : "The add-on does not answer.";
}

export const ok = (res: Res): boolean => res.status === 200 && !!res.daten && res.daten.ok !== false;
/** Der Roboter hat die Karte nach der letzten Änderung noch nicht neu geschickt: gleich noch einmal. */
export const busy = (res: Res): boolean => res.status === 409 && /waiting for the robot to upload/.test(res.daten?.error ?? "");
