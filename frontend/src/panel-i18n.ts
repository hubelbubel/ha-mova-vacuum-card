/** Texte der Seitenleiste (deutsch, englisch). Teile- und Stationsnamen kommen aus `i18n.ts`. */
import type { Care } from "./consumables";
import type { Hass } from "./hass";
import { lang } from "./i18n";

const UI = {
  de: {
    menu: "Menü",
    tab_control: "Steuerung",
    tab_care: "Pflege",
    tab_settings: "Einstellungen",
    tab_stats: "Statistik",
    no_robot: "Kein Roboter gefunden. Die Seitenleiste zeigt die Roboter des Add-ons MOVA Local.",
    not_configured: "Die Integration MOVA kennt diesen Roboter nicht: keine Favoriten, kein Archiv, keine Schätzung. Ist sie eingerichtet?",
    station: "Station",
    parts: "Teile",
    summary_due: "{count} fällig",
    summary_soon: "{count} bald fällig",
    summary_ok: "Alles in Ordnung",
    care_replace: "Wechseln",
    care_clean: "Reinigen",
    care_refill: "Nachfüllen",
    done_replace: "Gewechselt",
    done_clean: "Gereinigt",
    done_refill: "Nachgefüllt",
    last_replace: "Zuletzt gewechselt am {date}",
    last_clean: "Zuletzt gereinigt am {date}",
    last_refill: "Zuletzt nachgefüllt am {date}",
    confirm: "Zähler zurücksetzen?",
    hours_left: "noch {hours} h",
    due_at: "Fällig etwa am {date}",
    due: "Fällig",
    soon: "Bald fällig",
    estimate: "Schätzung aus {count} Reinigungen der letzten {days} Tage, im Mittel {minutes} min am Tag.",
    estimate_missing: "Für eine Schätzung des Termins braucht es Reinigungen aus mindestens drei Tagen.",
    reset_missing: "Einige Knöpfe zum Zurücksetzen sind in Home Assistant deaktiviert. Am Gerät unter „Entitäten“ aktivieren.",
    tips_note: "Hinweise sind allgemein gehalten; genaue Schritte stehen in der Anleitung des Roboters.",
    unavailable: "Gerade nicht verfügbar",
    period: "Zeitraum",
    from: "von",
    to: "bis",
    dnd_note: "Hier steht der erste Zeitraum von „Nicht stören“. Weitere Zeiträume aus der MOVA-App bleiben, wie sie sind.",
    settings_note: "Änderungen gehen sofort an den Roboter.",
    no_settings: "Keine Einstellungen gefunden. Läuft das Add-on mit discovery_set: all?",
    failed: "Befehl fehlgeschlagen: {error}",
    stat_count: "Reinigungen",
    stat_area: "Fläche gesamt",
    stat_time: "Zeit gesamt",
    stat_since: "Erste Reinigung",
    archive: "Archiv",
    archive_count: "{count} Reinigungen gesammelt, die älteste vom {date}.",
    archive_empty: "Das Archiv ist noch leer. Es sammelt ab jetzt jede Reinigung, auch über die 20 des Add-ons hinaus.",
    archive_next: "Auswertungen nach Wochen, Räumen und Uhrzeit folgen in einer der nächsten Versionen.",
    station_actions: "Station bedienen",
  },
  en: {
    menu: "Menu",
    tab_control: "Control",
    tab_care: "Care",
    tab_settings: "Settings",
    tab_stats: "Statistics",
    no_robot: "No robot found. The sidebar shows the robots of the MOVA Local add-on.",
    not_configured: "The MOVA integration does not know this robot: no favourites, no archive, no estimate. Is it set up?",
    station: "Station",
    parts: "Parts",
    summary_due: "{count} due",
    summary_soon: "{count} due soon",
    summary_ok: "All fine",
    care_replace: "Replace",
    care_clean: "Clean",
    care_refill: "Refill",
    done_replace: "Replaced",
    done_clean: "Cleaned",
    done_refill: "Refilled",
    last_replace: "Last replaced on {date}",
    last_clean: "Last cleaned on {date}",
    last_refill: "Last refilled on {date}",
    confirm: "Reset counter?",
    hours_left: "{hours} h left",
    due_at: "Due around {date}",
    due: "Due",
    soon: "Due soon",
    estimate: "Estimate from {count} cleanings in the last {days} days, on average {minutes} min a day.",
    estimate_missing: "An estimated date needs cleanings from at least three days.",
    reset_missing: "Some reset buttons are disabled in Home Assistant. Enable them on the device under “Entities”.",
    tips_note: "Tips are general; see the robot's manual for exact steps.",
    unavailable: "Currently unavailable",
    period: "Period",
    from: "from",
    to: "to",
    dnd_note: "This is the first do-not-disturb period. Further periods from the MOVA app stay as they are.",
    settings_note: "Changes go to the robot right away.",
    no_settings: "No settings found. Does the add-on run with discovery_set: all?",
    failed: "Command failed: {error}",
    stat_count: "Cleanings",
    stat_area: "Total area",
    stat_time: "Total time",
    stat_since: "First cleaning",
    archive: "Archive",
    archive_count: "{count} cleanings collected, the oldest from {date}.",
    archive_empty: "The archive is still empty. From now on it collects every cleaning, beyond the add-on's 20.",
    archive_next: "Charts by week, room and time of day follow in one of the next versions.",
    station_actions: "Operate the station",
  },
} as const;

