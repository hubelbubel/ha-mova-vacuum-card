/**
 * Findet die Entitäten eines Roboters des Add-ons MOVA Local.
 *
 * Das Add-on legt seine Entitäten als `<domain>.<P>_<suffix>` an; `<P>` ist der Gerätename als
 * Slug und zugleich der Objekt-Teil der Sauger-Entität (`vacuum.<P>`). Wurde eine Entität
 * umbenannt, sucht die Karte sie über das Gerät des Saugers (Endung `_<suffix>`).
 */
import type { Hass } from "./hass";

type Def = readonly [domain: string, suffix: string];

export const GROUPS = {
  basis: {
    state: ["sensor", "state"],
    task_status: ["sensor", "task_status"],
    battery_level: ["sensor", "battery_level"],
    charging_status: ["sensor", "charging_status"],
    error: ["sensor", "error"],
    problem: ["binary_sensor", "problem"],
    clear_warning: ["button", "clear_warning"],
  },
  reinigung: {
    cleaning_mode: ["select", "cleaning_mode"],
    suction_level: ["select", "suction_level"],
    max_suction_power: ["switch", "max_suction_power"],
    mop_pad_humidity: ["select", "mop_pad_humidity"],
    wetness_level: ["number", "wetness_level"],
    cleangenius: ["select", "cleangenius"],
    cleangenius_mode: ["select", "cleangenius_mode"],
    cleaning_route: ["select", "cleaning_route"],
    mopping_type: ["select", "mopping_type"],
    mop_temperature: ["select", "mop_temperature"],
    cleaning_progress: ["sensor", "cleaning_progress"],
    cleaning_time: ["sensor", "cleaning_time"],
    cleaned_area: ["sensor", "cleaned_area"],
    current_room: ["sensor", "current_room"],
    skip_current_area: ["button", "skip_current_area"],
    mop_again_dirty_areas: ["button", "mop_again_dirty_areas"],
    customized_cleaning: ["switch", "customized_cleaning"],
    shortcuts: ["sensor", "shortcuts"],
  },
  karte: {
    map: ["camera", "map"],
    map_clean: ["camera", "map_clean"],
  },
  station: {
    self_wash_base_status: ["sensor", "self_wash_base_status"],
    clean_water_tank_status: ["sensor", "clean_water_tank_status"],
    dirty_water_tank_status: ["sensor", "dirty_water_tank_status"],
    dust_bag_status: ["sensor", "dust_bag_status"],
    detergent_status: ["sensor", "detergent_status"],
    auto_empty_status: ["sensor", "auto_empty_status"],
    drying_progress: ["sensor", "drying_progress"],
    drying_left: ["sensor", "drying_left"],
    mop_pad: ["sensor", "mop_pad"],
    self_clean: ["button", "self_clean"],
    manual_drying: ["button", "manual_drying"],
    start_auto_empty: ["button", "start_auto_empty"],
    auto_empty_mode: ["select", "auto_empty_mode"],
    drying_time: ["select", "drying_time"],
    self_clean_enabled: ["switch", "self_clean_enabled"],
    self_clean_frequency: ["select", "self_clean_frequency"],
    self_clean_area: ["number", "self_clean_area"],
    self_clean_time: ["number", "self_clean_time"],
    washing_mode: ["select", "washing_mode"],
    water_temperature: ["select", "water_temperature"],
    detergent_a: ["switch", "detergent_a"],
  },
  wartung: {
    main_brush_left: ["sensor", "main_brush_left"],
    main_brush_time_left: ["sensor", "main_brush_time_left"],
    side_brush_left: ["sensor", "side_brush_left"],
    side_brush_time_left: ["sensor", "side_brush_time_left"],
    filter_left: ["sensor", "filter_left"],
    filter_time_left: ["sensor", "filter_time_left"],
    sensor_dirty_left: ["sensor", "sensor_dirty_left"],
    sensor_dirty_time_left: ["sensor", "sensor_dirty_time_left"],
    wheel_dirty_left: ["sensor", "wheel_dirty_left"],
    wheel_dirty_time_left: ["sensor", "wheel_dirty_time_left"],
    antiscalant: ["sensor", "antiscalant"],
    maintenance: ["binary_sensor", "maintenance"],
    reset_main_brush: ["button", "reset_main_brush"],
    reset_side_brush: ["button", "reset_side_brush"],
    reset_filter: ["button", "reset_filter"],
    reset_sensor: ["button", "reset_sensor"],
    reset_wheel: ["button", "reset_wheel"],
    reset_antiscalant: ["button", "reset_antiscalant"],
  },
  statistik: {
    cleaning_count: ["sensor", "cleaning_count"],
    total_cleaned_area: ["sensor", "total_cleaned_area"],
    total_cleaning_time: ["sensor", "total_cleaning_time"],
    first_cleaning_date: ["sensor", "first_cleaning_date"],
    cleaning_history: ["sensor", "cleaning_history"],
  },
  komfort: {
    dnd: ["switch", "dnd"],
    volume: ["number", "volume"],
    child_lock: ["switch", "child_lock"],
    schedules: ["sensor", "schedules"],
  },
} as const satisfies Record<string, Record<string, Def>>;

