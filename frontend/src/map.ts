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
