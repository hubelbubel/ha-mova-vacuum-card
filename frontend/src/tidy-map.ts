/**
 * „Aufgeräumte Karte“: MOVA Hub ab 0.4.6 liefert mit der Option `map_clean` eine zweite Kartenkamera ohne
 * die falschen Flächen hinter Spiegeln und Fenstern. Bild, Räume und Position haben dieselbe Form wie bei
 * der ersten. Die Wahl gilt für dieses Gerät (Browser) und alle Roboter.
 */
import type { Robot } from "./entities";
import { UNAVAILABLE, type Hass } from "./hass";

const STORAGE = "mova-cockpit-karte-aufgeraeumt";

export function tidyWanted(): boolean {
  try {
    return localStorage.getItem(STORAGE) === "1";
  } catch {
    return false;
  }
}

export function setTidyWanted(on: boolean): void {
  try {
    if (on) localStorage.setItem(STORAGE, "1");
    else localStorage.removeItem(STORAGE);
  } catch {
    // Ohne Speicher (privater Modus) gilt die Wahl nur bis zum Neuladen.
  }
}

/** Gibt es die aufgeräumte Karte, und hat sie gerade ein Bild? */
export function hasTidyMap(hass: Hass, robot: Pick<Robot, "ids">): boolean {
  const camera = robot.ids.map_clean ? hass.states[robot.ids.map_clean] : undefined;
  return Boolean(camera?.attributes.entity_picture) && !UNAVAILABLE.has(camera!.state);
}

/** Kamera für die Anzeige: die aufgeräumte nur auf Wunsch und nur, solange sie ein Bild hat. */
export function mapCamera(hass: Hass, robot: Pick<Robot, "ids">, tidy: boolean): string | undefined {
  return tidy && hasTidyMap(hass, robot) ? robot.ids.map_clean : robot.ids.map;
}
