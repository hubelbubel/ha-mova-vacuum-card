export interface CardConfig {
  type: string;
  /** Sauger-Entität des Add-ons, etwa vacuum.mova_e40_ultra. */
  entity: string;
  /** Anzeigename; ohne Angabe der Name des Saugers. */
  name?: string;
  /** „voll“ (Standard) mit Karte der Wohnung, „kompakt“ mit Status, Start und Favoriten. */
  ansicht?: "voll" | "kompakt";
}

export interface Room {
  room_id: number;
  name: string;
  custom_name?: string;
  type?: number;
  color_index?: number;
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  x: number;
  y: number;
}

export interface Pose {
  x: number;
  y: number;
  a?: number;
}
