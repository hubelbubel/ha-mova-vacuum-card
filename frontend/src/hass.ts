/** Der Teil des hass-Objekts, den die Karte nutzt. */

export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, any>;
  last_changed?: string;
  last_updated?: string;
}

export interface HassEntityRegistryDisplayEntry {
  entity_id: string;
  device_id?: string;
  platform?: string;
  hidden?: boolean;
  entity_category?: "config" | "diagnostic" | null;
  name?: string | null;
}

export interface HassDevice {
  id: string;
  name?: string | null;
  model?: string | null;
}

export interface Hass {
  states: Record<string, HassEntity>;
  entities?: Record<string, HassEntityRegistryDisplayEntry>;
  devices?: Record<string, HassDevice>;
  language?: string;
  user?: { is_admin?: boolean };
  locale?: { language: string };
  themes?: { darkMode?: boolean };
  /** Seitenleiste immer ausgeblendet: Das Panel zeigt dann selbst den Menüknopf. */
  dockedSidebar?: "docked" | "always_hidden" | "auto";
  callService(domain: string, service: string, data?: Record<string, unknown>, target?: Record<string, unknown>): Promise<unknown>;
  callWS?<T>(msg: Record<string, unknown>): Promise<T>;
  hassUrl?(path?: string): string;
}

export const UNAVAILABLE = new Set(["unavailable", "unknown"]);

/** Zustand einer Entität, oder undefined wenn sie fehlt oder nicht verfügbar ist. */
export function stateOf(hass: Hass, entityId: string | undefined): string | undefined {
  if (!entityId) return undefined;
  const s = hass.states[entityId]?.state;
  return s === undefined || UNAVAILABLE.has(s) ? undefined : s;
}

export function numberOf(hass: Hass, entityId: string | undefined): number | undefined {
  const s = stateOf(hass, entityId);
  if (s === undefined) return undefined;
  const n = Number(s);
  return Number.isFinite(n) ? n : undefined;
}
