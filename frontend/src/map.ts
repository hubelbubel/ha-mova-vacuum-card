/** Umrechnung zwischen Roboter-Koordinaten (mm) und Bildpixeln der Kartenkamera. */

export interface Point {
  x: number;
  y: number;
}

export interface CalibrationPoint {
  vacuum: Point;
  map: Point;
}

/** Affine Abbildung p' = (a·x + b·y + c, d·x + e·y + f). */
export interface Affine {
  a: number;
  b: number;
  c: number;
  d: number;
  e: number;
  f: number;
}

function solve3(m: number[][], v: number[]): [number, number, number] | undefined {
  const det = (q: number[][]) =>
    q[0][0] * (q[1][1] * q[2][2] - q[1][2] * q[2][1]) -
    q[0][1] * (q[1][0] * q[2][2] - q[1][2] * q[2][0]) +
    q[0][2] * (q[1][0] * q[2][1] - q[1][1] * q[2][0]);
  const d = det(m);
  if (Math.abs(d) < 1e-12) return undefined;
  const col = (i: number) => m.map((row, r) => row.map((x, c) => (c === i ? v[r] : x)));
  return [det(col(0)) / d, det(col(1)) / d, det(col(2)) / d];
}

/** Abbildung aus drei Kalibrierpunkten (`calibration_points` der Kartenkamera). */
export function affineFrom(points: CalibrationPoint[] | undefined, inverse = false): Affine | undefined {
  if (!points || points.length < 3) return undefined;
  const [p, q, r] = points.map((pt) => (inverse ? { from: pt.map, to: pt.vacuum } : { from: pt.vacuum, to: pt.map }));
  const m = [p, q, r].map((pt) => [pt.from.x, pt.from.y, 1]);
  const xs = solve3(m, [p.to.x, q.to.x, r.to.x]);
  const ys = solve3(m, [p.to.y, q.to.y, r.to.y]);
  if (!xs || !ys) return undefined;
  return { a: xs[0], b: xs[1], c: xs[2], d: ys[0], e: ys[1], f: ys[2] };
}

export function apply(t: Affine, p: Point): Point {
  return { x: t.a * p.x + t.b * p.y + t.c, y: t.d * p.x + t.e * p.y + t.f };
}

/** Klassen je Bildpixel: Index des Raums (≥ 0) oder eine dieser Konstanten. */
export const OUTSIDE = -1;
export const WALL = -2;
export const FLOOR = -3;

export interface RoomRef {
  /** Beschriftungspunkt in mm (liegt im Raum). */
  x: number;
  y: number;
  x0: number;
  y0: number;
  x1: number;
  y1: number;
}

interface PixelRoom {
  colour: number;
  box: { x0: number; y0: number; x1: number; y1: number };
  label: Point;
}

const key = (d: Uint8ClampedArray, i: number) => (d[i] << 16) | (d[i + 1] << 8) | d[i + 2];
const grey = (d: Uint8ClampedArray, i: number) =>
  Math.max(d[i], d[i + 1], d[i + 2]) - Math.min(d[i], d[i + 1], d[i + 2]) < 25;

/**
 * Ordnet jedem Pixel des Kartenbilds eine Klasse zu. Das Add-on malt jeden Raum in einer von vier
 * Farben; welche, steht am Beschriftungspunkt des Raums. Bei gleicher Farbe entscheidet die
 * Raum-Box, sonst der nächste Beschriftungspunkt.
 */
