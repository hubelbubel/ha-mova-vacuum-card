/** Was die Hauptschaltfläche tut, und die Befehle an den Sauger. Ohne Lit, damit testbar. */

export type Primary =
  | { kind: "pause" }
  | { kind: "resume" }
  | { kind: "clean_all" }
  | { kind: "clean_rooms"; segments: number[]; repeats: number };

/** Zustände von `vacuum.*`, in denen eine Aufgabe läuft. */
export const RUNNING = new Set(["cleaning"]);

export function primaryAction(vacuumState: string, selected: number[], repeats: number): Primary {
  if (RUNNING.has(vacuumState)) return { kind: "pause" };
  if (vacuumState === "paused") return { kind: "resume" };
  if (selected.length) return { kind: "clean_rooms", segments: [...selected], repeats: clampRepeats(repeats) };
  return { kind: "clean_all" };
}

export function clampRepeats(n: number): number {
  return Math.min(3, Math.max(1, Math.round(n) || 1));
}

export interface ServiceCall {
  domain: string;
  service: string;
  data: Record<string, unknown>;
}

/** Dienstaufruf für die Hauptschaltfläche. */
export function serviceFor(vacuum: string, action: Primary): ServiceCall {
  switch (action.kind) {
    case "pause":
      return { domain: "vacuum", service: "pause", data: { entity_id: vacuum } };
    case "resume":
    case "clean_all":
      return { domain: "vacuum", service: "start", data: { entity_id: vacuum } };
    case "clean_rooms":
      return {
        domain: "vacuum",
        service: "send_command",
        data: {
          entity_id: vacuum,
          command: "clean_segment",
          params: { segments: action.segments, repeats: action.repeats },
        },
      };
  }
}

/** Raum an- oder abwählen; die Reihenfolge der Auswahl bleibt erhalten. */
export function toggleRoom(selected: number[], room: number): number[] {
  return selected.includes(room) ? selected.filter((r) => r !== room) : [...selected, room];
}

/** Segmente aus einem Kartenattribut (Liste von Zahlen, sonst leer). */
export function segmentList(value: unknown): number[] {
  return Array.isArray(value) ? value.filter((v): v is number => typeof v === "number") : [];
}
