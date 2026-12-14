/**
 * Auswertungen für den Reiter „Statistik“.
 *
 * - Wochen und Monate: aus der Langzeitstatistik von Home Assistant (die Summen-Sensoren des
 *   Add-ons haben `state_class: total_increasing`, der Recorder führt also je Stunde eine Summe;
 *   `recorder/statistics_during_period` mit `types: ["change"]` liefert den Zuwachs je Woche oder
 *   Monat). Fehlt die Langzeitstatistik, zählt das Archiv der Integration.
 * - Räume: wann zuletzt und wie oft gereinigt, aus den Räumen der Läufe im Archiv.
 * - Wochentag × Uhrzeit: Starts aller bekannten Läufe.
 */
import type { Archive, ArchiveRun } from "./consumables";
import type { Run } from "./stats";

export type Period = "week" | "month";
export type Metric = "area" | "minutes" | "count";
export const METRICS: readonly Metric[] = ["area", "minutes", "count"];
/** So viele Wochen bzw. Monate zeigt der Verlauf. */
export const PERIODS = 12;

export interface Bucket {
  /** Beginn (Ortszeit), Millisekunden. */
  start: number;
  area: number;
  minutes: number;
  count: number;
  /** Die laufende Woche bzw. der laufende Monat. */
  current: boolean;
}

/** Statistik-IDs (Entitäten) eines Roboters für die drei Kennzahlen. */
export type StatIds = Partial<Record<Metric, string>>;

/** Sensoren des Add-ons hinter den Kennzahlen. */
export const STAT_SENSORS: Record<Metric, string> = {
  area: "total_cleaned_area",
  minutes: "total_cleaning_time",
  count: "cleaning_count",
};

export interface StatRow {
  start: number;
  end?: number;
  change?: number | null;
}
export type StatsReply = Record<string, StatRow[] | undefined>;

const HOUR = 3600 * 1000;
const DAY_S = 86400;

/** Beginn der Woche (Montag 0 Uhr) bzw. des Monats, in dem `date` liegt. */
export function periodStart(date: Date, period: Period): Date {
  if (period === "month") return new Date(date.getFullYear(), date.getMonth(), 1);
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  return d;
}

export function addPeriods(date: Date, period: Period, n: number): Date {
  if (period === "month") return new Date(date.getFullYear(), date.getMonth() + n, 1);
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + 7 * n);
}

/** Die letzten `n` Wochen bzw. Monate bis einschließlich der laufenden, ohne Werte. */
export function emptyBuckets(now: Date, period: Period, n = PERIODS): Bucket[] {
  const current = periodStart(now, period);
  return Array.from({ length: n }, (_, i) => ({
    start: addPeriods(current, period, i - (n - 1)).getTime(),
    area: 0,
    minutes: 0,
    count: 0,
    current: i === n - 1,
  }));
}

function bucketOf(buckets: Bucket[], time: number, period: Period): Bucket | undefined {
  const start = periodStart(new Date(time), period).getTime();
  return buckets.find((b) => b.start === start);
}

/** Anfrage an den Recorder. Einen Tag früher beginnen: Home Assistant teilt in seiner Zeitzone ein. */
export function statisticsRequest(ids: string[], now: Date, period: Period, n = PERIODS) {
  const first = emptyBuckets(now, period, n)[0].start;
  return {
    type: "recorder/statistics_during_period",
    start_time: new Date(first - 24 * HOUR).toISOString(),
    statistic_ids: ids,
    period,
    types: ["change"],
  };
}

/**
 * Wochen bzw. Monate aus der Antwort des Recorders; undefined, wenn sie für diesen Roboter nichts
 * enthält. Eine Zeile gehört zu der Periode, in der ihr Beginn plus 12 Stunden liegt: So passt sie
 * auch, wenn Browser und Home Assistant in verschiedenen Zeitzonen laufen.
 */
export function bucketsFromStatistics(
  reply: StatsReply | undefined,
  ids: StatIds,
  now: Date,
  period: Period,
  n = PERIODS,
): Bucket[] | undefined {
  if (!reply) return undefined;
  const out = emptyBuckets(now, period, n);
  let found = false;
  for (const metric of METRICS) {
    const id = ids[metric];
    for (const row of (id && reply[id]) || []) {
      if (typeof row.change !== "number" || !Number.isFinite(row.start)) continue;
      const b = bucketOf(out, row.start + 12 * HOUR, period);
      if (!b) continue;
      b[metric] += Math.max(0, row.change);
      found = true;
    }
  }
  return found ? out : undefined;
}

/** Ein Lauf mit allem, was die Auswertungen brauchen. Start in Sekunden. */
export interface FullRun {
  start: number;
  minutes: number;
  area: number;
  completed?: boolean;
  rooms?: number[];
}

