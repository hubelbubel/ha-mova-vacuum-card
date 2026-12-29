import { describe, expect, it } from "vitest";
import {
  busy, canAdd, changes, drawing, fit, hit, itemsOf, moved, newItem, outlines, refusal, requests, resized, roomAt, roomName, simplifyLoop, sizeText,
  toMap, toScreen, turned, unpack, type MapData, type Pt,
} from "../src/map-edit";

const karte = (mehr: Partial<MapData> = {}): MapData => ({
  map: true, version: 1, map_id: 7, name: "EG", left: 0, top: 0, grid: 50, width: 6, height: 5, maps: [], rooms: [],
  lists: {
    no_go: [{ box: [0, 0, 1000, 1000], raw: [0, 0, 1000, 1000, 0] }],
    no_mop: [], walls: [{ box: [0, 0, 1000, 0], raw: [0, 0, 1000, 0] }],
    passable: null, impassable: [], ramps: [], curtains: [], low_lying: [],
  },
  carpets: [{ id: 1, type: 6, box: [0, 0, 500, 500], shape: "rect" }],
  furniture: [{ id: 0, type: 5, x0: 0, y0: 0, x1: 2300, y1: 700, angle: 0, raw: [0, 5] }],
  ...mehr,
});

describe("Karte zeichnen", () => {
  it("findet Umrisse und Räume im Raster", () => {
    const m = karte();
    const g = unpack([0, 7, 1, 2, 2, 2, 0, 2, 1, 2, 2, 2, 0, 13], 30);
    const loops = outlines(g, 6, 5, (v) => v === 1).map((l) => simplifyLoop(l, 0.95));
    expect(loops).toHaveLength(1);
    expect(loops[0]).toHaveLength(4);
    expect(roomAt(m, g, [60, 60])).toBe(1);
    expect(roomAt(m, g, [160, 60])).toBe(2);
    expect(roomAt(m, g, [-10, 10])).toBeNull();
    expect(Object.keys(drawing(m, g).rooms)).toEqual(["1", "2"]);
  });

  it("rechnet in jeder Drehung hin und zurück und passt alles ins Bild", () => {
    for (const turn of [0, 90, 180, 270]) {
      const v = fit([-1000, -500, 3000, 1500], 390, 800, [20, 20, 300, 20], turn);
      const back = toMap(v, toScreen(v, [1234, -56]));
      expect(back[0]).toBeCloseTo(1234);
      expect(back[1]).toBeCloseTo(-56);
      for (const p of [[-1000, -500], [3000, 1500]] as Pt[]) {
        const [x, y] = toScreen(v, p);
        expect(x).toBeGreaterThan(19);
        expect(x).toBeLessThan(371);
        expect(y).toBeGreaterThan(19);
        expect(y).toBeLessThan(501);
      }
    }
  });
});

describe("Bearbeiten", () => {
  it("ohne Änderung geht nichts hinaus", () => {
    const m = karte();
    expect(changes(m, itemsOf(m))).toBe(0);
    expect(requests(m, itemsOf(m))).toEqual([]);
  });

  it("schickt bei Listen immer die ganze Liste, Unberührtes in der Form des Roboters", () => {
    const m = karte();
    const items = [...itemsOf(m), newItem("no_go", "neu", [2000, 2000])];
    expect(requests(m, items)).toEqual([
      { route: "zones", body: { map_id: 7, no_go: [[0, 0, 1000, 1000, 0], [1500, 1500, 2500, 2500]] } },
    ]);
    const verschoben = itemsOf(m).map((i) => (i.kind === "no_go" ? moved(i, 100, -50) : i));
    expect(requests(m, verschoben)[0].body.no_go).toEqual([[100, -50, 1100, 950, 0]]);
    const ohne = itemsOf(m).filter((i) => i.kind !== "walls");
    expect(requests(m, ohne)).toEqual([{ route: "zones", body: { map_id: 7, walls: [] } }]);
  });

  it("schickt Teppiche und Möbel als Änderungen", () => {
    const m = karte();
    const items = itemsOf(m).filter((i) => i.kind !== "carpet").map((i) => (i.kind === "furniture" ? turned(i) : i));
    expect(requests(m, items)).toEqual([
      { route: "carpets", body: { map_id: 7, remove: [1] } },
      { route: "furniture", body: { map_id: 7, move: [{ id: 0, x: 1150, y: 350, angle: 270 }], read: [[0, 5]] } },
    ]);
  });

  it("bietet nicht an, was der Roboter nicht meldet", () => {
    expect(canAdd(karte(), "passable")).toBe(false);
    expect(canAdd(karte(), "no_go")).toBe(true);
    expect(canAdd(karte({ furniture: null }), "furniture")).toBe(false);
  });

  it("trifft das kleinste Teil und hält Mindestgrößen ein", () => {
    const m = karte();
    const items = itemsOf(m);
    expect(hit(items, [300, 300], 20)?.kind).toBe("carpet");
    expect(hit(items, [9000, 9000], 20)).toBeNull();
    const zone = items.find((i) => i.kind === "no_go")!;
    expect(resized(zone, 0, [5000, 5000]).box).toEqual([900, 900, 1000, 1000]);
    expect(sizeText(zone)).toBe("1,00 × 1,00 m");
  });
});

describe("Texte", () => {
  it("benennt Räume und Ablehnungen", () => {
    expect(roomName({ id: 3, name: "Kitchen 2", type: 4 })).toBe("Küche 2");
    expect(roomName({ id: 3, name: "Room 3", type: 0 })).toBe("Raum 3");
    expect(roomName({ id: 3, name: "Werkstatt", type: 0 })).toBe("Werkstatt");
    const warten = { status: 409, daten: { error: "waiting for the robot to upload the edited map" } };
    expect(busy(warten)).toBe(true);
    expect(refusal(warten)).toMatch(/übernimmt noch/);
    expect(refusal({ status: 0, daten: null })).toBe("Das Add-on antwortet nicht.");
  });
});
