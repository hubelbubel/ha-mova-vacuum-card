import { describe, expect, it } from "vitest";
import { clampRepeats, gotoAction, normZone, primaryAction, segmentList, serviceFor, toggleRoom } from "../src/actions";

describe("Hauptschaltfläche", () => {
  it("pausiert beim Reinigen und setzt nach Pause fort", () => {
    expect(primaryAction("cleaning", { kind: "rooms", rooms: [1] }, 2)).toEqual({ kind: "pause" });
    expect(primaryAction("paused", { kind: "rooms", rooms: [1] }, 2)).toEqual({ kind: "resume" });
  });

  it("reinigt alles ohne Auswahl, sonst die gewählten Räume", () => {
    expect(primaryAction("docked", { kind: "rooms", rooms: [] }, 1)).toEqual({ kind: "clean_all" });
    expect(primaryAction("docked", { kind: "rooms", rooms: [3, 1] }, 5)).toEqual({ kind: "clean_rooms", segments: [3, 1], repeats: 3 });
  });

  it("schickt clean_segment mit einem Wert für alle Räume", () => {
    expect(serviceFor("vacuum.e40", { kind: "clean_rooms", segments: [2, 5], repeats: 2 })).toEqual({
      domain: "vacuum",
      service: "send_command",
      data: { entity_id: "vacuum.e40", command: "clean_segment", params: { segments: [2, 5], repeats: 2 } },
    });
    expect(serviceFor("vacuum.e40", { kind: "clean_all" })?.service).toBe("start");
    expect(serviceFor("vacuum.e40", { kind: "pause" })?.service).toBe("pause");
  });
});

describe("Auswahl", () => {
  it("behält die Reihenfolge", () => {
    expect(toggleRoom(toggleRoom([], 4), 2)).toEqual([4, 2]);
    expect(toggleRoom([4, 2], 4)).toEqual([2]);
  });

  it("begrenzt Durchgänge und liest Segmente", () => {
    expect(clampRepeats(0)).toBe(1);
    expect(clampRepeats(7)).toBe(3);
    expect(segmentList([1, "x", 3])).toEqual([1, 3]);
    expect(segmentList(null)).toEqual([]);
  });
});

describe("Zone und Punkt", () => {
  it("sortiert Ecken und hält die Mindestgröße des Add-ons ein", () => {
    expect(normZone([1000.4, 500, -200, 2000])).toEqual([-200, 500, 1000, 2000]);
    expect(normZone([0, 0, 50, 1000])).toEqual([-75, 0, 125, 1000]);
  });

  it("braucht eine Zone bzw. einen Punkt", () => {
    expect(primaryAction("docked", { kind: "zones", zones: [] }, 1)).toEqual({ kind: "none", need: "zone" });
    expect(primaryAction("docked", { kind: "point" }, 1)).toEqual({ kind: "none", need: "point" });
    expect(serviceFor("vacuum.e40", { kind: "none", need: "zone" })).toBeUndefined();
  });

  it("schickt clean_zone, clean_spot und goto wie das Add-on sie erwartet", () => {
    const zones = primaryAction("idle", { kind: "zones", zones: [[0, 0, 1500, 1200]] }, 2);
    expect(serviceFor("vacuum.e40", zones)?.data).toEqual({
      entity_id: "vacuum.e40",
      command: "clean_zone",
      params: { zones: [[0, 0, 1500, 1200]], repeats: 2 },
    });
    const spot = primaryAction("docked", { kind: "point", point: { x: 100.6, y: -200.2 } }, 1);
    expect(serviceFor("vacuum.e40", spot)?.data.params).toEqual({ points: [[101, -200]], repeats: 1 });
    expect(serviceFor("vacuum.e40", gotoAction({ x: 1000, y: -20 }))?.data.params).toEqual({ x: 1000, y: -20 });
  });
});