export type PanelKey = keyof (typeof UI)["de"];

export function pt(hass: Hass | undefined, key: PanelKey, vars: Record<string, string | number> = {}): string {
  let text: string = UI[lang(hass)][key] ?? UI.de[key];
  for (const [k, v] of Object.entries(vars)) text = text.replace(`{${k}}`, String(v));
  return text;
}

export function careLabel(hass: Hass | undefined, care: Care): string {
  return pt(hass, `care_${care}`);
}

export function doneLabel(hass: Hass | undefined, care: Care): string {
  return pt(hass, `done_${care}`);
}

export function lastLabel(hass: Hass | undefined, care: Care, date: string): string {
  return pt(hass, `last_${care}`, { date });
}

/** Ein Satz, was zu tun ist; allgemein gehalten, nicht für ein bestimmtes Modell. */
const TIPS: Record<"de" | "en", Record<string, string>> = {
  de: {
    main_brush: "Bürste unten herausnehmen, Haare an den Enden entfernen; sind die Borsten abgenutzt, eine neue einsetzen.",
    side_brush: "Seitenbürste abziehen oder abschrauben und eine neue aufsetzen.",
    filter: "Sitzt im Staubbehälter unter dem Deckel. Ausklopfen; nur waschen, wenn er als waschbar gekennzeichnet ist.",
    filter_cleaning: "Filter aus dem Staubbehälter nehmen und ausklopfen, vor dem Einsetzen ganz trocknen lassen.",
    sensor: "Kanten- und Absturzsensoren unten am Roboter mit einem weichen, trockenen Tuch abwischen.",
    wheel: "Haare und Schmutz von den Antriebsrädern und dem Vorderrad entfernen.",
    mop_pad: "Mopp-Pads abziehen und neue aufsetzen.",
    fluffing_roller: "Walze herausnehmen, Haare entfernen und abspülen.",
    roller_mop_filter: "Filter der Wischrolle herausnehmen und abspülen.",
    onboard_dirty_water_tank: "Schmutzwassertank im Roboter entleeren und ausspülen.",
    silver_ion: "Silberionen-Modul im Frischwassertank tauschen.",
    tank_filter: "Filter unten im Frischwassertank tauschen.",
    squeegee: "Abzieher in der Waschwanne der Station tauschen.",
    detergent: "Reinigungsmittel in der Station nachfüllen; nur vom Hersteller freigegebenes Mittel.",
    dirty_water_channel: "Schmutzwasserkanal an der Waschwanne herausnehmen und ausspülen.",
    deodorizer: "Geruchsfilter am Schmutzwassertank tauschen.",
    water_outlet_filter: "Filter am Ablauf der Waschwanne herausnehmen und ausspülen.",
    track_cleaning: "Fahrschienen der Station abwischen.",
    washboard_cleaning: "Waschbrett aus der Wanne nehmen und abspülen.",
    antiscalant: "Entkalker in der Station nachfüllen.",
  },
  en: {
    main_brush: "Take out the brush and remove hair from the ends; fit a new one when the bristles are worn.",
    side_brush: "Pull or unscrew the side brush and fit a new one.",
    filter: "Sits in the dust bin under the lid. Tap it out; only wash it if it is marked washable.",
    filter_cleaning: "Take the filter out of the dust bin, tap it out and let it dry completely.",
    sensor: "Wipe the edge and cliff sensors under the robot with a soft, dry cloth.",
    wheel: "Remove hair and dirt from the drive wheels and the front wheel.",
    mop_pad: "Pull off the mop pads and fit new ones.",
    fluffing_roller: "Take out the roller, remove hair and rinse it.",
    roller_mop_filter: "Take out the roller mop filter and rinse it.",
    onboard_dirty_water_tank: "Empty and rinse the dirty water tank in the robot.",
    silver_ion: "Replace the silver ion module in the clean water tank.",
    tank_filter: "Replace the filter at the bottom of the clean water tank.",
    squeegee: "Replace the squeegee in the station's washing tray.",
    detergent: "Refill the detergent in the station; only use approved detergent.",
    dirty_water_channel: "Take out and rinse the dirty water channel of the washing tray.",
    deodorizer: "Replace the deodorizer on the dirty water tank.",
    water_outlet_filter: "Take out and rinse the filter at the washing tray's outlet.",
    track_cleaning: "Wipe the station's tracks.",
    washboard_cleaning: "Take the washboard out of the tray and rinse it.",
    antiscalant: "Refill the antiscalant in the station.",
  },
};

export function tipOf(hass: Hass | undefined, part: string): string {
  return TIPS[lang(hass)][part] ?? "";
}
