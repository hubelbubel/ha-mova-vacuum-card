import { describe, expect, it } from "vitest";
import { averages, duration, niceMax, runs, textKey, totalMinutes } from "../src/stats";
import { kindText, runText } from "../src/stats-view";
import type { Hass } from "../src/hass";

const history = {
  "12-09 10:00": {
    timestamp: 1765274400,
    cleaning_time: "42 min",
    cleaned_area: "58 m²",
    status: "Room cleaning",
    completed: true,
    cleanup_method: "Default mode",
    blocked_rooms: { "2": "Restricted" },
  },
  "12-08 09:00": {
    timestamp: 1765184400,
    cleaning_time: "10 min",
    cleaned_area: "12 m²",
    status: "Cleaning",
    completed: false,
    cleanup_method: "Cleangenius",
  },
  "12-07 08:00": { timestamp: 1765094400, cleaning_time: "30 min", cleaned_area: "40 m²" },
  kaputt: "kein Objekt",
  ohne_zeit: { cleaning_time: "5 min" },
};

describe("Verlauf", () => {
  it("liest die Einträge des Add-ons, älteste zuerst", () => {
    const list = runs(history);
    expect(list.map((r) => r.area)).toEqual([40, 12, 58]);
    expect(list[2]).toMatchObject({ minutes: 42, status: "room_cleaning", method: "default_mode", completed: true, blocked: 1 });
    expect(list[1].method).toBe("cleangenius");
    expect(list[0].completed).toBeUndefined();
  });

  it("mittelt nur über vollständige Reinigungen", () => {
    expect(averages(runs(history))).toEqual({ area: 49, minutes: 36, count: 2 });
    expect(averages([])).toEqual({ count: 0 });
  });
});

describe("Formate", () => {
  it("schreibt Dauer und Schlüssel", () => {
    expect(duration(45)).toBe("45 min");
    expect(duration(5230)).toBe("87 h 10 min");
    const mop = { start: 10_000, minutes: 40 };
    expect(totalMinutes(mop)).toBe(40);
    expect(totalMinutes(mop, 10_000 - 50 * 60)).toBe(90); // ab dem Start des Saugens
    expect(totalMinutes({ start: 10_000, minutes: 0 }, 9000)).toBe(0);
    expect(textKey("Water stain cleaning")).toBe("water_stain_cleaning");
    expect(textKey(3)).toBeUndefined();
  });

  it("rundet die Achse", () => {
    expect(niceMax(58)).toBe(100);
    expect(niceMax(42)).toBe(50);
    expect(niceMax(21)).toBe(25);
    expect(niceMax(0)).toBe(10);
  });
});

describe("Was getan wurde", () => {
  const hass = { states: {}, language: "de" } as unknown as Hass;
  it("nennt Saugen und Wischen, ohne genaue Spur nichts", () => {
    expect(kindText(hass, "saugen")).toBe("Gesaugt");
    expect(kindText(hass, "wischen")).toBe("Gewischt");
    expect(kindText(hass, null)).toBeUndefined();
  });

  it("lässt das Verfahren weg, das E40 und E30 bei jeder Reinigung melden", () => {
    const run = { start: 1, minutes: 79, area: 38, status: "cleaning", blocked: 0 };
    expect(runText(hass, { ...run, method: "customized_cleaning" })).toBe("38 m² · 1 h 19 min · Ganze Wohnung");
    expect(runText(hass, { ...run, method: "cleangenius" })).toBe("38 m² · 1 h 19 min · Ganze Wohnung · CleanGenius");
  });
});
