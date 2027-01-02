/**
 * Geräteeinstellungen des Add-ons MOVA Local (`settings.py`, `station.py`): Gruppe, Symbol, Name und
 * ein Satz Erklärung je Einstellung. Was der Roboter nicht kennt, legt das Add-on gar nicht an; die
 * Seitenleiste zeigt nur, was es gibt, Unbekanntes unter „Weitere“.
 */
import type { Hass } from "./hass";
import { lang, optionLabel } from "./i18n";

export type SettingGroup = "reinigung" | "teppich" | "hindernisse" | "station" | "nicht_stoeren" | "akku" | "roboter" | "weitere";

export const GROUP_ORDER: SettingGroup[] = [
  "reinigung",
  "teppich",
  "hindernisse",
  "station",
  "nicht_stoeren",
  "akku",
  "roboter",
  "weitere",
];

export const GROUP_ICONS: Record<SettingGroup, string> = {
  reinigung: "mdi:broom",
  teppich: "mdi:rug",
  hindernisse: "mdi:eye-outline",
  station: "mdi:home-import-outline",
  nicht_stoeren: "mdi:sleep",
  akku: "mdi:battery-charging-outline",
  roboter: "mdi:robot-vacuum",
  weitere: "mdi:dots-horizontal-circle-outline",
};

const GROUP_NAMES: Record<"de" | "en", Record<SettingGroup, string>> = {
  de: {
    reinigung: "Reinigung",
    teppich: "Teppich",
    hindernisse: "Hindernisse und KI",
    station: "Station",
    nicht_stoeren: "Nicht stören",
    akku: "Akku und Laden",
    roboter: "Roboter",
    weitere: "Weitere",
  },
  en: {
    reinigung: "Cleaning",
    teppich: "Carpet",
    hindernisse: "Obstacles and AI",
    station: "Station",
    nicht_stoeren: "Do not disturb",
    akku: "Battery and charging",
    roboter: "Robot",
    weitere: "More",
  },
};

export function groupLabel(hass: Hass | undefined, group: SettingGroup): string {
  return GROUP_NAMES[lang(hass)][group];
}

/** [Gruppe, deutsch: Name, Erklärung, englisch: Name, Erklärung]. */
type Entry = readonly [SettingGroup, string, string, string, string];

