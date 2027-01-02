import { describe, expect, it } from "vitest";
import { PART_INFO, STATION_ITEMS, consumables, dueDate, mergeRuns, usage } from "../src/consumables";
import { robotList } from "../src/entities";
import type { Hass, HassEntityRegistryDisplayEntry } from "../src/hass";
import { SPOT } from "../src/illustrations";
import { PARTS } from "../src/maintenance";
import { tipOf } from "../src/panel-i18n";
import { settingEntities, settingOption, settingText } from "../src/settings-catalog";

const DAY = 86400;
const NOW = 1_765_000_000;

function hassWith(
  states: [string, string, Record<string, unknown>?][],
  entities: HassEntityRegistryDisplayEntry[] = [],
  language = "de",
): Hass {
  return {
    states: Object.fromEntries(states.map(([id, s, attributes]) => [id, { entity_id: id, state: s, attributes: attributes ?? {} }])),
    entities: Object.fromEntries(entities.map((e) => [e.entity_id, e])),
    language,
    callService: async () => undefined,
  };
}

describe("Schätzung der Fälligkeit", () => {
  it("mittelt die Minuten über die letzten 30 Tage", () => {
    const runs = [
      { start: NOW - 40 * DAY, minutes: 500 },
      { start: NOW - 20 * DAY, minutes: 60 },
      { start: NOW - 10 * DAY, minutes: 90 },
      { start: NOW - 1 * DAY, minutes: 150 },
    ];
    expect(usage(runs, NOW)).toEqual({ perDay: 10, count: 3, days: 30 });
  });

  it("beginnt beim ersten bekannten Lauf und braucht drei Tage", () => {
    expect(usage([{ start: NOW - 2 * DAY, minutes: 30 }, { start: NOW - DAY, minutes: 30 }], NOW)).toBeUndefined();
    expect(usage([{ start: NOW - 5 * DAY, minutes: 50 }], NOW)).toBeUndefined();
    expect(usage([{ start: NOW - 5 * DAY, minutes: 50 }, { start: NOW - DAY, minutes: 50 }], NOW)).toEqual({
      perDay: 20,
      count: 2,
      days: 5,
    });
    expect(usage([], NOW)).toBeUndefined();
  });

  it("rechnet Reststunden in ein Datum um", () => {
    // 10 h bei 30 min am Tag: 20 Tage.
    expect(dueDate(10, 30, NOW)?.getTime()).toBe((NOW + 20 * DAY) * 1000);
    expect(dueDate(undefined, 30, NOW)).toBeUndefined();
    expect(dueDate(10, undefined, NOW)).toBeUndefined();
    expect(dueDate(10, 0, NOW)).toBeUndefined();
  });

  it("führt Archiv und Verlauf ohne Doppelte zusammen", () => {
    const merged = mergeRuns(
      [
        { start: 100.2, minuten: 30, fertig: true },
        { start: 50, minuten: null, fertig: false },
      ],
      [
        { start: 100, minutes: 31 },
        { start: 200, minutes: 20 },
      ],
    );
    expect(merged).toEqual([
      { start: 50, minutes: 0 },
      { start: 100, minutes: 30 },
      { start: 200, minutes: 20 },
    ]);
  });
});

describe("Verbrauchsteile", () => {
  const hass = hassWith([
    ["vacuum.e40", "docked"],
    ["sensor.e40_main_brush_left", "72"],
    ["sensor.e40_main_brush_time_left", "216"],
    ["button.e40_reset_main_brush", "unknown"],
    ["sensor.e40_filter_left", "4"],
    ["sensor.e40_filter_time_left", "6"],
    ["sensor.e40_side_brush_left", "15"],
    ["sensor.e40_side_brush_time_left", "30"],
    ["sensor.e40_antiscalant", "0"],
  ]);
  const robot = { vacuum: "vacuum.e40", prefix: "e40" };

  it("sortiert Fälliges nach vorn und schätzt den Termin", () => {
    const list = consumables(hass, robot, 60, { main_brush: ["2026-11-01T10:00:00+00:00", "2026-12-01T08:00:00+00:00"] }, NOW);
    expect(list.map((c) => c.part)).toEqual(["antiscalant", "filter", "side_brush", "main_brush"]);
    const brush = list[3];
    expect(brush).toMatchObject({ care: "replace", view: "unten", percent: 72, hours: 216, level: "ok", reset: "button.e40_reset_main_brush" });
    expect(brush.due?.getTime()).toBe((NOW + 216 * DAY) * 1000);
    expect(brush.last?.toISOString()).toBe("2026-12-01T08:00:00.000Z");
    // Schon bei 0 %: kein Termin mehr, sondern „jetzt fällig“.
    expect(list[0]).toMatchObject({ care: "refill", level: "due", due: undefined });
    expect(list[1].reset).toBeUndefined();
  });

  it("hat für jedes Teil Pflege, Zeichnung und Hinweis", () => {
    for (const [part] of PARTS) {
      expect(PART_INFO[part], part).toBeDefined();
      expect(SPOT[part]?.[0], part).toBe(PART_INFO[part].view);
      expect(tipOf(undefined, part), part).not.toBe("");
      expect(tipOf({ ...hass, language: "en" }, part), part).not.toBe("");
    }
    for (const [, key] of STATION_ITEMS) expect(SPOT[key]?.[0], key).toBe("station");
  });
});

