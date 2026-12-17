/**
 * Dashboard-Karte von „MOVA Cockpit“: Kopf mit Status und Akku, darunter die Steuerung (`robot-control.ts`).
 *
 * Ansicht „voll“ mit Karte der Wohnung und allen Einstellungen, „kompakt“ mit Status, Start,
 * Favoriten und geplanten Läufen. Pflege und Statistik öffnen die Seitenleiste am passenden Reiter.
 */
import { LitElement, css, html, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { tokens, haBridge } from "./design";
import { candidates, resolve, type Robot } from "./entities";
import type { Hass } from "./hass";
import { careLevel, statusHeader } from "./header";
import { t } from "./i18n";
import { panelPath, type Tab } from "./panel-route";
import { baseStyles, headerStyles } from "./styles";
import type { CardConfig } from "./types";

export class MovaCard extends LitElement {
  @property({ attribute: false }) hass?: Hass;
  @state() private _config?: CardConfig;
  private _robot?: Robot;
  private _robotKey = "";

  static getConfigElement(): HTMLElement {
    return document.createElement("mova-card-editor");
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

  private get _compact(): boolean {
    return this._config?.ansicht === "kompakt";
  }

  getCardSize(): number {
    return this._compact ? 4 : 12;
  }

  getGridOptions() {
    return this._compact ? { columns: 6, min_columns: 6, rows: "auto" } : { columns: 12, min_columns: 6, rows: "auto" };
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

  private _open(tab: Tab): void {
    history.pushState(null, "", panelPath(this._config!.entity, tab));
    window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
  }

  protected willUpdate(): void {
    if (this.hass) this.toggleAttribute("hell", this.hass.themes?.darkMode === false);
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
    const name = config.name ?? vacuum.attributes.friendly_name ?? robot.prefix;
    return html`<ha-card class=${this._compact ? "compact" : ""}>
      ${statusHeader(hass, robot, name, this._tools(hass, robot))}
      <mova-control .hass=${hass} .vacuum=${config.entity} .mode=${this._compact ? "kompakt" : "voll"}></mova-control>
    </ha-card>`;
  }

  /** Pflege (Punkt, wenn etwas fällig ist), Statistik, in der kompakten Ansicht die ganze Steuerung. */
  private _tools(hass: Hass, robot: Robot) {
    const level = careLevel(hass, robot);
    const tool = (tab: Tab, icon: string, label: string, badge = "") =>
      html`<button class="tool" data-tab=${tab} title=${label} aria-label=${label} @click=${() => this._open(tab)}>
        <ha-icon icon=${icon}></ha-icon>${badge ? html`<span class="badge ${badge}"></span>` : nothing}
      </button>`;
    return html`<div class="tools">
      ${tool("pflege", "mdi:wrench-outline", t(hass, "care"), level === "ok" ? "" : level)}
      ${this._compact
        ? tool("steuerung", "mdi:arrow-expand", t(hass, "open_panel"))
        : robot.ids.cleaning_count || robot.ids.cleaning_history
          ? tool("statistik", "mdi:chart-bar", t(hass, "statistics"))
          : nothing}
    </div>`;
  }

  static styles = [
    tokens,
    haBridge,
    baseStyles,
    headerStyles,
    css`
      ha-card {
        overflow: hidden;
        background:
          radial-gradient(90% 60% at 100% 0%, var(--ds-gold-soft), transparent 55%),
          var(--ds-surface);
        color: var(--ds-text);
        padding-bottom: 16px;
      }
      ha-card.compact {
        padding-bottom: 12px;
      }
      .warning {
        padding: 12px 16px;
        color: var(--error-color, #db4437);
      }
    `,
  ];
}
