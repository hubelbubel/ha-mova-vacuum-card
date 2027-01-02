/** Wassermenge beim Wischen: Feinstufe 1 bis 32 (`wetness_level`), dazu die drei Bereiche der MOVA-App. */
export type WetnessZone = "slightly_dry" | "moist" | "wet";

/** Wert, den ein Tipp auf den Bereich setzt (wie `HUMIDITY_WRITE` in MOVA Hub). */
export const WETNESS_PRESETS: readonly [WetnessZone, number][] = [
  ["slightly_dry", 5],
  ["moist", 16],
  ["wet", 27],
];

/** Bereich einer Feinstufe, Grenzen wie in MOVA Hub: bis 5 leicht feucht, ab 27 nass. */
export function wetnessZone(level: number): WetnessZone {
  return level < 6 ? "slightly_dry" : level > 26 ? "wet" : "moist";
}
