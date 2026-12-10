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
    scope_all: "Ganze Wohnung",
    scope_rooms: "Räume",
    rooms_hint: "Räume auf der Karte oder hier antippen",
    mode: "Modus",
    cleangenius: "CleanGenius",
    cleangenius_active: "CleanGenius wählt Saugkraft und Wasser selbst.",
    suction: "Saugkraft",
    water: "Wasser",
    repeats: "Durchgänge",
    max: "Max",
    clean_all: "Alles reinigen",
    clean_rooms: "{count} Räume reinigen",
    clean_room: "1 Raum reinigen",
    pause: "Pause",
    resume: "Fortsetzen",
    stop: "Stopp",
    dock: "Zur Station",
    locate: "Finden",
    skip: "Bereich überspringen",
    clear_warning: "Bestätigen",
    progress: "Fortschritt",
    now_in: "Gerade in {room}",
    locked: "Während der Reinigung gesperrt",
    failed: "Befehl fehlgeschlagen: {error}",
    problem: "Problem",
    target_rooms: "Räume",
    target_zones: "Zone",
    target_point: "Punkt",
    zone_hint: "Rechteck auf der Karte aufziehen oder antippen",
    zones_clear: "Zonen löschen",
    point_hint: "Punkt auf der Karte antippen",
    clean_zones: "{count} Zonen reinigen",
    clean_zone: "1 Zone reinigen",
    clean_spot: "Hier reinigen",
    goto: "Hinfahren",
    need_zone: "Erst eine Zone aufziehen",
    need_point: "Erst einen Punkt wählen",
    maintenance: "Wartung",
    station: "Station",
    close: "Schließen",
    reset: "Zurücksetzen",
    reset_confirm: "Wirklich?",
    hours_left: "noch {hours} h",
    due: "Fällig",
    soon: "Bald fällig",
    resets_disabled: "Einige Knöpfe zum Zurücksetzen sind in Home Assistant deaktiviert. Am Gerät unter „Entitäten“ aktivieren.",
    open_device: "Gerät öffnen",
    wash: "Mopps waschen",
    dry: "Mopps trocknen",
    empty: "Absaugen",
    drying_now: "Trocknet, noch {minutes} min",
    auto_empty_mode: "Automatisch absaugen",
    drying_time: "Trockenzeit",
    washing_mode: "Mopp-Wäsche",
    water_temperature: "Wassertemperatur",
    detergent_a: "Reinigungsmittel zugeben",
    clean_water_tank_status: "Frischwasser",
    dirty_water_tank_status: "Schmutzwasser",
    dust_bag_status: "Staubbeutel",
    detergent_status: "Reinigungsmittel",
    mop_pad: "Mopps",
    self_wash_base_status: "Station",
    auto_empty_status: "Absaugstation",
    editor_entity: "Sauger (vom Add-on MOVA Local)",
    editor_name: "Name (optional)",
    credit: "Daten und Steuerung kommen vom Add-on",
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
    scope_all: "Whole home",
    scope_rooms: "Rooms",
    rooms_hint: "Tap rooms on the map or here",
    mode: "Mode",
    cleangenius: "CleanGenius",
    cleangenius_active: "CleanGenius picks suction and water itself.",
    suction: "Suction",
    water: "Water",
    repeats: "Passes",
    max: "Max",
    clean_all: "Clean everything",
    clean_rooms: "Clean {count} rooms",
    clean_room: "Clean 1 room",
    pause: "Pause",
    resume: "Resume",
    stop: "Stop",
    dock: "Dock",
    locate: "Locate",
    skip: "Skip area",
    clear_warning: "Dismiss",
    progress: "Progress",
    now_in: "Now in {room}",
    locked: "Locked while cleaning",
    failed: "Command failed: {error}",
    problem: "Problem",
    target_rooms: "Rooms",
    target_zones: "Zone",
    target_point: "Point",
    zone_hint: "Drag a rectangle on the map or tap it",
    zones_clear: "Clear zones",
    point_hint: "Tap a point on the map",
    clean_zones: "Clean {count} zones",
    clean_zone: "Clean 1 zone",
    clean_spot: "Clean here",
    goto: "Go there",
    need_zone: "Draw a zone first",
    need_point: "Pick a point first",
    maintenance: "Maintenance",
    station: "Station",
    close: "Close",
    reset: "Reset",
    reset_confirm: "Sure?",
    hours_left: "{hours} h left",
    due: "Due",
    soon: "Due soon",
    resets_disabled: "Some reset buttons are disabled in Home Assistant. Enable them on the device under “Entities”.",
    open_device: "Open device",
    wash: "Wash mops",
    dry: "Dry mops",
    empty: "Empty bin",
    drying_now: "Drying, {minutes} min left",
    auto_empty_mode: "Auto empty",
    drying_time: "Drying time",
    washing_mode: "Mop washing",
    water_temperature: "Water temperature",
    detergent_a: "Add detergent",
    clean_water_tank_status: "Clean water",
    dirty_water_tank_status: "Dirty water",
    dust_bag_status: "Dust bag",
    detergent_status: "Detergent",
    mop_pad: "Mops",
    self_wash_base_status: "Station",
    auto_empty_status: "Auto empty",
    editor_entity: "Vacuum (from the MOVA Local add-on)",
    editor_name: "Name (optional)",
    credit: "Data and control come from the add-on",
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
    clean_water_tank_not_installed: "Frischwassertank fehlt",
    clean_water_tank_low_water: "Frischwasser fast leer",
    dirty_water_tank_not_installed_or_full: "Schmutzwassertank voll oder nicht eingesetzt",
    detergent_low_detergent: "Reinigungsmittel fast leer",
    dust_bag_not_installed: "Staubbeutel fehlt",
    dust_bag_check: "Staubbeutel prüfen",
    low_water: "Wenig Wasser",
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

