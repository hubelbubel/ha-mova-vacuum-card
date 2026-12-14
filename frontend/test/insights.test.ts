import { describe, expect, it } from "vitest";
import {
  allRuns,
  bucketAverage,
  bucketsFromRuns,
  bucketsFromStatistics,
  daysAgo,
  emptyBuckets,
  gridLevel,
  periodStart,
  roomStats,
  statisticsRequest,
  totals,
  weekGrid,
} from "../src/insights";

const sek = (d: Date) => d.getTime() / 1000;
// Mittwoch, 16.12.2026, 10:30 Ortszeit
const jetzt = new Date(2026, 11, 16, 10, 30);

describe("Wochen und Monate", () => {
  it("beginnt Wochen am Montag und Monate am Ersten", () => {
    expect(periodStart(jetzt, "week")).toEqual(new Date(2026, 11, 14));
    expect(periodStart(new Date(2026, 11, 13, 23), "week")).toEqual(new Date(2026, 11, 7));
    expect(periodStart(jetzt, "month")).toEqual(new Date(2026, 11, 1));
  });

  it("legt zwölf Perioden bis zur laufenden an", () => {
    const wochen = emptyBuckets(jetzt, "week");
    expect(wochen).toHaveLength(12);
    expect(wochen[11]).toMatchObject({ start: new Date(2026, 11, 14).getTime(), current: true });
    expect(wochen[0].start).toBe(new Date(2026, 8, 28).getTime());
    const monate = emptyBuckets(jetzt, "month");
    expect(monate[0].start).toBe(new Date(2026, 0, 1).getTime());
    expect(monate.filter((b) => b.current)).toHaveLength(1);
  });

  it("fragt den Recorder einen Tag vor der ersten Periode", () => {
    const req = statisticsRequest(["sensor.a"], jetzt, "month");
    expect(req).toMatchObject({ type: "recorder/statistics_during_period", period: "month", types: ["change"] });
    expect(Date.parse(req.start_time)).toBe(new Date(2025, 11, 31).getTime());
  });

  it("verteilt den Zuwachs aus der Langzeitstatistik auf die Wochen", () => {
    const woche = (tag: number) => new Date(2026, 11, tag).getTime();
    const reply = {
      "sensor.flaeche": [
        { start: woche(7), change: 120 },
        { start: woche(14), change: 35.5 },
        // Home Assistant in einer anderen Zeitzone: Beginn ein paar Stunden früher
        { start: woche(0) - 3 * 3600 * 1000, change: 0 },
        { start: woche(7) - 7 * 86400 * 1000 * 20, change: 999 },
      ],
      "sensor.anzahl": [
        { start: woche(7) - 2 * 3600 * 1000, change: 3 },
        { start: woche(14), change: null },
      ],
    };
    const ids = { area: "sensor.flaeche", count: "sensor.anzahl", minutes: "sensor.zeit" };
    const b = bucketsFromStatistics(reply, ids, jetzt, "week")!;
    expect(b[10]).toMatchObject({ area: 120, count: 3, minutes: 0 });
    expect(b[11]).toMatchObject({ area: 35.5, count: 0, current: true });
    expect(totals(b)).toEqual({ area: 155.5, minutes: 0, count: 3 });
  });

  it("meldet nichts, wenn der Recorder für den Roboter nichts hat", () => {
    expect(bucketsFromStatistics({}, { area: "sensor.flaeche" }, jetzt, "week")).toBeUndefined();
    expect(bucketsFromStatistics(undefined, { area: "sensor.flaeche" }, jetzt, "week")).toBeUndefined();
  });

  it("zählt ohne Langzeitstatistik die Läufe", () => {
    const laeufe = [
      { start: sek(new Date(2026, 11, 15, 9)), minutes: 40, area: 50 },
      { start: sek(new Date(2026, 11, 16, 8)), minutes: 20, area: 25 },
      { start: sek(new Date(2026, 11, 2, 8)), minutes: 30, area: 30 },
    ];
    const b = bucketsFromRuns(laeufe, jetzt, "week");
    expect(b[11]).toMatchObject({ area: 75, minutes: 60, count: 2 });
    expect(b[9]).toMatchObject({ area: 30, count: 1 });
    expect(bucketsFromRuns(laeufe, jetzt, "month")[11].count).toBe(3);
  });

  it("mittelt nur abgeschlossene Perioden ab der ersten mit Daten", () => {
    const b = emptyBuckets(jetzt, "week");
    b[8].area = 100;
    b[9].area = 0;
    b[10].area = 50;
    b[11].area = 500;
    expect(bucketAverage(b, "area")).toBe(50);
    b[9].minutes = 90;
    b[10].minutes = 30;
    expect(bucketAverage(b, "minutes")).toBe(1);
    expect(bucketAverage(b, "count")).toBeUndefined();
  });
});

