import { describe, expect, it } from "vitest";
import type { Hass } from "../src/hass";
import { errorText, moveRoom, reasonText, roomSummary, sortedRooms, withOrder, withValue, type Room } from "../src/rooms";

const hass = { language: "de", locale: { language: "de" }, states: {} } as unknown as Hass;

function raum(id: number, name: string, reihenfolge: number | null, mehr: Partial<Room> = {}): Room {
  return { id, name, reihenfolge, art: 2, saugkraft: 1, wasser: 2, wasser_roh: 16, durchgaenge: 1, ...mehr };
}

const RAEUME = [raum(1, "Wohnzimmer", 2), raum(2, "Küche", 1), raum(3, "Flur", null), raum(4, "Bad", 3)];

describe("Reihenfolge der Räume", () => {
  it("sortiert nach Platz, Räume ohne Platz ans Ende", () => {
    expect(sortedRooms(RAEUME).map((r) => r.id)).toEqual([2, 1, 4, 3]);
  });

  it("verschiebt einen Raum um einen Platz und gibt alle Räume zurück", () => {
    expect(moveRoom(RAEUME, 4, -1)).toEqual([2, 4, 1, 3]);
    expect(moveRoom(RAEUME, 2, 1)).toEqual([1, 2, 4, 3]);
  });

  it("verschiebt nicht über den Rand", () => {
    expect(moveRoom(RAEUME, 2, -1)).toBeUndefined();
    expect(moveRoom(RAEUME, 3, 1)).toBeUndefined();
    expect(moveRoom(RAEUME, 99, 1)).toBeUndefined();
  });

  it("zeigt die neue Reihenfolge sofort an", () => {
    const neu = withOrder({ verfuegbar: true, raeume: RAEUME }, [4, 2, 1, 3]);
    expect(sortedRooms(neu.raeume!).map((r) => r.name)).toEqual(["Bad", "Küche", "Wohnzimmer", "Flur"]);
    expect(neu.reihenfolge).toEqual([4, 2, 1, 3]);
  });
});

describe("Werte eines Raums", () => {
  it("fasst die Werte in einer Zeile zusammen", () => {
    expect(roomSummary(hass, raum(1, "Küche", 1, { durchgaenge: 2, wasser: 3 }))).toBe("Saugen & Wischen\u00a0· Standard\u00a0· Nass\u00a0· 2×");
  });

  it("lässt Wasser beim Saugen und Saugkraft beim Wischen weg", () => {
    expect(roomSummary(hass, raum(1, "Flur", 1, { art: 0, saugkraft: 2 }))).toBe("Saugen\u00a0· Stark\u00a0· 1×");
    expect(roomSummary(hass, raum(1, "Bad", 1, { art: 1 }))).toBe("Wischen\u00a0· Feucht\u00a0· 1×");
  });

  it("zeigt einen eigenen Wasserwert aus der App als Zahl", () => {
    expect(roomSummary(hass, raum(1, "Küche", 1, { wasser: null, wasser_roh: 10 }))).toBe(
      "Saugen & Wischen\u00a0· Standard\u00a0· Wasser 10 von 32\u00a0· 1×",
    );
  });

  it("übernimmt eine Änderung sofort", () => {
    const neu = withValue({ verfuegbar: true, raeume: RAEUME }, 1, "saugkraft", 3);
    expect(neu.raeume!.find((r) => r.id === 1)!.saugkraft).toBe(3);
    expect(neu.raeume!.find((r) => r.id === 2)!.saugkraft).toBe(1);
  });
});

describe("Hinweise", () => {
  it("nennt den Roboter, für den das Add-on die Räume liefert", () => {
    expect(reasonText(hass, { verfuegbar: false, grund: "anderer_roboter", roboter: "MOVA E40 Ultra" })).toContain(
      "nur für MOVA E40 Ultra",
    );
  });

  it("erklärt abgelehnte Änderungen", () => {
    expect(errorText(hass, "raumweise_aus", "x")).toBe("„Raumweise Einstellungen“ ist am Roboter aus.");
    expect(errorText(hass, "abgelehnt", "a room has no settings")).toContain("a room has no settings");
  });
});