export const CATALOG: Record<string, Entry> = {
  // Reinigung
  cleaning_route: ["reinigung", "Route", "Schnell fährt weitere Bahnen, Standard gründlicher.", "Route", "Quick uses wider lanes, standard is more thorough."],
  mopping_type: ["reinigung", "Wischart", "Wie gründlich gewischt wird, bei Robotern ohne Route.", "Mopping type", "How thoroughly to mop, on robots without a route."],
  wetness_level: ["reinigung", "Wassermenge (fein)", "Feinstufe des Wassers beim Wischen, 1 bis 32.", "Water level (fine)", "Fine water level for mopping, 1 to 32."],
  mop_temperature: ["reinigung", "Mopp-Temperatur", "Mit warmen Mopps wischen.", "Mop temperature", "Mop with warm pads."],
  cleangenius_mode: ["reinigung", "CleanGenius-Art", "Was CleanGenius macht: saugen und wischen oder erst saugen, dann wischen.", "CleanGenius mode", "What CleanGenius does: vacuum and mop, or mop after vacuuming."],
  customized_cleaning: ["reinigung", "Raumweise Einstellungen", "Jeder Raum reinigt mit seinen eigenen Einstellungen aus der App.", "Per-room settings", "Each room cleans with its own settings from the app."],
  resume_cleaning: ["reinigung", "Nach dem Laden fortsetzen", "Bei leerem Akku laden und danach weiterreinigen.", "Resume after charging", "Charge when the battery is low, then continue."],
  tight_mopping: ["reinigung", "Enges Wischen", "Wischt mit engeren Bahnen.", "Tight mopping", "Mops in tighter lanes."],
  side_reach: ["reinigung", "Seitenbürste ausfahren", "Die Seitenbürste fährt an Kanten und in Ecken aus.", "Side brush reach", "The side brush extends at edges and corners."],
  mop_extend: ["reinigung", "Mopp ausfahren", "Der Mopp fährt an Kanten aus.", "Mop extend", "The mop extends at edges."],
  mop_extend_frequency: ["reinigung", "Mopp ausfahren: wie oft", "Wie oft der Mopp an Kanten ausfährt.", "Mop extend frequency", "How often the mop extends at edges."],
  gap_cleaning_extension: ["reinigung", "Spalten wischen", "Wischt in schmale Spalten, etwa an Möbelfüßen.", "Gap mopping", "Mops into narrow gaps, e.g. around furniture legs."],
  mopping_under_furnitures: ["reinigung", "Unter Möbeln wischen", "Fährt den Mopp unter niedrige Möbel aus.", "Mop under furniture", "Extends the mop under low furniture."],
  floor_direction_cleaning: ["reinigung", "Entlang der Dielen", "Reinigt in Richtung der Bodendielen.", "Along floorboards", "Cleans along the direction of the floorboards."],
  intelligent_stain_cleaning: ["reinigung", "Flecken gezielt reinigen", "Erkannte Flecken werden gründlicher gewischt.", "Stain cleaning", "Detected stains are mopped more thoroughly."],
  stain_avoidance: ["reinigung", "Flecken umfahren", "Fährt um nasse oder klebrige Flecken herum.", "Stain avoidance", "Drives around wet or sticky stains."],
  pressurized_cleaning: ["reinigung", "Mit Druck wischen", "Drückt den Mopp stärker auf den Boden.", "Pressurized mopping", "Presses the mop harder onto the floor."],
  large_particles_boost: ["reinigung", "Grobe Partikel", "Mehr Saugkraft bei groben Partikeln.", "Large particles boost", "More suction for large particles."],
  hair_compression: ["reinigung", "Haare verdichten", "Verdichtet Haare im Staubbehälter.", "Hair compression", "Compresses hair in the dust bin."],
  side_brush_carpet_rotate: ["reinigung", "Seitenbürste auf Teppich", "Seitenbürste dreht auch auf Teppich.", "Side brush on carpet", "Side brush also spins on carpet."],
  auto_lds_coverage: ["reinigung", "Lasersensor absenken", "Senkt den Lasersensor, um unter niedrige Möbel zu fahren.", "Lower laser sensor", "Lowers the laser sensor to get under low furniture."],
  low_lying_area_frequency: ["reinigung", "Niedrige Bereiche", "Wie oft unter niedrigen Möbeln gereinigt wird.", "Low-lying areas", "How often areas under low furniture are cleaned."],
  lds_state: ["reinigung", "Lasersensor angehoben", "Lasersensor oben (aus) oder abgesenkt.", "Laser sensor raised", "Laser sensor up or lowered."],
  uv_sterilization: ["reinigung", "UV-Licht", "Entkeimt mit UV-Licht während der Reinigung.", "UV sterilization", "Sterilizes with UV light while cleaning."],
  water_electrolysis: ["reinigung", "Elektrolysewasser", "Wischt mit elektrolysiertem Wasser.", "Electrolysed water", "Mops with electrolysed water."],
  pet_focused_cleaning: ["reinigung", "Haustierbereiche", "Reinigt Futter- und Schlafplätze von Haustieren gründlicher.", "Pet areas", "Cleans pet feeding and sleeping spots more thoroughly."],
  // Teppich
  carpet_cleaning: ["teppich", "Teppich mit Mopp", "Was der Roboter beim Wischen mit Teppich macht.", "Carpet while mopping", "What the robot does with carpet while mopping."],
  carpet_boost: ["teppich", "Teppich-Turbo", "Mehr Saugkraft auf Teppich.", "Carpet boost", "More suction on carpet."],
  intensive_carpet_cleaning: ["teppich", "Teppich gründlich", "Teppich in engeren Bahnen saugen.", "Deep carpet cleaning", "Vacuum carpet in tighter lanes."],
  clean_carpets_first: ["teppich", "Teppiche zuerst", "Erst Teppiche saugen, dann wischen.", "Carpets first", "Vacuum carpets first, then mop."],
  lift_chassis_on_carpet: ["teppich", "Auf Teppich anheben", "Hebt das Gehäuse auf Teppich an.", "Lift on carpet", "Lifts the chassis on carpet."],
  close_roller_cover_on_carpet: ["teppich", "Rollenabdeckung schließen", "Schließt die Abdeckung der Wischrolle auf Teppich.", "Close roller cover", "Closes the mop roller cover on carpet."],
  // Hindernisse und KI
  obstacle_avoidance: ["hindernisse", "Hindernisse umfahren", "Weicht erkannten Hindernissen aus.", "Obstacle avoidance", "Avoids detected obstacles."],
  ai_obstacle_detection: ["hindernisse", "KI-Hinderniserkennung", "Erkennt Kabel, Socken und Ähnliches mit der Kamera.", "AI obstacle detection", "Detects cables, socks and the like with the camera."],
  ai_furniture_detection: ["hindernisse", "Möbel erkennen", "Erkennt Möbel und trägt sie in die Karte ein.", "Furniture detection", "Detects furniture and adds it to the map."],
  ai_fluid_detection: ["hindernisse", "Flüssigkeiten erkennen", "Erkennt verschüttete Flüssigkeiten.", "Fluid detection", "Detects spilled liquids."],
  ai_pet_detection: ["hindernisse", "Haustiere erkennen", "Erkennt Haustiere und ihren Kot.", "Pet detection", "Detects pets and pet waste."],
  pet_focused_detection: ["hindernisse", "Haustier-Fokus", "Achtet besonders auf Haustiere.", "Pet focus", "Pays special attention to pets."],
  fuzzy_obstacle_detection: ["hindernisse", "Unklare Hindernisse", "Umfährt auch Hindernisse, die nicht sicher erkannt sind.", "Uncertain obstacles", "Also avoids obstacles it is not sure about."],
  ai_obstacle_picture: ["hindernisse", "Fotos von Hindernissen", "Speichert Fotos erkannter Hindernisse.", "Obstacle photos", "Saves photos of detected obstacles."],
  ai_obstacle_image_upload: ["hindernisse", "Hindernisfotos hochladen", "Lädt Hindernisfotos hoch.", "Upload obstacle photos", "Uploads obstacle photos."],
  pet_picture: ["hindernisse", "Fotos von Haustieren", "Speichert Fotos von Haustieren.", "Pet photos", "Saves photos of pets."],
  dynamic_obstacle_cleaning: ["hindernisse", "Nah an Hindernisse", "Reinigt nach dem Ausweichen nah am Hindernis.", "Close to obstacles", "Cleans close to an obstacle after avoiding it."],
  collision_avoidance: ["hindernisse", "Sanft anfahren", "Weniger Stöße an Möbeln.", "Gentle collisions", "Fewer bumps into furniture."],
  intelligent_recognition: ["hindernisse", "Intelligente Erkennung", "Erkennt Bodenarten und Bereiche.", "Smart recognition", "Recognises floor types and areas."],
  obstacle_crossing_mode: ["hindernisse", "Schwellen überwinden", "Wie der Roboter über Schwellen klettert.", "Threshold crossing", "How the robot climbs thresholds."],
  active_suspension_crossing: ["hindernisse", "Federung beim Überfahren", "Hebt sich beim Überfahren von Schwellen an.", "Suspension crossing", "Raises itself when crossing thresholds."],
  human_follow: ["hindernisse", "Person folgen", "Folgt einer Person (Kamera).", "Follow person", "Follows a person (camera)."],
  // Station
  auto_empty_mode: ["station", "Automatisch absaugen", "Wann die Station den Staubbehälter absaugt.", "Auto empty", "When the station empties the dust bin."],
  auto_empty_area: ["station", "Absaugen nach Fläche", "Bei „Häufiger“: alle so viele m² absaugen.", "Empty after area", "With “more often”: empty every this many m²."],
  washing_mode: ["station", "Mopp-Wäsche", "Wie gründlich die Station die Mopps wäscht.", "Mop washing", "How thoroughly the station washes the mops."],
  water_temperature: ["station", "Wassertemperatur", "Temperatur des Waschwassers.", "Water temperature", "Temperature of the washing water."],
  drying_time: ["station", "Trockenzeit", "Wie lange die Mopps nach der Reinigung trocknen.", "Drying time", "How long the mops dry after cleaning."],
  auto_drying: ["station", "Automatisch trocknen", "Mopps nach der Reinigung trocknen.", "Auto drying", "Dry the mops after cleaning."],
  smart_drying: ["station", "Intelligent trocknen", "Trockenzeit nach Feuchte wählen.", "Smart drying", "Choose drying time by humidity."],
  silent_drying: ["station", "Leise trocknen", "Trocknet leiser, dafür länger.", "Silent drying", "Dries more quietly but longer."],
  hot_washing: ["station", "Heiß waschen", "Mopps mit heißem Wasser waschen.", "Hot washing", "Wash mops with hot water."],
  self_clean_enabled: ["station", "Mopps zwischendurch waschen", "Die Station wäscht die Mopps während der Reinigung.", "Wash mops during cleaning", "The station washes the mops during cleaning."],
  self_clean_frequency: ["station", "Waschen: wann", "Nach Fläche, Zeit, Raum oder intelligent.", "Washing: when", "By area, time, room or smart."],
  self_clean_area: ["station", "Waschen nach Fläche", "Mopps alle so viele m² waschen.", "Wash after area", "Wash mops every this many m²."],
  self_clean_time: ["station", "Waschen nach Zeit", "Mopps alle so viele Minuten waschen.", "Wash after time", "Wash mops every this many minutes."],
  smart_mop_washing: ["station", "Intelligent waschen", "Wäscht nach Verschmutzung.", "Smart mop washing", "Washes by how dirty the mops are."],
  auto_mount_mop: ["station", "Mopps automatisch anbringen", "Mopps in der Station ab- und anlegen.", "Auto mop mounting", "Detach and attach mops in the station."],
  auto_change_mop: ["station", "Mopps wechseln", "Wechselt die Mopps automatisch.", "Auto mop change", "Changes the mops automatically."],
  auto_water_refilling: ["station", "Wasser nachfüllen", "Füllt Wasser automatisch nach (Festwasseranschluss).", "Auto water refill", "Refills water automatically (plumbed)."],
  auto_add_detergent: ["station", "Reinigungsmittel zugeben", "Gibt Reinigungsmittel automatisch zu.", "Auto add detergent", "Adds detergent automatically."],
  mopping_with_detergent: ["station", "Mit Reinigungsmittel wischen", "Reinigungsmittel ins Wischwasser.", "Mop with detergent", "Detergent in the mopping water."],
  detergent_a: ["station", "Reinigungsmittel (Fach A)", "Reinigungsmittel aus Fach A zugeben.", "Detergent (tank A)", "Add detergent from tank A."],
  detergent_b: ["station", "Reinigungsmittel (Fach B)", "Menge aus Fach B.", "Detergent (tank B)", "Amount from tank B."],
  detergent_c: ["station", "Reinigungsmittel (Fach C)", "Menge aus Fach C.", "Detergent (tank C)", "Amount from tank C."],
  dust_bag_drying: ["station", "Staubbeutel trocknen", "Trocknet den Staubbeutel gegen Gerüche.", "Dust bag drying", "Dries the dust bag against odours."],
  // Nicht stören
  dnd: ["nicht_stoeren", "Nicht stören", "In dieser Zeit startet der Roboter nicht von selbst.", "Do not disturb", "The robot does not start on its own in this time."],
  dnd_start: ["nicht_stoeren", "Beginn", "", "Start", ""],
  dnd_end: ["nicht_stoeren", "Ende", "", "End", ""],
  dnd_reduce_volume: ["nicht_stoeren", "Leiser", "Ansagen leiser.", "Lower volume", "Quieter voice prompts."],
  dnd_disable_resume_cleaning: ["nicht_stoeren", "Nicht fortsetzen", "Nach dem Laden nicht weiterreinigen.", "Do not resume", "Do not continue after charging."],
  dnd_disable_auto_empty: ["nicht_stoeren", "Nicht absaugen", "Die Station saugt nicht ab.", "No auto empty", "The station does not empty."],
  // Akku und Laden
  battery_charge_level: ["akku", "Laden bis", "Schont den Akku, wenn nicht ganz voll geladen wird.", "Charge up to", "Saves the battery when not charged fully."],
  auto_charging: ["akku", "Intelligent laden", "Lädt nur so weit, wie für die nächste Reinigung nötig.", "Smart charging", "Charges only as far as needed for the next clean."],
  off_peak_charging: ["akku", "Laden außerhalb der Spitzenzeit", "Lädt bevorzugt im gewählten Zeitraum.", "Off-peak charging", "Prefers charging in the chosen period."],
  off_peak_charging_start: ["akku", "Beginn", "", "Start", ""],
  off_peak_charging_end: ["akku", "Ende", "", "End", ""],
  // Roboter
  volume: ["roboter", "Lautstärke", "Lautstärke der Ansagen.", "Volume", "Volume of voice prompts."],
  voice_assistant: ["roboter", "Sprachassistent", "Reagiert auf Sprachbefehle.", "Voice assistant", "Responds to voice commands."],
  voice_assistant_language: ["roboter", "Sprache des Assistenten", "", "Assistant language", ""],
  child_lock: ["roboter", "Kindersicherung", "Sperrt die Tasten am Roboter.", "Child lock", "Locks the buttons on the robot."],
  ring_light_always_on: ["roboter", "Ringlicht immer an", "", "Ring light always on", ""],
  fill_light: ["roboter", "Zusatzlicht", "Licht für die Kamera im Dunkeln.", "Fill light", "Light for the camera in the dark."],
  map_saving: ["roboter", "Karte speichern", "Speichert die Karte dauerhaft.", "Save map", "Keeps the map."],
  video_prompt_level: ["roboter", "Hinweis bei Video", "Wie der Roboter anzeigt, dass jemand zuschaut.", "Video prompt", "How the robot shows that someone is watching."],
};

