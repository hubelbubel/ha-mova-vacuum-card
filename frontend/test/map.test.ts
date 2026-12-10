import { describe, expect, it } from "vitest";
import { affineFrom, apply } from "../src/map";

// Kalibrierung wie das Add-on: Punkte (0,0), (1000,0), (0,1000), Bild gespiegelt (y nach unten).
const left = -2000, top = -1500, grid = 50, height = 120, S = 4;
const toMap = (x: number, y: number) => ({ x: Math.trunc(((x - left) / grid) * S), y: Math.trunc(((top + height * grid - y) / grid) * S) });
const points = [[0, 0], [1000, 0], [0, 1000]].map(([x, y]) => ({ vacuum: { x, y }, map: toMap(x, y) }));

describe("Kalibrierung", () => {
  it("bildet Roboter-mm auf Bildpixel ab", () => {
    const t = affineFrom(points)!;
    const p = apply(t, { x: 500, y: 500 });
    expect(p.x).toBeCloseTo(toMap(500, 500).x, 0);
    expect(p.y).toBeCloseTo(toMap(500, 500).y, 0);
  });

  it("rechnet Bildpixel zurück in mm", () => {
    const back = affineFrom(points, true)!;
    const p = apply(back, toMap(1500, -500));
    expect(p.x).toBeCloseTo(1500, -1);
    expect(p.y).toBeCloseTo(-500, -1);
  });

  it("lehnt fehlende oder entartete Punkte ab", () => {
    expect(affineFrom(undefined)).toBeUndefined();
    expect(affineFrom([points[0], points[0], points[0]])).toBeUndefined();
  });
});
