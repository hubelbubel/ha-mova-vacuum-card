import { wetnessZone } from "../src/wetness";
import { describe, expect, it } from "vitest";
import type { Hass } from "../src/hass";
import { ROOM_NAMES_DE, roomText } from "../src/i18n";
import {
  currentSettings,
  defaultPlanTime,
  jobFrom,
  jobSettings,
  jobTarget,
  localInput,
  parseLocal,
  plannerFor,
  suggestName,
  whenLabel,
} from "../src/jobs";
import { ROOM_TYPES } from "../src/map-edit";

const hass = (states: Record<string, any> = {}): Hass =>
  ({ states, language: "de", callService: async () => undefined }) as unknown as Hass;

describe("Raumnamen", () => {
  it("Namen des Herstellers auf Deutsch, eigene bleiben", () => {
    const de = ["Living Room", "Corridor 2", "Room 4", "Werkstatt", "Living Room Nord", "constructor"].map((n) => roomText(hass(), n));
    expect(de).toEqual(["Wohnzimmer", "Flur 2", "Raum 4", "Werkstatt", "Living Room Nord", "constructor"]);
    expect(roomText({ language: "en" } as unknown as Hass, "Living Room")).toBe("Living Room");
    expect(jobTarget(hass(), { ziel: "raeume", raeume: [1], raumnamen: ["Kitchen"], wiederholungen: 1 } as any)).toBe("Küche");
  });

  it("dieselben Wörter wie auf der Karte", () => {
    expect(Object.values(ROOM_NAMES_DE).slice(1)).toEqual(Object.values(ROOM_TYPES).map(([de]) => de));
  });
});

describe("Auftrag aus der Auswahl", () => {
  const names = (id: number) => ({ 1: "Küche", 4: "Flur" })[id];

  it("ohne Räume: alles", () => {
    expect(jobFrom({ kind: "rooms", rooms: [] }, 1, names, {})).toEqual({
      ziel: "alles",
      wiederholungen: 1,
      einstellungen: {},
    });
  });

  it("Räume mit Namen in Reihenfolge der Auswahl", () => {
    const job = jobFrom({ kind: "rooms", rooms: [4, 1, 9] }, 2, names, { cleaning_mode: "sweeping" })!;
    expect(job.raeume).toEqual([4, 1, 9]);
    expect(job.raumnamen).toEqual(["Flur", "Küche", "#9"]);
    expect(jobTarget(hass(), job)).toBe("Flur, Küche, #9");
    expect(jobSettings(hass(), job)).toBe("Saugen · ×2");
  });

  it("Zone und Punkt brauchen eine Auswahl", () => {
    expect(jobFrom({ kind: "zones", zones: [] }, 1, names, {})).toBeUndefined();
    expect(jobFrom({ kind: "point" }, 1, names, {})).toBeUndefined();
    const zone = jobFrom({ kind: "zones", zones: [[2000, 0, 1000, 1000]] }, 1, names, {})!;
    expect(zone.zonen).toEqual([[1000, 0, 2000, 1000]]);
    expect(jobTarget(hass(), zone)).toBe("1 Zone");
    expect(jobTarget(hass(), jobFrom({ kind: "point", point: { x: 1.6, y: 2 } }, 1, names, {})!)).toBe("Punkt");
  });

  it("Name vorschlagen", () => {
    const job = jobFrom({ kind: "rooms", rooms: [4] }, 2, names, { cleaning_mode: "sweeping" })!;
    expect(suggestName(hass(), job)).toBe("Flur – Saugen ×2");
  });
});