/** Sonderfälle: Optionen, die je Einstellung anders heißen. */
const SETTING_OPTIONS: Record<"de" | "en", Record<string, string>> = {
  de: {
    "cleaning_route.quick": "Schnell",
    "cleaning_route.intensive": "Intensiv",
    "cleaning_route.deep": "Tiefenreinigung",
    "mopping_type.daily": "Täglich",
    "mopping_type.accurate": "Genau",
    "mopping_type.deep": "Tief",
    "carpet_cleaning.avoidance": "Umfahren",
    "carpet_cleaning.adaptation": "Anpassen",
    "carpet_cleaning.remove_mop": "Mopps ablegen",
    "carpet_cleaning.cross": "Überfahren",
    "carpet_cleaning.ignore": "Ignorieren",
    "cleangenius_mode.vacuum_and_mop": "Saugen & Wischen",
    "cleangenius_mode.mop_after_vacuum": "Erst saugen, dann wischen",
    "auto_lds_coverage.security": "Vorsichtig",
    "auto_lds_coverage.extreme": "Maximal",
    "low_lying_area_frequency.weekly": "Wöchentlich",
    "low_lying_area_frequency.daily": "Täglich",
    "obstacle_crossing_mode.hurdle": "Klettern",
    "obstacle_crossing_mode.synchronized_dual_leg": "Mit beiden Beinen",
    "detergent_b.high": "Viel",
    "detergent_c.high": "Viel",
    "mop_extend_frequency.high": "Häufig",
    "video_prompt_level.weak": "Beim Start und Ende",
    "video_prompt_level.strong": "Alle 15 Sekunden",
    "video_prompt_level.quiet": "Nur Licht",
    "self_clean_frequency.by_area": "Nach Fläche",
    "self_clean_frequency.by_time": "Nach Zeit",
    "self_clean_frequency.by_room": "Nach Raum",
    "voice_assistant_language.default": "Standard",
    "voice_assistant_language.german": "Deutsch",
    "voice_assistant_language.english": "Englisch",
    "voice_assistant_language.french": "Französisch",
    "voice_assistant_language.italian": "Italienisch",
    "voice_assistant_language.russian": "Russisch",
    "voice_assistant_language.korean": "Koreanisch",
    "voice_assistant_language.chinese": "Chinesisch",
  },
  en: {
    "cleaning_route.quick": "Quick",
    "cleaning_route.intensive": "Intensive",
    "cleaning_route.deep": "Deep cleaning",
    "mopping_type.daily": "Daily",
    "mopping_type.accurate": "Accurate",
    "mopping_type.deep": "Deep",
    "carpet_cleaning.avoidance": "Avoid",
    "carpet_cleaning.adaptation": "Adapt",
    "carpet_cleaning.remove_mop": "Remove mops",
    "carpet_cleaning.cross": "Cross",
    "carpet_cleaning.ignore": "Ignore",
    "cleangenius_mode.vacuum_and_mop": "Vacuum & mop",
    "cleangenius_mode.mop_after_vacuum": "Vacuum, then mop",
    "auto_lds_coverage.security": "Careful",
    "auto_lds_coverage.extreme": "Maximum",
    "low_lying_area_frequency.weekly": "Weekly",
    "low_lying_area_frequency.daily": "Daily",
    "obstacle_crossing_mode.hurdle": "Climb",
    "obstacle_crossing_mode.synchronized_dual_leg": "Both legs",
    "detergent_b.high": "High",
    "detergent_c.high": "High",
    "mop_extend_frequency.high": "Often",
    "video_prompt_level.weak": "At start and end",
    "video_prompt_level.strong": "Every 15 seconds",
    "video_prompt_level.quiet": "Light only",
    "self_clean_frequency.by_area": "By area",
    "self_clean_frequency.by_time": "By time",
    "self_clean_frequency.by_room": "By room",
  },
};

