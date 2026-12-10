import { describe, expect, it } from "vitest";
import { clampRepeats, primaryAction, segmentList, serviceFor, toggleRoom } from "../src/actions";

describe("Hauptschaltfläche", () => {
  it("pausiert beim Reinigen und setzt nach Pause fort", () => {
    expect(primaryAction("cleaning", [1], 2)).toEqual({ kind: "pause" });
    expect(primaryAction("paused", [1], 2)).toEqual({ kind: "resume" });
  });

  it("reinigt alles ohne Auswahl, sonst die gewählten Räume", () => {
    expect(primaryAction("docked", [], 1)).toEqual({ kind: "clean_all" });
    expect(primaryAction("docked", [3, 1], 5)).toEqual({ kind: "clean_rooms", segments: [3, 1], repeats: 3 });
  });

  it("schickt clean_segment mit einem Wert für alle Räume", () => {
    expect(serviceFor("vacuum.e40", { kind: "clean_rooms", segments: [2, 5], repeats: 2 })).toEqual({
      domain: "vacuum",
      service: "send_command",
      data: { entity_id: "vacuum.e40", command: "clean_segment", params: { segments: [2, 5], repeats: 2 } },
    });
    expect(serviceFor("vacuum.e40", { kind: "clean_all" }).service).toBe("start");
    expect(serviceFor("vacuum.e40", { kind: "pause" }).service).toBe("pause");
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
