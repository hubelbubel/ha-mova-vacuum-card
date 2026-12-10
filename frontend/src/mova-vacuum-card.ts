/**
 * MOVA Vacuum Card: Dashboard-Karte für Roboter am Add-on MOVA Local.
 *
 * Stand Phase 0: Kopfzeile mit Status und Akku, Kartenbild mit Roboter, Station und Raumnamen,
 * Übersicht der gefundenen Entitäten. Die Steuerung folgt in Phase 1 (siehe PLAN.md).
 */
import { LitElement, css, html, nothing, svg } from "lit";
import { property, state } from "lit/decorators.js";
import { MovaVacuumCardEditor } from "./editor";
import { GROUPS, REQUIRED, candidates, resolve, type Group, type Robot } from "./entities";
import { numberOf, stateOf, type Hass } from "./hass";
import { stateLabel, t, toneOf, type UiKey } from "./i18n";
import { affineFrom, apply, type CalibrationPoint } from "./map";
import type { CardConfig, Pose, Room } from "./types";
import { VERSION } from "./version";

export class MovaVacuumCard extends LitElement {
  @property({ attribute: false }) hass?: Hass;
  @state() private _config?: CardConfig;
  @state() private _imageSize?: { w: number; h: number };

  private _robot?: Robot;
  private _robotKey = "";

  static getConfigElement(): HTMLElement {
    return document.createElement("mova-vacuum-card-editor");
  }

  static getStubConfig(hass: Hass): Partial<CardConfig> {
    return { entity: candidates(hass)[0] ?? "" };
  }

  setConfig(config: CardConfig): void {
    if (!config || typeof config.entity !== "string" || !config.entity.startsWith("vacuum.")) {
      throw new Error("entity: vacuum.… fehlt / missing");
    }
    this._config = config;
    this._robotKey = "";
  }

  getCardSize(): number {
    return 8;
  }

  getGridOptions() {
    return { columns: 12, min_columns: 6, rows: "auto" };
  }

  /** Entitäten nur neu suchen, wenn sich die Menge der Entitäten geändert hat. */
  private _resolved(hass: Hass): Robot {
    const key = `${this._config!.entity}|${Object.keys(hass.states).length}|${Object.keys(hass.entities ?? {}).length}`;
    if (!this._robot || key !== this._robotKey) {
      this._robot = resolve(hass, this._config!.entity);
      this._robotKey = key;
    }
    return this._robot;
  }

  protected render() {
    const hass = this.hass;
    const config = this._config;
    if (!hass || !config) return nothing;
    const vacuum = hass.states[config.entity];
    if (!vacuum) {
      return html`<ha-card><div class="warning">${t(hass, "entity_missing", { entity: config.entity })}</div></ha-card>`;
    }
    const robot = this._resolved(hass);
    return html`<ha-card>
      ${this._header(hass, robot)} ${this._map(hass, robot)} ${this._coverage(hass, robot)}
    </ha-card>`;
  }

  private _header(hass: Hass, robot: Robot) {
    const vacuum = hass.states[robot.vacuum];
    const name = this._config!.name ?? vacuum.attributes.friendly_name ?? robot.prefix;
    const detail = stateOf(hass, robot.ids.state);
    const battery = numberOf(hass, robot.ids.battery_level);
    const charging = detail === "charging" || detail === "smart_charging";
    const tone = toneOf(vacuum.state);
    const icon =
      battery === undefined
        ? "mdi:battery-unknown"
        : `mdi:battery${charging ? "-charging" : ""}${battery >= 95 ? "" : `-${Math.max(10, Math.round(battery / 10) * 10)}`}`;
    return html`<div class="header">
      <div class="title">
        <div class="name">${name}</div>
        <div class="status">
          <span class="dot ${tone}"></span>
          <span>${stateLabel(hass, detail ?? vacuum.state)}</span>
        </div>
      </div>
      ${battery === undefined
        ? nothing
        : html`<div class="battery" title=${t(hass, "battery")}>
            <ha-icon .icon=${icon}></ha-icon><span>${battery} %</span>
          </div>`}
    </div>`;
  }