export function settingOption(hass: Hass | undefined, suffix: string, option: string): string {
  const l = lang(hass);
  return SETTING_OPTIONS[l][`${suffix}.${option}`] ?? SETTING_OPTIONS.de[`${suffix}.${option}`] ?? optionLabel(hass, option);
}

/** Name und Erklärung; für Unbekanntes der Name aus Home Assistant. */
export function settingText(hass: Hass | undefined, suffix: string, fallback: string): { name: string; help: string } {
  const e = CATALOG[suffix];
  if (!e) return { name: fallback, help: "" };
  return lang(hass) === "de" ? { name: e[1], help: e[2] } : { name: e[3], help: e[4] };
}

/** Steuern schon die Karte: nicht noch einmal in den Einstellungen. */
export const IN_CARD = new Set([
  "cleaning_mode",
  "suction_level",
  "mop_pad_humidity",
  "wetness_level",
  "cleangenius",
  "cleangenius_mode",
  "cleaning_route",
  "mopping_type",
  "max_suction_power",
]);

export const SETTING_DOMAINS = new Set(["switch", "select", "number", "text", "time"]);

export interface SettingEntity {
  entityId: string;
  domain: string;
  suffix: string;
  group: SettingGroup;
}

/**
 * Einstellungen des Roboters: Entitäten seines Geräts (ohne Gerät: mit dem Präfix des Saugers) in den
 * Bereichen switch/select/number/text/time, die als Einstellung (`config`) angelegt sind oder im
 * Katalog stehen. Reihenfolge: Gruppen wie GROUP_ORDER, darin wie im Katalog, Unbekanntes nach Name.
 */
