/**
 * Verschleißteile und Station: welche Entitäten es gibt und wie ihr Zustand zu lesen ist.
 * Teile wie im Add-on (`station.py`, PARTS); welche ein Roboter hat, steht in seinen Entitäten.
 */
import { lookup, type Robot } from "./entities";
import { numberOf, stateOf, type Hass } from "./hass";

/** Teil, Prozent-Sensor, Stunden-Sensor, Knopf zum Zurücksetzen. */
export const PARTS: readonly (readonly [part: string, left: string, hours: string, reset: string])[] = [
  ["main_brush", "main_brush_left", "main_brush_time_left", "reset_main_brush"],
  ["side_brush", "side_brush_left", "side_brush_time_left", "reset_side_brush"],
  ["filter", "filter_left", "filter_time_left", "reset_filter"],
  ["sensor", "sensor_dirty_left", "sensor_dirty_time_left", "reset_sensor"],
  ["wheel", "wheel_dirty_left", "wheel_dirty_time_left", "reset_wheel"],
  ["mop_pad", "mop_pad_left", "mop_pad_time_left", "reset_mop_pad"],
  ["silver_ion", "silver_ion_left", "silver_ion_time_left", "reset_silver_ion"],
  ["tank_filter", "tank_filter_left", "tank_filter_time_left", "reset_tank_filter"],
  ["squeegee", "squeegee_left", "squeegee_time_left", "reset_squeegee"],
  ["detergent", "detergent_left", "detergent_time_left", "reset_detergent"],
  ["dirty_water_channel", "dirty_water_channel_dirty_left", "dirty_water_channel_dirty_time_left", "reset_dirty_water_channel"],
  ["deodorizer", "deodorizer_left", "deodorizer_time_left", "reset_deodorizer"],
  ["water_outlet_filter", "water_outlet_filter_dirty_left", "water_outlet_filter_dirty_time_left", "reset_water_outlet_filter"],
  // Seit MOVA Local 0.3.13, sobald der Roboter das Teil einmal über 0 gezählt hat.
  ["onboard_dirty_water_tank", "onboard_dirty_water_tank_left", "onboard_dirty_water_tank_time_left", "reset_onboard_dirty_water_tank"],
  ["fluffing_roller", "fluffing_roller_dirty_left", "fluffing_roller_dirty_time_left", "reset_fluffing_roller"],
  ["roller_mop_filter", "roller_mop_filter_dirty_left", "roller_mop_filter_dirty_time_left", "reset_roller_mop_filter"],
  ["track_cleaning", "track_cleaning_left", "track_cleaning_time_left", "reset_track_cleaning"],
  ["washboard_cleaning", "washboard_cleaning_left", "washboard_cleaning_time_left", "reset_washboard_cleaning"],
  ["filter_cleaning", "filter_cleaning_left", "filter_cleaning_time_left", "reset_filter_cleaning"],
  // Stunden erst mit MOVA Hub ab 0.4.7.
  ["antiscalant", "antiscalant", "scale_inhibitor_time_left", "reset_antiscalant"],
];

/** Ab hier gilt ein Teil als fällig (wie im Add-on) bzw. als bald fällig. */
export const DUE = 5;
export const SOON = 20;

export type Level = "ok" | "soon" | "due";

export function levelOf(percent: number | undefined): Level {
  if (percent === undefined) return "ok";
  if (percent <= DUE) return "due";
  if (percent <= SOON) return "soon";
  return "ok";
}

export interface Part {
  part: string;
  percent?: number;
  hours?: number;
  level: Level;
  /** Knopf zum Zurücksetzen; fehlt, wenn er in HA deaktiviert ist. */
  reset?: string;
}

export function parts(hass: Hass, robot: Robot): Part[] {
  const out: Part[] = [];
  for (const [part, left, hours, reset] of PARTS) {
    const leftId = lookup(hass, robot, "sensor", left);
    if (!leftId) continue;
    const percent = numberOf(hass, leftId);
    out.push({
      part,
      percent,
      hours: hours ? numberOf(hass, lookup(hass, robot, "sensor", hours)) : undefined,
      level: levelOf(percent),
      reset: lookup(hass, robot, "button", reset),
    });
  }
  return out;
}

/** Schlimmste Stufe aller Teile, für das Symbol in der Kopfzeile. */
export function worst(items: Part[]): Level {
  if (items.some((p) => p.level === "due")) return "due";
  if (items.some((p) => p.level === "soon")) return "soon";
  return "ok";
}

/** Zustände der Station, die Aufmerksamkeit brauchen. */
const STATION_PROBLEMS = new Set([
  "not_installed",
  "low_water",
  "not_installed_or_full",
  "check",
  "low_detergent",
  "no_water_left",
  "no_water_left_after_clean",
  "no_water_for_clean",
  "tank_not_installed",
]);

export const STATION_STATUS = [
  "clean_water_tank_status",
  "dirty_water_tank_status",
  "dust_bag_status",
  "detergent_status",
  "mop_pad",
  "self_wash_base_status",
  "auto_empty_status",
] as const;

export function stationProblem(value: string | undefined): boolean {
  return value !== undefined && STATION_PROBLEMS.has(value);
}

export function stationNeedsCare(hass: Hass, robot: Robot): boolean {
  return STATION_STATUS.some((key) =>
    stationProblem(stateOf(hass, robot.ids[key as keyof Robot["ids"]])),
  );
}
