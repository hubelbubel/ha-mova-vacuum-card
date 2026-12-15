/**
 * Raumeinstellungen und Reihenfolge (Seitenleiste, Reiter Einstellungen): Daten von `mova_cockpit/raeume`
 * (Integration, über die API des Add-ons MOVA Local) und die Logik ohne Darstellung.
 */
import type { Hass } from "./hass";
import { pt, type PanelKey } from "./panel-i18n";

export interface Room {
  id: number;
  name: string;
  /** Platz in der Reihenfolge, ab 1. */
  reihenfolge: number | null;
  /** 0 saugen, 1 wischen, 2 saugen und wischen. */
  art: number | null;
  /** 0 leise, 1 standard, 2 stark, 3 turbo. */
  saugkraft: number | null;
  /** Stufe 1 bis 3; null bei einem anderen Rohwert. */
  wasser: number | null;
  wasser_roh: number | null;
  durchgaenge: number | null;
}

export type RoomsReason = "anderer_roboter" | "keine_verbindung" | "keine_karte" | "unklar" | "unbekannt";

export interface RoomsReply {
  verfuegbar: boolean;
  grund?: RoomsReason;
  /** Bei `anderer_roboter`: der Roboter, für den das Add-on die Räume liefert. */
  roboter?: string;
  karte?: boolean;
  raumweise?: boolean | null;
  reihenfolge?: number[];
  /** Änderungen, die der Roboter noch nicht mit einer neuen Karte bestätigt hat. */
  ausstehend?: string[];
  raeume?: Room[];
}

export type RoomField = "art" | "saugkraft" | "wasser" | "durchgaenge";

/** Felder im Editor mit ihren Werten, in dieser Reihenfolge. */
export const ROOM_FIELDS: readonly (readonly [RoomField, readonly number[]])[] = [
  ["art", [0, 1, 2]],
  ["saugkraft", [0, 1, 2, 3]],
  ["wasser", [1, 2, 3]],
  ["durchgaenge", [1, 2, 3]],
];

/** Nach Reihenfolge; Räume ohne Platz danach, nach Nummer. */
export function sortedRooms(rooms: readonly Room[]): Room[] {
  const key = (r: Room) => r.reihenfolge ?? Number.MAX_SAFE_INTEGER;
  return [...rooms].sort((a, b) => key(a) - key(b) || a.id - b.id);
}

/** Neue Reihenfolge aller Räume, wenn `id` um einen Platz wandert; undefined am Rand. */
export function moveRoom(rooms: readonly Room[], id: number, delta: -1 | 1): number[] | undefined {
  const ids = sortedRooms(rooms).map((r) => r.id);
  const from = ids.indexOf(id);
  const to = from + delta;
  if (from < 0 || to < 0 || to >= ids.length) return undefined;
  [ids[from], ids[to]] = [ids[to], ids[from]];
  return ids;
}

/** Antwort mit geänderter Reihenfolge (sofort anzeigen, bis die Integration antwortet). */
export function withOrder(reply: RoomsReply, ids: readonly number[]): RoomsReply {
  return {
    ...reply,
    reihenfolge: [...ids],
    raeume: (reply.raeume ?? []).map((r) => ({ ...r, reihenfolge: ids.includes(r.id) ? ids.indexOf(r.id) + 1 : null })),
  };
}

/** Antwort mit einem geänderten Wert eines Raums. */
export function withValue(reply: RoomsReply, id: number, field: RoomField, value: number): RoomsReply {
  return {
    ...reply,
    raeume: (reply.raeume ?? []).map((r) => (r.id === id ? { ...r, [field]: value } : r)),
  };
}

/** Wasser ist nur bei Wischen sinnvoll. */
export function usesWater(room: Room): boolean {
  return room.art !== 0;
}

export function valueLabel(hass: Hass | undefined, field: RoomField, value: number, short = false): string {
  if (field === "durchgaenge") return `${value}×`;
  if (field === "art" && short && value === 2) return pt(hass, "room_art_2_short");
  return pt(hass, `room_${field}_${value}` as PanelKey);
}

/** Eine Zeile wie „Saugen & Wischen · Standard · Feucht · 2×“; Unbekanntes fällt weg. */
export function roomSummary(hass: Hass | undefined, room: Room): string {
  const parts: string[] = [];
  if (room.art !== null && room.art >= 0 && room.art <= 2) parts.push(valueLabel(hass, "art", room.art));
  if (room.saugkraft !== null && room.saugkraft >= 0 && room.saugkraft <= 3 && room.art !== 1)
    parts.push(valueLabel(hass, "saugkraft", room.saugkraft));
  if (usesWater(room)) {
    if (room.wasser !== null && room.wasser >= 1 && room.wasser <= 3) parts.push(valueLabel(hass, "wasser", room.wasser));
    else if (room.wasser_roh !== null) parts.push(pt(hass, "room_wasser_roh", { value: room.wasser_roh }));
  }
  if (room.durchgaenge !== null) parts.push(valueLabel(hass, "durchgaenge", room.durchgaenge));
  return parts.join("\u00a0· ");
}

/** Text, warum es keine Raumeinstellungen gibt. */
export function reasonText(hass: Hass | undefined, reply: RoomsReply): string {
  switch (reply.grund) {
    case "anderer_roboter":
      return pt(hass, "rooms_other", { robot: reply.roboter ?? "–" });
    case "keine_verbindung":
      return pt(hass, "rooms_no_addon");
    case "keine_karte":
      return pt(hass, "rooms_no_map");
    case "unklar":
      return pt(hass, "rooms_unclear");
    default:
      return pt(hass, "rooms_unknown");
  }
}

/** Fehlertext zu einer abgelehnten Änderung (Code und Meldung der Integration). */
export function errorText(hass: Hass | undefined, code: string | undefined, message: string): string {
  if (code === "raumweise_aus") return pt(hass, "rooms_err_off");
  if (code === "abgelehnt") return pt(hass, "rooms_err_refused", { error: message });
  if (code === "keine_verbindung") return pt(hass, "rooms_no_addon");
  return pt(hass, "rooms_err", { error: message });
}
