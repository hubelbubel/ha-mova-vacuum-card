/**
 * MOVA Cockpit: Dashboard-Karte und Seitenleiste in einer Datei.
 *
 * Die Integration lädt die Datei früh (add_extra_js_url) und nennt dieselbe Adresse als Modul der
 * Seitenleiste; der Browser lädt sie also nur einmal. Das Frontend ersetzt beim Start aber
 * window.customElements (Polyfill für Scoped Registries), vorher angemeldete Elemente gehen
 * verloren. Deshalb erst anmelden, wenn das Frontend steht (`home-assistant` ist angemeldet).
 *
 * `mova-vacuum-card` ist der Name der Karte bis 0.6 („MOVA Vacuum Card“); Dashboards damit laufen
 * weiter. Solange die alte Integration noch geladen ist, gehört der Name ihr.
 */
import { MovaCardEditor } from "./editor";
import { MovaCard } from "./mova-card";
import { MovaMapEditor } from "./map-editor";
import { MovaPanel } from "./mova-panel";
import { MovaControl } from "./robot-control";
import { MovaRunMap } from "./run-map";
import { VERSION } from "./version";

const ELEMENTS: [string, CustomElementConstructor][] = [
  ["mova-control", MovaControl],
  ["mova-run-map", MovaRunMap],
  ["mova-map-editor", MovaMapEditor],
  ["mova-card", MovaCard],
  ["mova-card-editor", MovaCardEditor],
  ["mova-panel", MovaPanel],
  ["mova-vacuum-card", MovaCard],
  ["mova-vacuum-card-editor", MovaCardEditor],
];

function register(): void {
  const registry = window.customElements;
  for (const [name, element] of ELEMENTS) {
    // Je Name eine eigene Klasse: Eine Klasse darf nur einmal angemeldet werden.
    if (!registry.get(name)) registry.define(name, class extends (element as typeof HTMLElement) {});
  }
}

function whenFrontendReady(done: () => void, waited = 0): void {
  if (window.customElements.get("home-assistant") || waited >= 30000) done();
  else setTimeout(() => whenFrontendReady(done, waited + 100), 100);
}

const w = window as unknown as { customCards?: { type: string }[]; __mova?: boolean };
if (!w.__mova) {
  w.__mova = true;
  whenFrontendReady(register);
  w.customCards = w.customCards ?? [];
  w.customCards.push({
    type: "mova-card",
    name: "MOVA Cockpit",
    description: "Steuerung, Karte, Favoriten und Planen für MOVA-Roboter (voll oder kompakt) – auf Basis des Add-ons MOVA Hub (Fork von MOVA Local, JustAnotherPU)",
    preview: false,
    documentationURL: "https://github.com/hubelbubel/ha-mova-vacuum-card",
  } as { type: string });
  console.info(`%c MOVA Cockpit ${VERSION} `, "background:#2a78d6;color:#fff;border-radius:4px");
}
