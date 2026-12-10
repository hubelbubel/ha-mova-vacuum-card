import { describe, expect, it } from "vitest";
import { candidates, resolve } from "../src/entities";
import type { Hass } from "../src/hass";

const st = (id: string, state = "on") => ({ entity_id: id, state, attributes: {} });
function hass(ids: string[], entities: Hass["entities"] = {}): Hass {
  return {
    states: Object.fromEntries(ids.map((id) => [id, st(id)])),
    entities,
    callService: async () => undefined,
  };
}

describe("Entitäten finden", () => {
  it("findet Entitäten über das Präfix des Saugers", () => {
    const r = resolve(hass(["vacuum.mova_e40_ultra", "sensor.mova_e40_ultra_battery_level", "camera.mova_e40_ultra_map"]), "vacuum.mova_e40_ultra");
    expect(r.prefix).toBe("mova_e40_ultra");
    expect(r.ids.battery_level).toBe("sensor.mova_e40_ultra_battery_level");
    expect(r.ids.map).toBe("camera.mova_e40_ultra_map");
    expect(r.missing).toContain("cleaning_mode");
  });

  it("trennt zwei Roboter sauber", () => {
    const h = hass(["vacuum.mova_e30_ultra", "vacuum.mova_e40_ultra", "sensor.mova_e30_ultra_state", "sensor.mova_e40_ultra_state"]);
    expect(resolve(h, "vacuum.mova_e30_ultra").ids.state).toBe("sensor.mova_e30_ultra_state");
    expect(resolve(h, "vacuum.mova_e40_ultra").ids.state).toBe("sensor.mova_e40_ultra_state");
  });

  it("findet umbenannte Entitäten über das Gerät", () => {
    const h = hass(["vacuum.robbi", "sensor.robbi_akku_battery_level", "sensor.anderer_battery_level"], {
      "vacuum.robbi": { entity_id: "vacuum.robbi", device_id: "d1" },
      "sensor.robbi_akku_battery_level": { entity_id: "sensor.robbi_akku_battery_level", device_id: "d1" },
      "sensor.anderer_battery_level": { entity_id: "sensor.anderer_battery_level", device_id: "d2" },
    });
    expect(resolve(h, "vacuum.robbi").ids.battery_level).toBe("sensor.robbi_akku_battery_level");
  });

  it("schlägt zuerst Sauger mit Kartenkamera vor", () => {
    expect(candidates(hass(["vacuum.fremd", "vacuum.mova_e40_ultra", "camera.mova_e40_ultra_map"]))[0]).toBe("vacuum.mova_e40_ultra");
  });
});