/** Optionen der Auswahl-Entitäten (Schlüssel wie im Add-on). */
const OPTIONS: Record<Lang, Record<string, string>> = {
  de: {
    sweeping: "Saugen",
    mopping: "Wischen",
    sweeping_and_mopping: "Saugen & Wischen",
    mopping_after_sweeping: "Erst saugen, dann wischen",
    quiet: "Leise",
    standard: "Standard",
    strong: "Stark",
    turbo: "Turbo",
    slightly_dry: "Leicht feucht",
    moist: "Feucht",
    wet: "Nass",
    off: "Aus",
    routine_cleaning: "Routine",
    deep_cleaning: "Gründlich",
    intelligent: "Intelligent",
    low_frequency: "Seltener",
    high_frequency: "Häufiger",
    light: "Leicht",
    deep: "Gründlich",
    ultra_washing: "Intensiv",
    normal: "Normal",
    mild: "Lauwarm",
    warm: "Warm",
    hot: "Heiß",
  },
  en: {
    sweeping: "Vacuum",
    mopping: "Mop",
    sweeping_and_mopping: "Vacuum & mop",
    mopping_after_sweeping: "Vacuum, then mop",
    quiet: "Quiet",
    standard: "Standard",
    strong: "Strong",
    turbo: "Turbo",
    slightly_dry: "Slightly damp",
    moist: "Damp",
    wet: "Wet",
    off: "Off",
    routine_cleaning: "Routine",
    deep_cleaning: "Deep",
    intelligent: "Smart",
    low_frequency: "Less often",
    high_frequency: "More often",
    light: "Light",
    deep: "Deep",
    ultra_washing: "Intense",
    normal: "Normal",
    mild: "Mild",
    warm: "Warm",
    hot: "Hot",
  },
};

export function optionLabel(hass: Hass | undefined, key: string): string {
  return OPTIONS[lang(hass)][key] ?? humanize(key);
}

/** Verschleißteile (Schlüssel wie in `maintenance.ts`). */
const PART_NAMES: Record<Lang, Record<string, string>> = {
  de: {
    main_brush: "Hauptbürste",
    side_brush: "Seitenbürste",
    filter: "Filter",
    sensor: "Sensoren",
    wheel: "Räder",
    mop_pad: "Mopp-Pads",
    silver_ion: "Silberionen",
    tank_filter: "Tankfilter",
    squeegee: "Abzieher",
    detergent: "Reinigungsmittel",
    dirty_water_channel: "Schmutzwasserkanal",
    deodorizer: "Geruchsfilter",
    water_outlet_filter: "Wasserauslassfilter",
    antiscalant: "Entkalker",
  },
  en: {
    main_brush: "Main brush",
    side_brush: "Side brush",
    filter: "Filter",
    sensor: "Sensors",
    wheel: "Wheels",
    mop_pad: "Mop pads",
    silver_ion: "Silver ion",
    tank_filter: "Tank filter",
    squeegee: "Squeegee",
    detergent: "Detergent",
    dirty_water_channel: "Dirty water channel",
    deodorizer: "Deodorizer",
    water_outlet_filter: "Water outlet filter",
    antiscalant: "Antiscalant",
  },
};

export function partLabel(hass: Hass | undefined, key: string): string {
  return PART_NAMES[lang(hass)][key] ?? humanize(key);
}

/** Werte der Stationssensoren. */
const STATION_VALUES: Record<Lang, Record<string, string>> = {
  de: {
    installed: "Eingesetzt",
    not_installed: "Nicht eingesetzt",
    low_water: "Wenig Wasser",
    not_installed_or_full: "Voll oder nicht eingesetzt",
    check: "Prüfen",
    disabled: "Aus",
    low_detergent: "Fast leer",
    mop_installed: "Eingesetzt",
    in_station: "In der Station",
    idle: "Bereit",
    washing: "Wäscht",
    drying: "Trocknet",
    returning: "Fährt zurück",
    paused: "Pausiert",
    clean_add_water: "Füllt Wasser nach",
    returning_to_drain: "Fährt zum Entleeren",
    returning_for_dry_mop: "Fährt zum Trocknen",
    active: "Läuft",
    not_performed: "Nicht ausgeführt",
  },
  en: {
    installed: "Installed",
    not_installed: "Not installed",
    not_installed_or_full: "Full or not installed",
    low_detergent: "Almost empty",
    in_station: "In the station",
    idle: "Ready",
    active: "Running",
  },
};

export function stationLabel(hass: Hass | undefined, key: string): string {
  return STATION_VALUES[lang(hass)][key] ?? humanize(key);
}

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
