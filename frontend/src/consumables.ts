/**
 * Verbrauchsteile in der Seitenleiste: was zu tun ist (wechseln, reinigen, nachfüllen), wo das Teil
 * sitzt (für die Zeichnung), wann es voraussichtlich fällig wird und wann es zuletzt gewechselt wurde.
 * Ohne Lit, damit testbar.
 */
import type { TrackKind } from "./map";
import { lookup, type Robot } from "./entities";
import { numberOf, stateOf, type Hass } from "./hass";
import { PARTS, levelOf, type Level } from "./maintenance";

export type Care = "replace" | "clean" | "refill";
/** Ansicht der Zeichnung: Roboter von unten, Roboter von oben (Deckel offen), Station. */
export type View = "unten" | "oben" | "station";

export const PART_INFO: Record<string, { care: Care; view: View }> = {
  main_brush: { care: "replace", view: "unten" },
  side_brush: { care: "replace", view: "unten" },
  filter: { care: "replace", view: "oben" },
  sensor: { care: "clean", view: "unten" },
  wheel: { care: "clean", view: "unten" },
  mop_pad: { care: "replace", view: "unten" },
  fluffing_roller: { care: "clean", view: "unten" },
  roller_mop_filter: { care: "clean", view: "unten" },
  filter_cleaning: { care: "clean", view: "oben" },
  onboard_dirty_water_tank: { care: "clean", view: "oben" },
  silver_ion: { care: "replace", view: "station" },
  tank_filter: { care: "replace", view: "station" },
  squeegee: { care: "replace", view: "station" },
  detergent: { care: "refill", view: "station" },
  dirty_water_channel: { care: "clean", view: "station" },
  deodorizer: { care: "replace", view: "station" },
  water_outlet_filter: { care: "clean", view: "station" },
  track_cleaning: { care: "clean", view: "station" },
  washboard_cleaning: { care: "clean", view: "station" },
  antiscalant: { care: "refill", view: "station" },
};

/** Station: Behälter und ihr Zustandssensor, mit dem Teil der Zeichnung. */
export const STATION_ITEMS = [
  ["clean_water_tank_status", "clean_tank"],
  ["dirty_water_tank_status", "dirty_tank"],
  ["dust_bag_status", "dust_bag"],
  ["detergent_status", "detergent"],
] as const;

export interface ArchiveRun {
  start: number;
  minuten?: number | null;
  flaeche?: number | null;
  fertig: boolean;
  art?: string;
  verfahren?: string;
  durchgaenge?: number;
  gesperrt?: string[];
  raeume?: number[];
}

export interface Archive {
  laeufe: ArchiveRun[];
  wechsel: Record<string, string[]>;
  raumnamen: Record<string, string>;
  /** Starts der Läufe mit gespeichertem Fahrweg (die jüngsten). */
  wege?: number[];
  /** Was auf diesen Fahrwegen getan wurde: Start (ganze Sekunden) → Art; nur mit genauer Spur. */
  wege_art?: Record<string, TrackKind>;
}

const DAY = 86400;

export interface Usage {
  /** Minuten Reinigung pro Tag. */
  perDay: number;
  /** Anzahl der Läufe und Tage, aus denen gemittelt wurde. */
  count: number;
  days: number;
}

/**
 * Minuten Reinigung pro Tag aus Läufen (Start in Sekunden, Minuten) der letzten `days` Tage.
 * Der Zeitraum beginnt frühestens beim ersten bekannten Lauf; unter 3 Tagen oder 2 Läufen: undefined.
 */
export function usage(runs: { start: number; minutes: number }[], now: number, days = 30): Usage | undefined {
  if (!runs.length) return undefined;
  const first = Math.min(...runs.map((r) => r.start));
  const from = Math.max(now - days * DAY, first);
  const span = (now - from) / DAY;
  const recent = runs.filter((r) => r.start >= from && r.start <= now);
  if (span < 3 || recent.length < 2) return undefined;
  return { perDay: recent.reduce((s, r) => s + r.minutes, 0) / span, count: recent.length, days: Math.round(span) };
}

/** Voraussichtlich fällig: Reststunden geteilt durch Reinigungsminuten pro Tag. */
export function dueDate(hoursLeft: number | undefined, perDay: number | undefined, now: number): Date | undefined {
  if (hoursLeft === undefined || !perDay || perDay <= 0) return undefined;
  return new Date((now + ((hoursLeft * 60) / perDay) * DAY) * 1000);
}

/** Läufe aus Archiv und Verlauf zusammen, ohne Doppelte (gleicher Start). */
export function mergeRuns(archive: ArchiveRun[], history: { start: number; minutes: number }[]): { start: number; minutes: number }[] {
  const out = new Map<number, number>();
  for (const r of history) out.set(Math.round(r.start), r.minutes);
  for (const r of archive) out.set(Math.round(r.start), r.minuten ?? 0);
  return [...out.entries()].map(([start, minutes]) => ({ start, minutes })).sort((a, b) => a.start - b.start);
}

export interface Consumable {
  part: string;
  care: Care;
  view: View;
  percent?: number;
  hours?: number;
  level: Level;
  reset?: string;
  due?: Date;
  /** Zuletzt gewechselt bzw. gereinigt (aus dem Archiv). */
  last?: Date;
}

export function consumables(hass: Hass, robot: Pick<Robot, "prefix" | "vacuum">, perDay: number | undefined, wechsel: Record<string, string[]>, now: number): Consumable[] {
  const out: Consumable[] = [];
  for (const [part, left, hoursKey, reset] of PARTS) {
    const leftId = lookup(hass, robot, "sensor", left);
    if (!leftId) continue;
    const percent = numberOf(hass, leftId);
    const hours = hoursKey ? numberOf(hass, lookup(hass, robot, "sensor", hoursKey)) : undefined;
    const info = PART_INFO[part] ?? { care: "replace", view: "unten" };
    const dates = wechsel[part] ?? [];
    out.push({
      part,
      ...info,
      percent,
      hours,
      level: levelOf(percent),
      reset: lookup(hass, robot, "button", reset),
      due: percent !== undefined && percent <= 0 ? undefined : dueDate(hours, perDay, now),
      last: dates.length ? new Date(dates[dates.length - 1]) : undefined,
    });
  }
  const order = { due: 0, soon: 1, ok: 2 };
  return out.sort((a, b) => order[a.level] - order[b.level] || (a.percent ?? 100) - (b.percent ?? 100));
}

/** Zustand eines Behälters der Station; undefined, wenn es den Sensor nicht gibt. */
export function stationState(hass: Hass, robot: Pick<Robot, "prefix" | "vacuum">, sensor: string): string | undefined {
  return stateOf(hass, lookup(hass, robot, "sensor", sensor));
}
