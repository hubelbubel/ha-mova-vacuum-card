import { describe, expect, it } from "vitest";
import { resolve } from "../src/entities";
import type { Hass } from "../src/hass";
import { levelOf, parts, stationNeedsCare, worst } from "../src/maintenance";

const state = (entity_id: string, s: string) => ({ entity_id, state: s, attributes: {} });

function hassWith(states: [string, string][]): Hass {
  return {
    states: Object.fromEntries(states.map(([id, s]) => [id, state(id, s)])),
    callService: async () => undefined,
  };
}

describe("Wartung", () => {
  it("stuft wie das Add-on ein (fällig ab 5 %)", () => {
    expect(levelOf(5)).toBe("due");
    expect(levelOf(20)).toBe("soon");
    expect(levelOf(21)).toBe("ok");
    expect(levelOf(undefined)).toBe("ok");
  });

  it("findet nur vorhandene Teile und merkt fehlende Knöpfe", () => {
    const hass = hassWith([
      ["vacuum.e40", "docked"],
      ["sensor.e40_filter_left", "4"],
      ["sensor.e40_filter_time_left", "6"],
      ["sensor.e40_main_brush_left", "72"],
      ["button.e40_reset_main_brush", "unknown"],
      ["sensor.e40_antiscalant", "30"],
      ["sensor.e40_scale_inhibitor_time_left", "45"],
      ["sensor.e40_fluffing_roller_dirty_left", "55"],
    ]);
    const list = parts(hass, resolve(hass, "vacuum.e40"));
    expect(list.map((p) => p.part)).toEqual(["main_brush", "filter", "fluffing_roller", "antiscalant"]);
    expect(list[3].hours).toBe(45);
    expect(list[0].reset).toBe("button.e40_reset_main_brush");
    expect(list[1]).toMatchObject({ percent: 4, hours: 6, level: "due", reset: undefined });
    expect(worst(list)).toBe("due");
  });

  it("meldet Probleme der Station", () => {
    const ok = hassWith([["vacuum.e40", "docked"], ["sensor.e40_dirty_water_tank_status", "installed"]]);
    const full = hassWith([["vacuum.e40", "docked"], ["sensor.e40_dirty_water_tank_status", "not_installed_or_full"]]);
    expect(stationNeedsCare(ok, resolve(ok, "vacuum.e40"))).toBe(false);
    expect(stationNeedsCare(full, resolve(full, "vacuum.e40"))).toBe(true);
  });
});