export function settingEntities(hass: Hass, vacuum: string): SettingEntity[] {
  const prefix = vacuum.split(".")[1] + "_";
  const device = hass.entities?.[vacuum]?.device_id;
  const ids = new Set<string>();
  if (device && hass.entities) {
    for (const e of Object.values(hass.entities)) if (e.device_id === device) ids.add(e.entity_id);
  }
  // Ohne Gerät (Registry nicht geladen) über den Präfix des Saugers.
  if (!ids.size) for (const id of Object.keys(hass.states)) if (id.split(".")[1]?.startsWith(prefix)) ids.add(id);
  const order = Object.keys(CATALOG);
  const out: SettingEntity[] = [];
  for (const entityId of ids) {
    const [domain, object] = entityId.split(".");
    if (!SETTING_DOMAINS.has(domain)) continue;
    const suffix = object.startsWith(prefix) ? object.slice(prefix.length) : (order.find((s) => object.endsWith(`_${s}`)) ?? object);
    if (IN_CARD.has(suffix)) continue;
    const known = CATALOG[suffix];
    const config = hass.entities?.[entityId]?.entity_category === "config";
    if (!known && !config) continue;
    out.push({ entityId, domain, suffix, group: known ? known[0] : "weitere" });
  }
  const rank = (s: SettingEntity) => {
    const i = order.indexOf(s.suffix);
    return i < 0 ? order.length : i;
  };
  return out.sort(
    (a, b) =>
      GROUP_ORDER.indexOf(a.group) - GROUP_ORDER.indexOf(b.group) || rank(a) - rank(b) || a.entityId.localeCompare(b.entityId),
  );
}