  private _map(hass: Hass, robot: Robot) {
    const camera = robot.ids.map ? hass.states[robot.ids.map] : undefined;
    const picture = camera?.attributes.entity_picture as string | undefined;
    if (!camera || !picture || camera.state === "unavailable") {
      return html`<div class="map empty">${t(hass, "no_map")}</div>`;
    }
    const attrs = camera.attributes;
    const version = (attrs.updated_at as string | undefined) ?? "";
    const src = `${picture}${picture.includes("?") ? "&" : "?"}v=${encodeURIComponent(version)}`;
    return html`<div class="map">
      <img src=${src} alt="" @load=${this._imageLoaded} />
      ${this._imageSize ? this._overlay(attrs) : nothing}
    </div>`;
  }

  private _imageLoaded(ev: Event): void {
    const img = ev.target as HTMLImageElement;
    const size = { w: img.naturalWidth, h: img.naturalHeight };
    if (size.w !== this._imageSize?.w || size.h !== this._imageSize?.h) this._imageSize = size;
  }

  private _overlay(attrs: Record<string, any>) {
    const { w, h } = this._imageSize!;
    const toImage = affineFrom(attrs.calibration_points as CalibrationPoint[] | undefined);
    if (!toImage) return nothing;
    const rooms = Object.values((attrs.rooms ?? {}) as Record<string, Room>);
    const robotPose = attrs.vacuum_position as Pose | null | undefined;
    const charger = attrs.charger_position as Pose | null | undefined;
    const scale = Math.max(w, h) / 400;
    const marker = (pose: Pose, cls: string, r: number) => {
      const p = apply(toImage, pose);
      return svg`<circle class=${cls} cx=${p.x} cy=${p.y} r=${r * scale}></circle>`;
    };
    return html`<svg class="overlay" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid meet">
      ${rooms.map((room) => {
        const p = apply(toImage, { x: room.x, y: room.y });
        return svg`<text class="room" x=${p.x} y=${p.y} font-size=${11 * scale}>${room.name}</text>`;
      })}
      ${charger ? marker(charger, "charger", 6) : nothing} ${robotPose ? marker(robotPose, "robot", 8) : nothing}
    </svg>`;
  }

  /** Phase 0: zeigt, welche Entitäten des Add-ons gefunden wurden. */
  private _coverage(hass: Hass, robot: Robot) {
    const total = Object.values(GROUPS).reduce((n, g) => n + Object.keys(g).length, 0);
    const found = total - robot.missing.length;
    const requiredMissing = REQUIRED.filter((k) => robot.missing.includes(k));
    return html`<details class="coverage">
      <summary>
        <ha-icon icon=${requiredMissing.length ? "mdi:alert-circle-outline" : "mdi:check-circle-outline"}></ha-icon>
        ${t(hass, "entities_found", { found, total })}
      </summary>
      ${requiredMissing.length ? html`<div class="warning">${t(hass, "required_missing")}</div>` : nothing}
      ${(Object.keys(GROUPS) as Group[]).map((group) => {
        const keys = Object.keys(GROUPS[group]);
        const missing = keys.filter((k) => robot.missing.includes(k as never));
        return html`<div class="group">
          <span class="group-name">${t(hass, `group_${group}` as UiKey)}</span>
          <span class="group-count ${missing.length ? "partial" : ""}">${keys.length - missing.length}/${keys.length}</span>
          ${missing.length
            ? html`<div class="missing">${t(hass, "entities_missing")}: ${missing.join(", ")}</div>`
            : nothing}
        </div>`;
      })}
      <div class="version">MOVA Vacuum Card ${VERSION}</div>
    </details>`;
  }