export function classify(
  data: Uint8ClampedArray,
  width: number,
  height: number,
  rooms: RoomRef[],
  toImage: Affine,
): Int16Array {
  const out = new Int16Array(width * height).fill(OUTSIDE);
  const refs: PixelRoom[] = rooms.map((r) => {
    const label = apply(toImage, { x: r.x, y: r.y });
    const a = apply(toImage, { x: r.x0, y: r.y0 });
    const b = apply(toImage, { x: r.x1, y: r.y1 });
    return {
      colour: sampleColour(data, width, height, label),
      box: { x0: Math.min(a.x, b.x), y0: Math.min(a.y, b.y), x1: Math.max(a.x, b.x), y1: Math.max(a.y, b.y) },
      label,
    };
  });
  const byColour = new Map<number, number[]>();
  refs.forEach((r, i) => {
    if (r.colour < 0) return;
    byColour.set(r.colour, [...(byColour.get(r.colour) ?? []), i]);
  });
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const p = y * width + x;
      const i = p * 4;
      if (data[i + 3] < 200) continue;
      if (grey(data, i)) {
        out[p] = data[i] < 160 ? WALL : FLOOR;
        continue;
      }
      const candidates = byColour.get(key(data, i));
      if (!candidates) {
        out[p] = FLOOR;
        continue;
      }
      if (candidates.length === 1) {
        out[p] = candidates[0];
        continue;
      }
      const inside = candidates.filter((c) => {
        const bx = refs[c].box;
        return x >= bx.x0 - 1 && x <= bx.x1 + 1 && y >= bx.y0 - 1 && y <= bx.y1 + 1;
      });
      const pool = inside.length ? inside : candidates;
      let best = pool[0];
      let bestDist = Infinity;
      for (const c of pool) {
        const d = (refs[c].label.x - x) ** 2 + (refs[c].label.y - y) ** 2;
        if (d < bestDist) [best, bestDist] = [c, d];
      }
      out[p] = best;
    }
  }
  return out;
}

/** Farbe am Punkt, oder die erste farbige in der Nähe (Beschriftung auf einer Wand). */
function sampleColour(data: Uint8ClampedArray, width: number, height: number, at: Point): number {
  const cx = Math.round(at.x);
  const cy = Math.round(at.y);
  for (let r = 0; r <= 12; r++) {
    for (let dy = -r; dy <= r; dy++) {
      for (let dx = -r; dx <= r; dx++) {
        if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
        const x = cx + dx;
        const y = cy + dy;
        if (x < 0 || y < 0 || x >= width || y >= height) continue;
        const i = (y * width + x) * 4;
        if (data[i + 3] >= 200 && !grey(data, i)) return key(data, i);
      }
    }
  }
  return -1;
}

export type Rgb = readonly [number, number, number];

export interface Palette {
  wall: Rgb;
  floor: Rgb;
  /** Farbe je Raumindex. */
  room: (index: number) => Rgb;
}

/** Malt die Klassen in eigenen Farben in ein RGBA-Feld. */
export function paint(classes: Int16Array, target: Uint8ClampedArray, palette: Palette): void {
  const cache = new Map<number, Rgb>();
  for (let p = 0; p < classes.length; p++) {
    const c = classes[p];
    const i = p * 4;
    if (c === OUTSIDE) {
      target[i + 3] = 0;
      continue;
    }
    let rgb: Rgb;
    if (c === WALL) rgb = palette.wall;
    else if (c === FLOOR) rgb = palette.floor;
    else {
      rgb = cache.get(c) ?? palette.room(c);
      cache.set(c, rgb);
    }
    target[i] = rgb[0];
    target[i + 1] = rgb[1];
    target[i + 2] = rgb[2];
    target[i + 3] = 255;
  }
}