describe("Geräteeinstellungen", () => {
  const device = "dev1";
  const reg = (entity_id: string, entity_category: "config" | "diagnostic" | null = null, name?: string) => ({
    entity_id,
    device_id: device,
    entity_category,
    name,
  });

  it("findet die Einstellungen des Geräts und ordnet sie in Gruppen", () => {
    const hass = hassWith(
      [
        ["vacuum.e40", "docked"],
        ["switch.e40_dnd", "on"],
        ["text.e40_dnd_start", "22:00"],
        ["text.e40_dnd_end", "07:00"],
        ["select.e40_carpet_cleaning", "adaptation"],
        ["select.e40_suction_level", "standard"],
        ["number.e40_volume", "60"],
        ["switch.e40_child_lock", "off"],
        ["switch.e40_new_thing", "off"],
        ["switch.e40_not_a_setting", "off"],
        ["switch.other_dnd", "off"],
        ["sensor.e40_filter_left", "50"],
      ],
      [
        { entity_id: "vacuum.e40", device_id: device },
        reg("switch.e40_dnd", "config"),
        reg("text.e40_dnd_start", "config"),
        reg("text.e40_dnd_end", "config"),
        reg("select.e40_carpet_cleaning", "config"),
        reg("select.e40_suction_level"),
        reg("number.e40_volume", "config"),
        reg("switch.e40_child_lock", "config"),
        reg("switch.e40_new_thing", "config", "Neues Ding"),
        reg("switch.e40_not_a_setting"),
        reg("sensor.e40_filter_left", "diagnostic"),
        { entity_id: "switch.other_dnd", device_id: "dev2", entity_category: "config" },
      ],
    );
    const list = settingEntities(hass, "vacuum.e40");
    expect(list.map((s) => [s.group, s.suffix])).toEqual([
      ["teppich", "carpet_cleaning"],
      ["nicht_stoeren", "dnd"],
      ["nicht_stoeren", "dnd_start"],
      ["nicht_stoeren", "dnd_end"],
      ["roboter", "volume"],
      ["roboter", "child_lock"],
      ["weitere", "new_thing"],
    ]);
  });

  it("nimmt ohne Gerät den Präfix des Saugers", () => {
    const hass = hassWith([
      ["vacuum.e40", "docked"],
      ["switch.e40_dnd", "on"],
      ["switch.e40_2_dnd", "on"],
      ["number.e40_volume", "60"],
    ]);
    hass.entities = undefined;
    // Ohne Registry ist „e40_2_dnd“ nicht von „e40“ zu trennen; es gilt als unbekannte Einstellung und fällt weg.
    expect(settingEntities(hass, "vacuum.e40").map((s) => s.entityId)).toEqual(["switch.e40_dnd", "number.e40_volume"]);
  });

  it("benennt Einstellungen und Optionen", () => {
    expect(settingText(undefined, "dnd", "x").name).toBe("Nicht stören");
    expect(settingText({ language: "en" } as Hass, "dnd", "x").name).toBe("Do not disturb");
    expect(settingText(undefined, "unbekannt", "Neues Ding")).toEqual({ name: "Neues Ding", help: "" });
    expect(settingOption(undefined, "carpet_cleaning", "remove_mop")).toBe("Mopps ablegen");
    expect(settingOption({ language: "en" } as Hass, "carpet_cleaning", "remove_mop")).toBe("Remove mops");
    // Neu in MOVA Local 0.3.17: vier Routen beim V50 Ultra, „Mopping Type“ bei Robotern ohne Route.
    expect(settingOption(undefined, "cleaning_route", "intensive")).toBe("Intensiv");
    expect(settingOption(undefined, "cleaning_route", "deep")).toBe("Tiefenreinigung");
    expect(settingText(undefined, "mopping_type", "Mopping Type").name).toBe("Wischart");
    expect(settingOption(undefined, "mopping_type", "accurate")).toBe("Genau");
  });
});

describe("Roboter der Seitenleiste", () => {
  it("zeigt eingerichtete zuerst, dann weitere des Add-ons", () => {
    const hass = hassWith([
      ["vacuum.mova_e40", "docked", { friendly_name: "MOVA E40 Ultra" }],
      ["camera.mova_e40_map", "idle"],
      ["vacuum.mova_e30", "docked", { friendly_name: "MOVA E30 Ultra" }],
      ["camera.mova_e30_map", "idle"],
      ["vacuum.fremd", "docked", { friendly_name: "Anderer" }],
      ["sensor.mova_e40_favoriten", "0", { sauger: "vacuum.mova_e40", favoriten: [] }],
      ["sensor.mova_e40_naechster_lauf", "unknown", { sauger: "vacuum.mova_e40", plaene: [] }],
    ]);
    expect(robotList(hass)).toEqual([
      { vacuum: "vacuum.mova_e40", name: "MOVA E40 Ultra", configured: true },
      { vacuum: "vacuum.mova_e30", name: "MOVA E30 Ultra", configured: false },
    ]);
  });
});
