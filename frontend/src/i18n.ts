/** Texte der Karte (deutsch, englisch). Zustandsschlüssel kommen vom Add-on. */
import type { Hass } from "./hass";

type Lang = "de" | "en";

const UI = {
  de: {
    entity_missing: "Entität {entity} nicht gefunden.",
    no_entity: "Bitte in der Konfiguration einen Sauger angeben (entity: vacuum.…).",
    entities_found: "{found} von {total} Entitäten gefunden",
    entities_missing: "Fehlt",
    required_missing: "Wichtige Entitäten fehlen. Läuft das Add-on mit discovery_set: all?",
    no_map: "Noch keine Karte. Sie erscheint, sobald der Roboter seine gespeicherte Karte hochgeladen hat.",
    battery: "Akku",
    editor_entity: "Sauger (vom Add-on MOVA Local)",
    editor_name: "Name (optional)",
    group_basis: "Grundfunktionen",
    group_reinigung: "Reinigung",
    group_karte: "Karte",
    group_station: "Station",
    group_wartung: "Wartung",
    group_statistik: "Statistik",
    group_komfort: "Komfort",
  },
  en: {
    entity_missing: "Entity {entity} not found.",
    no_entity: "Please set a vacuum in the configuration (entity: vacuum.…).",
    entities_found: "{found} of {total} entities found",
    entities_missing: "Missing",
    required_missing: "Important entities are missing. Does the add-on run with discovery_set: all?",
    no_map: "No map yet. It appears once the robot has uploaded its saved map.",
    battery: "Battery",
    editor_entity: "Vacuum (from the MOVA Local add-on)",
    editor_name: "Name (optional)",
    group_basis: "Basics",
    group_reinigung: "Cleaning",
    group_karte: "Map",
    group_station: "Station",
    group_wartung: "Maintenance",
    group_statistik: "Statistics",
    group_komfort: "Comfort",
  },
} as const;

export type UiKey = keyof (typeof UI)["de"];

/** Detaillierter Zustand (`sensor.<P>_state`). Fehlende Schlüssel werden lesbar gemacht. */
const STATES: Record<Lang, Record<string, string>> = {
  de: {
    unknown: "Unbekannt",
    idle: "Bereit",
    paused: "Pausiert",
    error: "Fehler",
    sweeping: "Saugt",
    mopping: "Wischt",
    sweeping_and_mopping: "Saugt und wischt",
    returning: "Fährt zur Station",
    returning_to_wash: "Fährt zum Mopp-Waschen",
    returning_install_mop: "Holt die Mopps",
    returning_remove_mop: "Legt die Mopps ab",
    returning_auto_empty: "Fährt zum Absaugen",
    returning_to_drain: "Fährt zum Entleeren",
    charging: "Lädt",
    charging_completed: "Geladen",
    smart_charging: "Lädt (intelligent)",
    intelligent_recharging: "Lädt nach",
    drying: "Trocknet die Mopps",
    washing: "Wäscht die Mopps",
    washing_paused: "Mopp-Waschen pausiert",
    auto_emptying: "Saugt den Staubbehälter ab",
    emptying: "Leert",
    building: "Erstellt die Karte",
    upgrading: "Aktualisiert",
    station_reset: "Station wird zurückgesetzt",
    water_check: "Prüft das Wasser",
    clean_add_water: "Füllt Wasser nach",
    clean_summon: "Saugt (gerufen)",
    remote_control: "Fernsteuerung",
    second_cleaning: "Nachwischen",
    spot_cleaning: "Spot-Reinigung",
    waiting_for_task: "Wartet auf Auftrag",
    station_cleaning: "Reinigt die Station",
    draining: "Entleert",
    auto_water_draining: "Entleert Wasser",
    dust_bag_drying: "Trocknet den Staubbeutel",
    dust_bag_drying_paused: "Staubbeutel-Trocknung pausiert",
    heading_to_extra_cleaning: "Fährt zur Zusatzreinigung",
    extra_cleaning: "Zusatzreinigung",
    shortcut: "Kurzbefehl",
    initial_deep_cleaning: "Erste Tiefenreinigung",
    initial_deep_cleaning_paused: "Tiefenreinigung pausiert",
    sanitizing: "Desinfiziert",
    sanitizing_with_dry: "Desinfiziert und trocknet",
    changing_mop: "Wechselt die Mopps",
    changing_mop_paused: "Mopp-Wechsel pausiert",
    installing_mop: "Setzt die Mopps ein",
    uninstalling_mop: "Legt die Mopps ab",
    entering_dock: "Fährt in die Station",
    leaving_dock: "Verlässt die Station",
  },
  en: {
    idle: "Ready",
    returning: "Returning to dock",
    charging_completed: "Charged",
    auto_emptying: "Emptying dust bin",
    washing: "Washing mops",
    drying: "Drying mops",
  },
};

/** Zustände von `vacuum.*` (für den farbigen Punkt). */
export type Tone = "active" | "ok" | "warn" | "error" | "idle";

export function lang(hass: Hass | undefined): Lang {
  const l = hass?.locale?.language ?? hass?.language ?? "de";
  return l.startsWith("de") ? "de" : "en";
}

export function t(hass: Hass | undefined, key: UiKey, vars: Record<string, string | number> = {}): string {
  let text: string = UI[lang(hass)][key] ?? UI.de[key];
  for (const [k, v] of Object.entries(vars)) text = text.replace(`{${k}}`, String(v));
  return text;
}

export function humanize(key: string): string {
  const s = key.replace(/_/g, " ");
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export function stateLabel(hass: Hass | undefined, key: string): string {
  return STATES[lang(hass)][key] ?? humanize(key);
}

export function toneOf(vacuumState: string | undefined): Tone {
  switch (vacuumState) {
    case "cleaning":
    case "returning":
      return "active";
    case "docked":
      return "ok";
    case "paused":
      return "warn";
    case "error":
      return "error";
    default:
      return "idle";
  }
}
