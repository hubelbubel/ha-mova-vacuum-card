import { describe, expect, it } from "vitest";
import { affineFrom, apply, mergeTrack, trackEnds, trackFrom, trackLines, trackPath, type TrackReply } from "../src/map";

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

import { FLOOR, OUTSIDE, WALL, classify, mix, paint, parseColour } from "../src/map";

describe("Pixel den Räumen zuordnen", () => {
  // 20×10 Pixel: links Raum A (blau), rechts Raum B (blau), dazwischen eine Wand, oben ein Rand außen.
  const w = 20, h = 10;
  const data = new Uint8ClampedArray(w * h * 4);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      const c = y === 0 ? [0, 0, 0, 0] : x === 10 ? [120, 120, 120, 255] : [170, 200, 240, 255];
      data.set(c, i);
    }
  }
  // Abbildung 1 mm = 1 Pixel, ohne Spiegelung.
  const ident = { a: 1, b: 0, c: 0, d: 0, e: 1, f: 0 };
  const rooms = [
    { x: 4, y: 5, x0: 0, y0: 1, x1: 9, y1: 9 },
    { x: 15, y: 5, x0: 11, y0: 1, x1: 19, y1: 9 },
  ];
  const classes = classify(data, w, h, rooms, ident);

  it("trennt gleichfarbige Räume über ihre Box", () => {
    expect(classes[5 * w + 2]).toBe(0);
    expect(classes[5 * w + 17]).toBe(1);
  });

  it("erkennt Wand und Außen", () => {
    expect(classes[5 * w + 10]).toBe(WALL);
    expect(classes[3]).toBe(OUTSIDE);
  });

  it("malt mit eigener Palette", () => {
    const target = new Uint8ClampedArray(w * h * 4);
    paint(classes, target, { wall: [1, 2, 3], floor: [9, 9, 9], room: (i) => (i === 0 ? [10, 0, 0] : [0, 10, 0]) });
    expect([...target.slice((5 * w + 2) * 4, (5 * w + 2) * 4 + 4)]).toEqual([10, 0, 0, 255]);
    expect([...target.slice((5 * w + 10) * 4, (5 * w + 10) * 4 + 3)]).toEqual([1, 2, 3]);
    expect(target[3 * 4 + 3]).toBe(0);
    expect(FLOOR).toBeLessThan(0);
  });
});

describe("Farben", () => {
  it("liest Hex und rgb()", () => {
    expect(parseColour("#03a9f4", [0, 0, 0])).toEqual([3, 169, 244]);
    expect(parseColour("rgb(1, 2, 3)", [0, 0, 0])).toEqual([1, 2, 3]);
    expect(parseColour("var(--x)", [7, 7, 7])).toEqual([7, 7, 7]);
    expect(mix([0, 0, 0], [100, 200, 50], 0.5)).toEqual([50, 100, 25]);
  });
});

describe("Fahrweg", () => {
  const reply = (punkte: number[], anzahl: number, fassung = 1): TrackReply => ({ karte: "7", punkte, anzahl, fassung, aktiv: true });

  it("zeichnet die Punkte als Pfad ins Bild", () => {
    const t = affineFrom(points)!;
    const d = trackPath([0, 0, 1000, 0], t);
    const a = toMap(0, 0);
    const b = toMap(1000, 0);
    expect(d).toBe(`M${a.x.toFixed(1)} ${a.y.toFixed(1)} L${b.x.toFixed(1)} ${b.y.toFixed(1)}`);
    expect(trackPath([5, 5], t)).toBe("");
  });

  it("lädt den laufenden Weg stückweise nach", () => {
    const first = mergeTrack(undefined, reply([0, 0, 100, 0], 2), 0)!;
    expect(first).toEqual({ points: [0, 0, 100, 0], version: 1, map: "7", active: true });
    expect(trackFrom(first)).toBe(2);
    const next = mergeTrack(first, reply([200, 0], 3), 2)!;
    expect(next.points).toEqual([0, 0, 100, 0, 200, 0]);
  });

  it("verlangt neues Laden, wenn der Weg neu begonnen hat oder ausgedünnt wurde", () => {
    const first = mergeTrack(undefined, reply([0, 0, 100, 0], 2), 0)!;
    expect(mergeTrack(first, reply([5, 5], 1, 2), 2)).toBeUndefined();
    expect(mergeTrack(first, reply([], 1), 2)).toBeUndefined();
    expect(trackFrom(undefined)).toBe(0);
  });
});

describe("genaue Spur", () => {
  const t = affineFrom([
    { vacuum: { x: 0, y: 0 }, map: { x: 0, y: 100 } },
    { vacuum: { x: 1000, y: 0 }, map: { x: 100, y: 100 } },
    { vacuum: { x: 0, y: 1000 }, map: { x: 0, y: 0 } },
  ])!;
  it("zeichnet jedes Stück für sich und das letzte bis zum Roboter", () => {
    const track = mergeTrack(undefined, {
      karte: "7", punkte: [1, 1], anzahl: 9, fassung: 1, aktiv: true,
      spur: [{ art: "saugen", punkte: [0, 0, 1000, 0] }, { art: "wischen", punkte: [0, 500, 500, 500] }],
    }, 3)!;
    expect(trackFrom(track)).toBe(0);
    expect(trackLines(track, t, { x: 500, y: 0 })).toEqual([
      { kind: "saugen", d: "M0.0 100.0 L100.0 100.0" },
      { kind: "wischen", d: "M0.0 50.0 L50.0 50.0 L50.0 100.0" },
    ]);
    expect(trackLines({ points: [0, 0, 1000, 0], version: 1, map: null, active: false }, t)).toEqual([
      { kind: undefined, d: "M0.0 100.0 L100.0 100.0" },
    ]);
    expect(trackEnds(track)).toEqual([{ x: 0, y: 0 }, { x: 500, y: 500 }]);
  });
});