describe("Einstellungen von jetzt", () => {
  const from = (v: Record<string, string>) => (k: string) => v[k];

  it("alles Verfügbare", () => {
    expect(
      currentSettings(
        from({
          cleangenius: "off",
          cleaning_mode: "sweeping_and_mopping",
          max_suction_power: "off",
          suction_level: "strong",
          mop_pad_humidity: "wet",
        }),
      ),
    ).toEqual({
      cleangenius: "off",
      cleaning_mode: "sweeping_and_mopping",
      max_suction_power: "off",
      suction_level: "strong",
      mop_pad_humidity: "wet",
    });
  });

  it("Max ersetzt die Saugstufe, nur Saugen braucht kein Wasser", () => {
    expect(
      currentSettings(from({ cleaning_mode: "sweeping", max_suction_power: "on", suction_level: "strong", mop_pad_humidity: "wet" })),
    ).toEqual({ cleaning_mode: "sweeping", max_suction_power: "on" });
  });

  it("CleanGenius nimmt den Ablauf mit, ohne CleanGenius zählt die Route", () => {
    const werte = {
      cleangenius: "deep_cleaning",
      cleangenius_mode: "mop_after_vacuum",
      cleaning_mode: "unavailable",
      cleaning_route: "unavailable",
      suction_level: "unavailable",
    };
    expect(currentSettings(from(werte))).toEqual({ cleangenius: "deep_cleaning", cleangenius_mode: "mop_after_vacuum" });
    expect(
      currentSettings(from({ cleangenius: "off", cleangenius_mode: "vacuum_and_mop", cleaning_route: "deep", cleaning_mode: "mopping" })),
    ).toEqual({ cleangenius: "off", cleaning_route: "deep", cleaning_mode: "mopping" });
  });

  it("beschreibt gründliches Reinigen", () => {
    const job = { ziel: "alles" as const, wiederholungen: 1 };
    expect(
      jobSettings(hass(), { ...job, einstellungen: { cleangenius: "deep_cleaning", cleangenius_mode: "mop_after_vacuum" } }),
    ).toBe("CleanGenius Gründlich · Erst saugen, dann wischen");
    expect(
      jobSettings(hass(), { ...job, einstellungen: { cleaning_mode: "mopping", cleaning_route: "deep", mop_pad_humidity: "wet" } }),
    ).toBe("Wischen · Nass · Tiefenreinigung");
    expect(
      jobSettings(hass(), { ...job, einstellungen: { cleaning_mode: "mopping", wetness_level: "18" } }),
    ).toBe("Wischen · Feucht (18)");
  });

  it("nimmt die genaue Wassermenge statt der groben Stufe", () => {
    const werte = { cleaning_mode: "mopping", mop_pad_humidity: "moist", wetness_level: "18" };
    expect(currentSettings(from(werte))).toEqual({ cleaning_mode: "mopping", wetness_level: "18" });
    expect(currentSettings(from({ ...werte, wetness_level: "unavailable" }))).toEqual({ cleaning_mode: "mopping", mop_pad_humidity: "moist" });
    expect([5, 6, 26, 27].map(wetnessZone)).toEqual(["slightly_dry", "moist", "moist", "wet"]);
  });

  it("CleanGenius wählt selbst; Nicht verfügbares fehlt", () => {
    expect(
      currentSettings(from({ cleangenius: "routine_cleaning", cleaning_mode: "unavailable", suction_level: "strong" })),
    ).toEqual({ cleangenius: "routine_cleaning" });
  });
});

describe("Favoriten und Pläne aus den Sensoren", () => {
  it("findet die Sensoren zum Sauger", () => {
    const h = hass({
      "sensor.a_favoriten": { state: "1", attributes: { sauger: "vacuum.x", favoriten: [{ id: "f", name: "F" }] } },
      "sensor.a_naechster": { state: "unknown", attributes: { sauger: "vacuum.x", plaene: [] } },
      "sensor.b_favoriten": { state: "0", attributes: { sauger: "vacuum.y", favoriten: [] } },
    });
    expect(plannerFor(h, "vacuum.x")).toEqual({ favorites: [{ id: "f", name: "F" }], plans: [] });
    expect(plannerFor(h, "vacuum.z")).toBeUndefined();
  });
});

describe("Zeiten", () => {
  const now = new Date(2026, 11, 13, 9, 7);

  it("Vorschlag: in einer Stunde, Viertelstunde", () => {
    expect(localInput(defaultPlanTime(now))).toBe("2026-12-13T10:15");
    expect(localInput(defaultPlanTime(new Date(2026, 11, 13, 23, 50)))).toBe("2026-12-14T01:00");
  });

  it("Eingabe hin und zurück", () => {
    expect(parseLocal("2026-12-13T14:30")?.getTime()).toBe(new Date(2026, 11, 13, 14, 30).getTime());
    expect(parseLocal("")).toBeUndefined();
  });

  it("Heute, Morgen, sonst Datum", () => {
    expect(whenLabel(hass(), new Date(2026, 11, 13, 14, 0), now)).toBe("Heute 14:00");
    expect(whenLabel(hass(), new Date(2026, 11, 14, 9, 5), now)).toBe("Morgen 09:05");
    expect(whenLabel(hass(), new Date(2026, 11, 20, 14, 0), now)).toMatch(/20\.12\. 14:00$/);
  });
});