/** "#rrggbb" oder "rgb(r, g, b)" → [r, g, b]; sonst der Ersatz. */
export function parseColour(text: string, fallback: Rgb): Rgb {
  const t = text.trim();
  const hex = /^#([0-9a-f]{6})$/i.exec(t);
  if (hex) {
    const n = parseInt(hex[1], 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  const short = /^#([0-9a-f]{3})$/i.exec(t);
  if (short) return [...short[1]].map((c) => parseInt(c + c, 16)) as unknown as Rgb;
  const rgb = /^rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/i.exec(t);
  if (rgb) return [Number(rgb[1]), Number(rgb[2]), Number(rgb[3])];
  return fallback;
}

export function mix(a: Rgb, b: Rgb, share: number): Rgb {
  return [0, 1, 2].map((k) => Math.round(a[k] * (1 - share) + b[k] * share)) as unknown as Rgb;
}

/** Farben der Karte: Räume (nach `color_index`), Wände, Boden ohne Raum. */
export const MAP_LIGHT = {
  rooms: ["#dfe7f2", "#e3eedf", "#f0e6da", "#e8e0f0"],
  wall: "#9aa3ad",
  floor: "#eceff2",
};
export const MAP_DARK = {
  rooms: ["#3a4555", "#3a4a3e", "#4c4236", "#463e50"],
  wall: "#6b737d",
  floor: "#2d3238",
};

/** Was der Roboter auf einer Spur getan hat. */
export type TrackKind = "saugen" | "wischen" | "beides";

/** Ein Stück der genauen Spur (Fork des Add-ons ab 0.4.0): Zwischen den Stücken ist der Roboter anders gefahren. */
export interface TrackPart {
  art: TrackKind;
  punkte: number[];
}

/** Antwort von `mova_cockpit/fahrweg`. */
export interface TrackReply {
  karte: string | null;
  /** Flach [x0, y0, x1, y1, …] in mm, ab dem angefragten Punkt. */
  punkte: number[];
  anzahl: number;
  fassung: number;
  aktiv: boolean;
  /** Genaue Spur, immer ganz; fehlt beim ursprünglichen Add-on. */
  spur?: TrackPart[];
  /** Art des ganzen Laufs; nur bei einem fertigen Lauf mit genauer Spur. */
  art?: TrackKind | null;
  /** Nur mit `auftrag`: Start des Saugens, wenn es vor diesem Wischen zum selben Auftrag gehört. */
  seit?: number;
}

/** Fahrweg, wie ihn die Oberfläche hält. */
export interface Track {
  points: number[];
  version: number;
  map: string | null;
  active: boolean;
  /** Genaue Spur; dann ist `points` leer. */
  parts?: TrackPart[];
}

/** Ab welchem Punkt der laufende Weg nachgeladen wird (0: ganz). */
export function trackFrom(known: Track | undefined): number {
  return known ? known.points.length / 2 : 0;
}

/**
 * Fügt eine Antwort an den bekannten Weg an. undefined, wenn sie nicht passt (der Weg hat neu
 * begonnen oder wurde ausgedünnt): dann ganz neu laden.
 */
export function mergeTrack(known: Track | undefined, reply: TrackReply, from: number): Track | undefined {
  if (reply.spur) return { points: [], version: reply.fassung, map: reply.karte, active: reply.aktiv, parts: reply.spur };
  const base = from > 0 && known ? known : undefined;
  if (from > 0 && (!base || base.version !== reply.fassung || reply.anzahl < from)) return undefined;
  const points = base ? [...base.points, ...reply.punkte] : [...reply.punkte];
  if (points.length / 2 !== reply.anzahl) return undefined;
  return { points, version: reply.fassung, map: reply.karte, active: reply.aktiv };
}

/** SVG-Pfad (Attribut `d`) eines Fahrwegs in Bildpixeln; leer unter zwei Punkten. */
export function trackPath(points: readonly number[], toImage: Affine): string {
  if (points.length < 4) return "";
  const parts: string[] = [];
  for (let i = 0; i + 1 < points.length; i += 2) {
    const p = apply(toImage, { x: points[i], y: points[i + 1] });
    parts.push(`${i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`);
  }
  return parts.join(" ");
}

/** Linie auf der Karte; `kind` fehlt beim gesammelten Weg, der die Art nicht kennt. */
export interface TrackLine {
  kind?: TrackKind;
  d: string;
}

/** Zeichenfolge: Der Wischweg liegt über dem Saugweg. */
const TRACK_KINDS: readonly TrackKind[] = ["beides", "saugen", "wischen"];

/** SVG-Pfade eines Fahrwegs, bei der genauen Spur einer je Art; `pose` verlängert ihn bis zum Roboter. */
export function trackLines(track: Track, toImage: Affine, pose?: Point | null): TrackLine[] {
  const parts: { art?: TrackKind; punkte: number[] }[] = track.parts ?? [{ punkte: track.points }];
  const lines = parts.map((p, i) => ({
    kind: p.art,
    d: trackPath(pose && i === parts.length - 1 ? [...p.punkte, pose.x, pose.y] : p.punkte, toImage),
  }));
  return [undefined, ...TRACK_KINDS]
    .map((kind) => ({ kind, d: lines.filter((l) => l.kind === kind && l.d).map((l) => l.d).join(" ") }))
    .filter((l) => l.d);
}

/** Erster und letzter Punkt; undefined, wenn es keinen Weg gibt. */
export function trackEnds(track: Track): [Point, Point] | undefined {
  const flat = track.parts ? track.parts.filter((p) => p.punkte.length >= 4).flatMap((p) => p.punkte) : track.points;
  if (flat.length < 4) return undefined;
  return [
    { x: flat[0], y: flat[1] },
    { x: flat[flat.length - 2], y: flat[flat.length - 1] },
  ];
}
