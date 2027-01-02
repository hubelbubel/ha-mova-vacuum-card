/**
 * Favoriten und geplante Läufe: Auftrag aus der Auswahl der Karte bauen, beschreiben, Zeiten.
 * Gespeichert und ausgeführt wird in der Integration (Aktionen `mova_cockpit.*`); die Karte
 * liest Favoriten und Pläne aus den Attributen ihrer Sensoren. Ohne Lit, damit testbar.
 */
import { settingOption } from "./settings-catalog";
import { wetnessZone } from "./wetness";
import type { Target } from "./actions";
import { normZone } from "./actions";
import type { Hass } from "./hass";
import { UNAVAILABLE } from "./hass";
import { optionLabel, roomText, t } from "./i18n";

export const DOMAIN = "mova_cockpit";

export interface Job {
  ziel: "alles" | "raeume" | "zonen" | "punkt";
  raeume?: number[];
  raumnamen?: string[];
  zonen?: number[][];
  punkt?: number[];
  wiederholungen: number;
  einstellungen?: Record<string, string>;
}

export interface Favorite extends Job {
  id: string;
  name: string;
}

export interface Plan extends Job {
  id: string;
  /** ISO-Zeit (UTC). */
  zeit: string;
  /** Name des Favoriten, falls einer geplant wurde. */
  name?: string;
}

export interface Planner {
  favorites: Favorite[];
  plans: Plan[];
}

/** Favoriten und Pläne zum Sauger; undefined, wenn die Integration ihn nicht kennt. */
export function plannerFor(hass: Hass, vacuum: string): Planner | undefined {
  let favorites: Favorite[] | undefined;
  let plans: Plan[] | undefined;
  for (const [id, s] of Object.entries(hass.states)) {
    if (!id.startsWith("sensor.") || s.attributes?.sauger !== vacuum) continue;
    if (Array.isArray(s.attributes.favoriten)) favorites = s.attributes.favoriten as Favorite[];
    if (Array.isArray(s.attributes.plaene)) plans = s.attributes.plaene as Plan[];
  }
  if (!favorites && !plans) return undefined;
  return { favorites: favorites ?? [], plans: plans ?? [] };
}

/** Einstellungen, die ein Auftrag mitnimmt (Schlüssel wie im Add-on). */
export type SettingKey =
  | "cleangenius"
  | "cleangenius_mode"
  | "cleaning_mode"
  | "cleaning_route"
  | "max_suction_power"
  | "suction_level"
  | "mop_pad_humidity"
  | "wetness_level";

/**
 * Aktuelle Einstellungen des Roboters für einen Auftrag. Nur verfügbare Entitäten; bei Max kein
 * Saugstufe, bei CleanGenius weder Saugstufe noch Wasser noch Route (wählt dann der Roboter), dafür
 * der Ablauf (saugen und wischen oder erst saugen, dann wischen).
 */
export function currentSettings(get: (key: SettingKey) => string | undefined): Record<string, string> {
  const out: Record<string, string> = {};
  const put = (key: SettingKey) => {
    const v = get(key);
    if (v !== undefined && !UNAVAILABLE.has(v)) out[key] = v;
  };
  put("cleangenius");
  put("cleaning_mode");
  const genius = out.cleangenius !== undefined && out.cleangenius !== "off";
  put("max_suction_power");
  if (genius) put("cleangenius_mode");
  else {
    put("cleaning_route");
    if (out.max_suction_power !== "on") put("suction_level");
    if (out.cleaning_mode !== "sweeping") {
      put("wetness_level");
      if (out.wetness_level === undefined) put("mop_pad_humidity");
    }
  }
  return out;
}

/** Auftrag aus der Auswahl; undefined, wenn noch etwas fehlt (Zone, Punkt). */
export function jobFrom(
  target: Target,
  repeats: number,
  roomName: (id: number) => string | undefined,
  settings: Record<string, string>,
): Job | undefined {
  const base = { wiederholungen: Math.min(3, Math.max(1, Math.round(repeats) || 1)), einstellungen: settings };
  switch (target.kind) {
    case "rooms":
      if (!target.rooms.length) return { ziel: "alles", ...base };
      return {
        ziel: "raeume",
        raeume: [...target.rooms],
        raumnamen: target.rooms.map((r) => roomName(r) ?? `#${r}`),
        ...base,
      };
    case "zones":
      return target.zones.length ? { ziel: "zonen", zonen: target.zones.map(normZone), ...base } : undefined;
    case "point":
      return target.point
        ? { ziel: "punkt", punkt: [Math.round(target.point.x), Math.round(target.point.y)], ...base }
        : undefined;
  }
}

