/** Was die Hauptschaltfläche tut, und die Befehle an den Sauger. Ohne Lit, damit testbar. */

/** Zone in Roboter-mm: [x0, y0, x1, y1], x0 < x1, y0 < y1. */
export type Zone = [number, number, number, number];

/** Was auf der Karte gewählt ist. */
export type Target =
  | { kind: "rooms"; rooms: number[] }
  | { kind: "zones"; zones: Zone[] }
  | { kind: "point"; point?: { x: number; y: number } };

export type Primary =
  | { kind: "pause" }
  | { kind: "resume" }
  | { kind: "clean_all" }
  | { kind: "clean_rooms"; segments: number[]; repeats: number }
  | { kind: "clean_zones"; zones: Zone[]; repeats: number }
  | { kind: "clean_spot"; x: number; y: number; repeats: number }
  | { kind: "goto"; x: number; y: number }
  /** Nichts gewählt (Zone oder Punkt fehlt). */
  | { kind: "none"; need: "zone" | "point" };

/** Zustände von `vacuum.*`, in denen eine Aufgabe läuft. */
export const RUNNING = new Set(["cleaning"]);

/** Grenzen des Add-ons (`tasks.py`): Seitenlänge über 100 mm, höchstens 10 Zonen, int16. */
export const ZONE_MIN_MM = 100;
export const MAX_ZONES = 10;
const COORD = 32767;

export function primaryAction(vacuumState: string, target: Target, repeats: number): Primary {
  if (RUNNING.has(vacuumState)) return { kind: "pause" };
  if (vacuumState === "paused") return { kind: "resume" };
  const r = clampRepeats(repeats);
  switch (target.kind) {
    case "rooms":
      return target.rooms.length ? { kind: "clean_rooms", segments: [...target.rooms], repeats: r } : { kind: "clean_all" };
    case "zones":
      return target.zones.length ? { kind: "clean_zones", zones: target.zones.map(normZone), repeats: r } : { kind: "none", need: "zone" };
    case "point":
      return target.point ? { kind: "clean_spot", ...roundPoint(target.point), repeats: r } : { kind: "none", need: "point" };
  }
}

export function clampRepeats(n: number): number {
  return Math.min(3, Math.max(1, Math.round(n) || 1));
}

const coord = (v: number) => Math.max(-COORD, Math.min(COORD, Math.round(v)));

function roundPoint(p: { x: number; y: number }): { x: number; y: number } {
  return { x: coord(p.x), y: coord(p.y) };
}

/** Ecken sortieren, runden, Mindestgröße sicherstellen. */
export function normZone(z: Zone): Zone {
  let [x0, x1] = z[0] <= z[2] ? [z[0], z[2]] : [z[2], z[0]];
  let [y0, y1] = z[1] <= z[3] ? [z[1], z[3]] : [z[3], z[1]];
  const grow = (a: number, b: number): [number, number] => {
    if (b - a > ZONE_MIN_MM) return [a, b];
    const mid = (a + b) / 2;
    return [mid - ZONE_MIN_MM, mid + ZONE_MIN_MM];
  };
  [x0, x1] = grow(x0, x1);
  [y0, y1] = grow(y0, y1);
  return [coord(x0), coord(y0), coord(x1), coord(y1)];
}

export interface ServiceCall {
  domain: string;
  service: string;
  data: Record<string, unknown>;
}

const command = (vacuum: string, name: string, params: Record<string, unknown>): ServiceCall => ({
  domain: "vacuum",
  service: "send_command",
  data: { entity_id: vacuum, command: name, params },
});

/** Dienstaufruf für eine Aktion; undefined, wenn nichts zu tun ist. */
export function serviceFor(vacuum: string, action: Primary): ServiceCall | undefined {
  switch (action.kind) {
    case "pause":
      return { domain: "vacuum", service: "pause", data: { entity_id: vacuum } };
    case "resume":
    case "clean_all":
      return { domain: "vacuum", service: "start", data: { entity_id: vacuum } };
    case "clean_rooms":
      return command(vacuum, "clean_segment", { segments: action.segments, repeats: action.repeats });
    case "clean_zones":
      return command(vacuum, "clean_zone", { zones: action.zones, repeats: action.repeats });
    case "clean_spot":
      return command(vacuum, "clean_spot", { points: [[action.x, action.y]], repeats: action.repeats });
    case "goto":
      return command(vacuum, "goto", { x: action.x, y: action.y });
    case "none":
      return undefined;
  }
}

/** Punkt anfahren (Zweitknopf im Punkt-Modus). */
export function gotoAction(point: { x: number; y: number }): Primary {
  return { kind: "goto", ...roundPoint(point) };
}

/** Räume für die Auswahl: alphabetisch nach dem angezeigten Namen (Ziffern als Zahlen). */
export function roomsByName<T extends { name?: string; custom_name?: string; room_id: number }>(
  rooms: readonly T[],
  text: (name: string) => string = (name) => name,
): T[] {
  const label = (r: T) => text(r.custom_name || r.name || "");
  return [...rooms].sort(
    (a, b) => label(a).localeCompare(label(b), "de", { numeric: true, sensitivity: "base" }) || a.room_id - b.room_id,
  );
}

/** Raum an- oder abwählen; die Reihenfolge der Auswahl bleibt erhalten. */
export function toggleRoom(selected: number[], room: number): number[] {
  return selected.includes(room) ? selected.filter((r) => r !== room) : [...selected, room];
}

/** Segmente aus einem Kartenattribut (Liste von Zahlen, sonst leer). */
export function segmentList(value: unknown): number[] {
  return Array.isArray(value) ? value.filter((v): v is number => typeof v === "number") : [];
}