  static styles = css`
    :host {
      --mvc-accent: var(--primary-color, #03a9f4);
      --mvc-radius: var(--ha-card-border-radius, 16px);
    }
    ha-card {
      overflow: hidden;
    }
    .header {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 16px 16px 8px;
    }
    .title {
      flex: 1;
      min-width: 0;
    }
    .name {
      font-size: 1.15rem;
      font-weight: 600;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .status {
      display: flex;
      align-items: center;
      gap: 6px;
      color: var(--secondary-text-color);
      font-size: 0.9rem;
      margin-top: 2px;
    }
    .dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--disabled-text-color, #9e9e9e);
      flex: none;
    }
    .dot.active {
      background: var(--mvc-accent);
      box-shadow: 0 0 0 4px color-mix(in srgb, var(--mvc-accent) 25%, transparent);
    }
    .dot.ok {
      background: var(--success-color, #43a047);
    }
    .dot.warn {
      background: var(--warning-color, #ffa000);
    }
    .dot.error {
      background: var(--error-color, #db4437);
    }
    .battery {
      display: flex;
      align-items: center;
      gap: 4px;
      padding: 4px 10px 4px 6px;
      border-radius: 999px;
      background: var(--secondary-background-color, rgba(127, 127, 127, 0.12));
      font-weight: 500;
      font-size: 0.9rem;
    }
    .battery ha-icon {
      --mdc-icon-size: 20px;
      color: var(--success-color, #43a047);
    }
    .map {
      position: relative;
      margin: 8px 16px;
      border-radius: calc(var(--mvc-radius) - 4px);
      background: var(--secondary-background-color, rgba(127, 127, 127, 0.08));
      aspect-ratio: 4 / 3;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
    }
    .map.empty {
      padding: 24px;
      text-align: center;
      color: var(--secondary-text-color);
      font-size: 0.9rem;
    }
    .map img,
    .overlay {
      position: absolute;
      inset: 8px;
      width: calc(100% - 16px);
      height: calc(100% - 16px);
      object-fit: contain;
    }
    .overlay text.room {
      /* Die Raumflächen des Add-ons sind immer hell, daher dunkle Schrift auch im Dunkelmodus. */
      fill: #1c1c1c;
      text-anchor: middle;
      dominant-baseline: middle;
      font-weight: 600;
      paint-order: stroke;
      stroke: rgba(255, 255, 255, 0.8);
      stroke-width: 3px;
      stroke-linejoin: round;
    }
    .overlay .robot {
      fill: var(--mvc-accent);
      stroke: #fff;
      stroke-width: 3px;
    }
    .overlay .charger {
      fill: var(--success-color, #43a047);
      stroke: #fff;
      stroke-width: 2px;
    }
    .coverage {
      margin: 8px 16px 16px;
      font-size: 0.85rem;
      color: var(--secondary-text-color);
    }
    .coverage summary {
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 6px;
      list-style: none;
    }
    .coverage summary ha-icon {
      --mdc-icon-size: 18px;
    }
    .group {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      padding: 6px 0;
      border-bottom: 1px solid var(--divider-color);
    }
    .group-count {
      color: var(--success-color, #43a047);
      font-weight: 600;
    }
    .group-count.partial {
      color: var(--warning-color, #ffa000);
    }
    .missing {
      flex-basis: 100%;
      font-size: 0.8rem;
      margin-top: 2px;
      word-break: break-word;
    }
    .version {
      margin-top: 8px;
      font-size: 0.75rem;
      opacity: 0.7;
    }
    .warning {
      padding: 12px 16px;
      color: var(--error-color, #db4437);
    }
  `;
}

/**
 * Anmelden der Elemente. Die Integration lädt diese Datei früh (add_extra_js_url); das Frontend
 * ersetzt beim Start aber window.customElements (Polyfill für Scoped Registries), und vorher
 * angemeldete Elemente gehen verloren. Deshalb erst anmelden, wenn das Frontend steht
 * (`home-assistant` ist in der aktuellen Registry), und immer in der aktuellen Registry.
 */
function register(): void {
  const registry = window.customElements;
  if (!registry.get("mova-vacuum-card")) registry.define("mova-vacuum-card", class extends MovaVacuumCard {});
  if (!registry.get("mova-vacuum-card-editor")) {
    registry.define("mova-vacuum-card-editor", class extends MovaVacuumCardEditor {});
  }
}

function whenFrontendReady(done: () => void, waited = 0): void {
  if (window.customElements.get("home-assistant") || waited >= 30000) done();
  else setTimeout(() => whenFrontendReady(done, waited + 100), 100);
}

const w = window as unknown as { customCards?: { type: string }[]; __movaVacuumCard?: boolean };
if (!w.__movaVacuumCard) {
  w.__movaVacuumCard = true;
  whenFrontendReady(register);
  w.customCards = w.customCards ?? [];
  w.customCards.push({
    type: "mova-vacuum-card",
    name: "MOVA Vacuum Card",
    description: "Steuerung, Karte, Wartung und Statistik für MOVA-Roboter (Add-on MOVA Local)",
    preview: false,
    documentationURL: "https://github.com/hubelbubel/ha-mova-vacuum-card",
  } as { type: string });
  console.info(`%c MOVA Vacuum Card ${VERSION} `, "background:#2a78d6;color:#fff;border-radius:4px");
}