/** Läufe aus Archiv und Verlauf des Add-ons, ohne Doppelte (gleicher Start), älteste zuerst. */
export function allRuns(archive: ArchiveRun[], history: Run[]): FullRun[] {
  const out = new Map<number, FullRun>();
  for (const r of history) {
    out.set(Math.round(r.start), { start: r.start, minutes: r.minutes, area: r.area, completed: r.completed });
  }
  for (const r of archive) {
    out.set(Math.round(r.start), {
      start: r.start,
      minutes: r.minuten ?? 0,
      area: r.flaeche ?? 0,
      completed: r.fertig,
      rooms: r.raeume,
    });
  }
  return [...out.values()].sort((a, b) => a.start - b.start);
}

/** Wochen bzw. Monate aus einzelnen Läufen (wenn die Langzeitstatistik fehlt). */
export function bucketsFromRuns(list: FullRun[], now: Date, period: Period, n = PERIODS): Bucket[] {
  const out = emptyBuckets(now, period, n);
  for (const r of list) {
    const b = bucketOf(out, r.start * 1000, period);
    if (!b) continue;
    b.area += r.area;
    b.minutes += r.minutes;
    b.count += 1;
  }
  return out;
}

/** Wert einer Periode in der Einheit des Diagramms: m², Stunden, Anzahl. */
export function chartValue(b: Bucket, metric: Metric): number {
  return metric === "minutes" ? b.minutes / 60 : b[metric];
}

/**
 * Durchschnitt der abgeschlossenen Perioden, ab der ersten mit Daten (davor fehlen eher Daten, als
 * dass nicht gereinigt wurde). Unter zwei solchen Perioden: undefined.
 */
export function bucketAverage(buckets: Bucket[], metric: Metric): number | undefined {
  const done = buckets.filter((b) => !b.current);
  const first = done.findIndex((b) => b[metric] > 0);
  if (first < 0) return undefined;
  const used = done.slice(first);
  if (used.length < 2) return undefined;
  return used.reduce((s, b) => s + chartValue(b, metric), 0) / used.length;
}

export interface Totals {
  area: number;
  minutes: number;
  count: number;
}

export function totals(buckets: Bucket[]): Totals {
  const out = { area: 0, minutes: 0, count: 0 };
  for (const b of buckets) {
    out.area += b.area;
    out.minutes += b.minutes;
    out.count += b.count;
  }
  return out;
}

export interface RoomStat {
  id: number;
  name: string;
  /** Zuletzt gereinigt (Start des Laufs, Sekunden); fehlt, wenn das Archiv keinen Lauf kennt. */
  last?: number;
  /** Läufe mit diesem Raum in den letzten `days` Tagen. */
  recent: number;
  /** Läufe mit diesem Raum im ganzen Archiv. */
  total: number;
}

/** Räume des Archivs, am längsten nicht gereinigte zuerst (nie gereinigte ganz oben). */
export function roomStats(archive: Pick<Archive, "laeufe" | "raumnamen"> | undefined, now: number, days = 30): RoomStat[] {
  if (!archive) return [];
  const stats = new Map<number, RoomStat>();
  for (const [id, name] of Object.entries(archive.raumnamen ?? {})) {
    const n = Number(id);
    if (Number.isInteger(n)) stats.set(n, { id: n, name, recent: 0, total: 0 });
  }
  const from = now - days * DAY_S;
  for (const run of archive.laeufe) {
    for (const id of run.raeume ?? []) {
      const s = stats.get(id);
      if (!s) continue;
      s.total += 1;
      if (run.start >= from && run.start <= now) s.recent += 1;
      if (s.last === undefined || run.start > s.last) s.last = run.start;
    }
  }
  return [...stats.values()].sort((a, b) => (a.last ?? -Infinity) - (b.last ?? -Infinity) || a.name.localeCompare(b.name));
}

/** Ganze Tage zwischen zwei Zeitpunkten (Sekunden) nach dem Kalender, Ortszeit. */
export function daysAgo(then: number, now: number): number {
  const a = new Date(then * 1000);
  const b = new Date(now * 1000);
  const da = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
  const db = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());
  return Math.round((db - da) / (DAY_S * 1000));
}

/** Stunden je Feld im Raster Wochentag × Uhrzeit. */
export const SLOT_HOURS = 2;
export const SLOTS = 24 / SLOT_HOURS;

/** Starts je Wochentag (0 = Montag) und Zeitfeld (0 = 0–2 Uhr), Ortszeit. */
export function weekGrid(list: { start: number }[]): number[][] {
  const grid = Array.from({ length: 7 }, () => new Array<number>(SLOTS).fill(0));
  for (const r of list) {
    const d = new Date(r.start * 1000);
    grid[(d.getDay() + 6) % 7][Math.floor(d.getHours() / SLOT_HOURS)] += 1;
  }
  return grid;
}

/** Stufe 0 (leer) bis 4 (am meisten) eines Felds. */
export function gridLevel(value: number, max: number): number {
  if (value <= 0 || max <= 0) return 0;
  return Math.min(4, Math.max(1, Math.ceil((value / max) * 4)));
}