export type Group = keyof typeof GROUPS;
type KeysOf<G> = G extends Record<infer K, Def> ? K : never;
export type Key = { [G in Group]: KeysOf<(typeof GROUPS)[G]> }[Group];

/** Entitäten, ohne die die Karte nicht sinnvoll arbeitet. */
export const REQUIRED: readonly Key[] = ["state", "battery_level", "cleaning_mode", "map"];

export interface Robot {
  vacuum: string;
  prefix: string;
  ids: Partial<Record<Key, string>>;
  missing: Key[];
}

export function objectId(entityId: string): string {
  return entityId.slice(entityId.indexOf(".") + 1);
}

/** Entitäten auf demselben Gerät wie der Sauger. */
function deviceEntities(hass: Hass, vacuum: string): string[] {
  const deviceId = hass.entities?.[vacuum]?.device_id;
  return deviceId
    ? Object.values(hass.entities ?? {})
        .filter((e) => e.device_id === deviceId)
        .map((e) => e.entity_id)
    : [];
}

/** Eine Entität `<domain>.<P>_<suffix>`, sonst eine des Geräts mit dieser Endung. */
export function lookup(hass: Hass, robot: Pick<Robot, "prefix" | "vacuum">, domain: string, suffix: string): string | undefined {
  const direct = `${domain}.${robot.prefix}_${suffix}`;
  if (direct in hass.states) return direct;
  return deviceEntities(hass, robot.vacuum).find(
    (id) => id.startsWith(`${domain}.`) && id.endsWith(`_${suffix}`) && id in hass.states,
  );
}

export function resolve(hass: Hass, vacuum: string): Robot {
  const robot = { vacuum, prefix: objectId(vacuum) };
  const ids: Partial<Record<Key, string>> = {};
  const missing: Key[] = [];
  for (const group of Object.values(GROUPS) as Record<string, Def>[]) {
    for (const [key, [domain, suffix]] of Object.entries(group)) {
      const found = lookup(hass, robot, domain, suffix);
      if (found) ids[key as Key] = found;
      else missing.push(key as Key);
    }
  }
  return { ...robot, ids, missing };
}

/** Sauger-Entitäten, die wie die des Add-ons aussehen (eine Kartenkamera daneben). */
export function candidates(hass: Hass): string[] {
  return Object.keys(hass.states)
    .filter((id) => id.startsWith("vacuum."))
    .sort((a, b) => Number(`camera.${objectId(b)}_map` in hass.states) - Number(`camera.${objectId(a)}_map` in hass.states));
}

export interface RobotEntry {
  vacuum: string;
  name: string;
  /** In der Integration eingerichtet (es gibt ihren Sensor „Favoriten“ mit `sauger`). */
  configured: boolean;
}

/** Roboter für die Seitenleiste: eingerichtete zuerst, dann weitere des Add-ons (mit Kartenkamera). */
export function robotList(hass: Hass): RobotEntry[] {
  const configured = new Set<string>();
  for (const s of Object.values(hass.states)) {
    const v = s.attributes?.sauger;
    if (s.entity_id.startsWith("sensor.") && typeof v === "string" && "favoriten" in s.attributes && v in hass.states) {
      configured.add(v);
    }
  }
  const others = candidates(hass).filter((v) => !configured.has(v) && `camera.${objectId(v)}_map` in hass.states);
  const name = (v: string) => String(hass.states[v]?.attributes?.friendly_name ?? objectId(v));
  const byName = (a: string, b: string) => name(a).localeCompare(name(b));
  return [
    ...[...configured].sort(byName).map((vacuum) => ({ vacuum, name: name(vacuum), configured: true })),
    ...others.sort(byName).map((vacuum) => ({ vacuum, name: name(vacuum), configured: false })),
  ];
}

/** Routen, die E40 und E30 nur in diesen Reinigungsarten fahren (Vergleich mit der App des Herstellers). */
const MOP_ROUTES = new Set(["intensive", "deep"]);
const MOP_ROUTE_MODES = new Set(["mopping", "mopping_after_sweeping"]);

/**
 * Routen zur Auswahl. Das Add-on nennt immer alle; „Intensiv“ und „Tief“ lehnt es beim E40 und E30 außerhalb von
 * „Wischen“ und „Erst saugen, dann wischen“ ab. Der V50 kann sie immer. Die gerade gesetzte Route bleibt sichtbar.
 */
export function routeOptions(hass: Hass, vacuum: string, entityId: string, mode: string | undefined): string[] {
  const entity = hass.states[entityId];
  const all = (entity?.attributes.options as string[] | undefined) ?? [];
  const device = hass.entities?.[vacuum]?.device_id;
  const model = (device && hass.devices?.[device]?.model) || "";
  if (/r2582|v50/i.test(`${model} ${vacuum}`) || (mode && MOP_ROUTE_MODES.has(mode))) return all;
  return all.filter((o) => !MOP_ROUTES.has(o) || o === entity?.state);
}
