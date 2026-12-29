/** Adresse der Seitenleiste „MOVA Cockpit“: /mova-cockpit?sauger=vacuum.x&tab=steuerung|karte|pflege|einstellungen|statistik */

export const PANEL_PATH = "/mova-cockpit";

export type Tab = "steuerung" | "karte" | "pflege" | "einstellungen" | "statistik";
export const TAB_KEYS: readonly Tab[] = ["steuerung", "karte", "pflege", "einstellungen", "statistik"];

/** Reiter aus der Adresse; alte Namen (bis 0.6) führen zum neuen Reiter. */
export function tabFrom(value: string | null | undefined): Tab | undefined {
  if (value === "teile") return "pflege";
  return TAB_KEYS.find((k) => k === value);
}

export function panelPath(vacuum: string | undefined, tab: Tab): string {
  const params = new URLSearchParams();
  if (vacuum) params.set("sauger", vacuum);
  params.set("tab", tab);
  return `${PANEL_PATH}?${params}`;
}