/** Was gereinigt wird: Räume mit Namen, Zonen, Punkt oder alles. */
export function jobTarget(hass: Hass | undefined, job: Job): string {
  switch (job.ziel) {
    case "raeume": {
      if (job.raumnamen?.length) return job.raumnamen.map((name) => roomText(hass, name)).join(", ");
      const n = job.raeume?.length ?? 0;
      return n === 1 ? t(hass, "job_room") : t(hass, "job_rooms", { count: n });
    }
    case "zonen": {
      const n = job.zonen?.length ?? 0;
      return n === 1 ? t(hass, "job_zone") : t(hass, "job_zones", { count: n });
    }
    case "punkt":
      return t(hass, "job_spot");
    default:
      return t(hass, "scope_all");
  }
}

/** Einstellungen und Durchgänge, kurz: „Saugen · Stark · ×2“. */
export function jobSettings(hass: Hass | undefined, job: Job): string {
  const e = job.einstellungen ?? {};
  const parts: string[] = [];
  if (e.cleaning_mode) parts.push(optionLabel(hass, e.cleaning_mode));
  if (e.cleangenius && e.cleangenius !== "off") {
    parts.push(`${t(hass, "cleangenius")} ${optionLabel(hass, e.cleangenius)}`);
    if (e.cleangenius_mode) parts.push(optionLabel(hass, e.cleangenius_mode));
  } else {
    if (e.max_suction_power === "on") parts.push(t(hass, "max"));
    else if (e.suction_level) parts.push(optionLabel(hass, e.suction_level));
    if (e.wetness_level && e.cleaning_mode !== "sweeping") {
      const level = Number(e.wetness_level);
      parts.push(`${optionLabel(hass, wetnessZone(level))} (${level})`);
    } else if (e.mop_pad_humidity && e.cleaning_mode !== "sweeping") parts.push(optionLabel(hass, e.mop_pad_humidity));
    if (e.cleaning_route && e.cleaning_route !== "standard") parts.push(settingOption(hass, "cleaning_route", e.cleaning_route));
  }
  if (job.wiederholungen > 1) parts.push(`×${job.wiederholungen}`);
  return parts.join(" · ");
}

/** Vorschlag für den Namen eines Favoriten. */
export function suggestName(hass: Hass | undefined, job: Job): string {
  const mode = job.einstellungen?.cleaning_mode;
  const what = jobTarget(hass, job);
  const name = mode ? `${what} – ${optionLabel(hass, mode)}` : what;
  return (job.wiederholungen > 1 ? `${name} ×${job.wiederholungen}` : name).slice(0, 40);
}

const pad = (n: number) => String(n).padStart(2, "0");

/** Wert für `<input type="datetime-local">` in der Ortszeit des Browsers. */
export function localInput(d: Date): string {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

/** Wert von `<input type="datetime-local">` → Date (Ortszeit); undefined bei Unsinn. */
export function parseLocal(value: string): Date | undefined {
  const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(value);
  if (!m) return undefined;
  const d = new Date(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]);
  return Number.isNaN(d.getTime()) ? undefined : d;
}

/** Vorschlag: in einer Stunde, auf die nächste Viertelstunde gerundet. */
export function defaultPlanTime(now: Date): Date {
  const d = new Date(now.getTime() + 60 * 60 * 1000);
  d.setSeconds(0, 0);
  d.setMinutes(Math.ceil(d.getMinutes() / 15) * 15);
  return d;
}

/** Morgen um diese Uhrzeit (Ortszeit). */
export function tomorrowAt(now: Date, hours: number, minutes = 0): Date {
  return new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, hours, minutes);
}

/** „Heute 14:00“, „Morgen 09:30“, sonst „Sa. 20.12. 14:00“. */
export function whenLabel(hass: Hass | undefined, when: Date, now: Date): string {
  const locale = hass?.locale?.language ?? hass?.language ?? "de";
  const time = `${pad(when.getHours())}:${pad(when.getMinutes())}`;
  const day = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const diff = Math.round((day(when) - day(now)) / 86400000);
  if (diff === 0) return `${t(hass, "today")} ${time}`;
  if (diff === 1) return `${t(hass, "tomorrow")} ${time}`;
  const date = new Intl.DateTimeFormat(locale, { weekday: "short", day: "2-digit", month: "2-digit" }).format(when);
  return `${date} ${time}`;
}
