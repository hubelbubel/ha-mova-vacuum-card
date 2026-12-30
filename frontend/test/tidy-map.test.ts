import { afterEach, describe, expect, it, vi } from "vitest";
import { resolve } from "../src/entities";
import type { Hass } from "../src/hass";
import { hasTidyMap, mapCamera, setTidyWanted, tidyWanted } from "../src/tidy-map";

function hass(clean?: string, bild: string | undefined = "/api/camera_proxy/x"): Hass {
  const st = (id: string, state = "idle") => ({ entity_id: id, state, attributes: { entity_picture: bild } });
  const states: Hass["states"] = { "vacuum.e40": st("vacuum.e40"), "camera.e40_map": st("camera.e40_map") };
  if (clean) states["camera.e40_map_clean"] = st("camera.e40_map_clean", clean);
  return { states, entities: {}, callService: async () => undefined };
}
const kamera = (h: Hass, tidy: boolean) => mapCamera(h, resolve(h, "vacuum.e40"), tidy);

afterEach(() => vi.unstubAllGlobals());

describe("Aufgeräumte Karte", () => {
  it("nimmt die zweite Kamera nur auf Wunsch", () => {
    expect(kamera(hass("idle"), true)).toBe("camera.e40_map_clean");
    expect(kamera(hass("idle"), false)).toBe("camera.e40_map");
  });

  it("bleibt ohne zweite Kamera oder ohne deren Bild bei der bisherigen Karte", () => {
    for (const h of [hass(), hass("unavailable"), hass("unknown")]) {
      expect(kamera(h, true)).toBe("camera.e40_map");
      expect(hasTidyMap(h, resolve(h, "vacuum.e40"))).toBe(false);
    }
  });

  it("merkt sich die Wahl und kommt ohne Speicher aus", () => {
    const daten = new Map<string, string>();
    vi.stubGlobal("localStorage", {
      getItem: (k: string) => daten.get(k) ?? null,
      setItem: (k: string, v: string) => daten.set(k, v),
      removeItem: (k: string) => daten.delete(k),
    });
    expect(tidyWanted()).toBe(false);
    setTidyWanted(true);
    expect(tidyWanted()).toBe(true);
    setTidyWanted(false);
    expect(tidyWanted()).toBe(false);
    vi.stubGlobal("localStorage", undefined);
    setTidyWanted(true);
    expect(tidyWanted()).toBe(false);
  });
});
