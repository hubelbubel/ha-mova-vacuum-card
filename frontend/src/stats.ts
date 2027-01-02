/**
 * Statistik aus den Sensoren des Add-ons: Summen (`cleaning_count`, `total_cleaned_area`,
 * `total_cleaning_time`, `first_cleaning_date`) und die letzten Reinigungen (Attribute von
 * `cleaning_history`, je Eintrag `{timestamp, cleaning_time: "<n> min", cleaned_area: "<n> m²",
 * status, completed, cleanup_method, blocked_rooms, ...}`, siehe ENTITIES.md des Add-ons).
 */

export interface Run {
  /** Start, Sekunden seit 1970. */
  start: number;
  minutes: number;
  area: number;
  /** Schlüssel wie im Add-on, klein mit Unterstrich, etwa `room_cleaning`. */
  status?: string;
  method?: string;
  completed?: boolean;
  /** Räume, die der Roboter nicht erreicht hat. */
  blocked: number;
}

/** "Room cleaning" → "room_cleaning" (das Add-on schreibt Namen mit Leerzeichen, erster Buchstabe groß). */
export function textKey(text: unknown): string | undefined {
  return typeof text === "string" && text ? text.trim().toLowerCase().replace(/\s+/g, "_") : undefined;
}

function leadingNumber(value: unknown): number {
  if (typeof value === "number") return Number.isFinite(value) ? value : 0;
  const n = parseFloat(String(value ?? ""));
  return Number.isFinite(n) ? n : 0;
}

/** Die letzten Reinigungen, älteste zuerst. Unlesbare Einträge fallen weg. */
export function runs(attributes: Record<string, unknown> | undefined): Run[] {
  const out: Run[] = [];
  for (const value of Object.values(attributes ?? {})) {
    if (!value || typeof value !== "object" || Array.isArray(value)) continue;
    const rec = value as Record<string, unknown>;
    const start = leadingNumber(rec.timestamp);
    if (start <= 0) continue;
    out.push({
      start,
      minutes: leadingNumber(rec.cleaning_time),
      area: leadingNumber(rec.cleaned_area),
      status: textKey(rec.status),
      method: textKey(rec.cleanup_method),
      completed: typeof rec.completed === "boolean" ? rec.completed : undefined,
      blocked:
        rec.blocked_rooms && typeof rec.blocked_rooms === "object" ? Object.keys(rec.blocked_rooms).length : 0,
    });
  }
  return out.sort((a, b) => a.start - b.start);
}

export interface Averages {
  area?: number;
  minutes?: number;
  /** Anzahl der Reinigungen, über die gemittelt wurde (nur vollständige). */
  count: number;
}

/** Mittelwerte über die vollständigen Reinigungen (abgebrochene verfälschen sie). */
export function averages(list: Run[]): Averages {
  const done = list.filter((r) => r.completed !== false);
  if (!done.length) return { count: 0 };
  const sum = (f: (r: Run) => number) => done.reduce((s, r) => s + f(r), 0);
  return {
    area: Math.round(sum((r) => r.area) / done.length),
    minutes: Math.round(sum((r) => r.minutes) / done.length),
    count: done.length,
  };
}

/** Gesamtdauer eines Auftrags in Minuten: vom Start (`since`, sonst der des Laufs) bis zum Ende dieses Laufs. */
export function totalMinutes(run: Pick<Run, "start" | "minutes">, since = run.start): number {
  return run.minutes > 0 ? (run.start - since) / 60 + run.minutes : 0;
}

/** Minuten als „3 h 05 min“ bzw. „45 min“. */
export function duration(minutes: number): string {
  const m = Math.max(0, Math.round(minutes));
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60);
  return `${h.toLocaleString("de-DE")} h ${String(m % 60).padStart(2, "0")} min`;
}

/** Ein runder Höchstwert für die Achse (1, 2, 2,5, 5 × 10^n). */
export function niceMax(value: number): number {
  if (value <= 0) return 10;
  const exp = Math.pow(10, Math.floor(Math.log10(value)));
  for (const step of [1, 2, 2.5, 5, 10]) {
    if (value <= step * exp) return step * exp;
  }
  return 10 * exp;
}