describe("Läufe zusammenführen", () => {
  it("nimmt Archiv und Verlauf ohne Doppelte, das Archiv mit Räumen gewinnt", () => {
    const list = allRuns(
      [{ start: 1000, minuten: 30, flaeche: 40, fertig: true, raeume: [1, 2] }],
      [
        { start: 1000.2, minutes: 30, area: 40, blocked: 0 },
        { start: 500, minutes: 10, area: 12, completed: false, blocked: 0 },
      ],
    );
    expect(list).toEqual([
      { start: 500, minutes: 10, area: 12, completed: false },
      { start: 1000, minutes: 30, area: 40, completed: true, rooms: [1, 2] },
    ]);
  });
});

describe("Räume", () => {
  const tag = (d: number, h = 10) => sek(new Date(2026, 11, d, h));
  const archiv = {
    raumnamen: { "1": "Wohnzimmer", "2": "Küche", "3": "Bad", "4": "Flur" },
    laeufe: [
      { start: tag(1), fertig: true, raeume: [1, 2] },
      { start: tag(10), fertig: true, raeume: [2] },
      { start: tag(15), fertig: true, raeume: [2, 3, 99] },
      { start: sek(new Date(2026, 9, 1)), fertig: true, raeume: [3] },
    ],
  };

  it("zeigt den am längsten nicht gereinigten Raum zuerst", () => {
    const stats = roomStats(archiv, sek(jetzt));
    expect(stats.map((s) => s.name)).toEqual(["Flur", "Wohnzimmer", "Bad", "Küche"]);
    expect(stats[0]).toEqual({ id: 4, name: "Flur", recent: 0, total: 0 });
    expect(stats.find((s) => s.id === 2)).toMatchObject({ last: tag(15), recent: 3, total: 3 });
    expect(stats.find((s) => s.id === 3)).toMatchObject({ recent: 1, total: 2 });
  });

  it("kommt ohne Archiv aus", () => {
    expect(roomStats(undefined, sek(jetzt))).toEqual([]);
  });

  it("zählt Tage nach dem Kalender", () => {
    expect(daysAgo(sek(new Date(2026, 11, 16, 0, 5)), sek(jetzt))).toBe(0);
    expect(daysAgo(sek(new Date(2026, 11, 15, 23, 55)), sek(jetzt))).toBe(1);
    expect(daysAgo(sek(new Date(2026, 10, 16, 12)), sek(jetzt))).toBe(30);
  });
});

describe("Wochentag und Uhrzeit", () => {
  it("zählt Starts je Wochentag und Zwei-Stunden-Feld", () => {
    const grid = weekGrid([
      { start: sek(new Date(2026, 11, 14, 9, 15)) },
      { start: sek(new Date(2026, 11, 7, 8, 0)) },
      { start: sek(new Date(2026, 11, 20, 23, 59)) },
    ]);
    expect(grid).toHaveLength(7);
    expect(grid[0][4]).toBe(2);
    expect(grid[6][11]).toBe(1);
    expect(grid.flat().reduce((a, b) => a + b, 0)).toBe(3);
  });

  it("stuft Felder in vier Stufen ein", () => {
    expect([0, 1, 2, 3, 4, 5].map((v) => gridLevel(v, 5))).toEqual([0, 1, 2, 3, 4, 4]);
    expect(gridLevel(3, 0)).toBe(0);
  });
});
