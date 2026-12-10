/** Visueller Editor: Sauger wählen, optional einen Namen. */
import { LitElement, css, html } from "lit";
import { property, state } from "lit/decorators.js";
import type { Hass } from "./hass";
import { t, type UiKey } from "./i18n";
import type { CardConfig } from "./types";

const SCHEMA = [
  { name: "entity", required: true, selector: { entity: { domain: "vacuum" } } },
  { name: "name", selector: { text: {} } },
];
const LABELS: Record<string, UiKey> = { entity: "editor_entity", name: "editor_name" };

export class MovaVacuumCardEditor extends LitElement {
  @property({ attribute: false }) hass?: Hass;
  @state() private _config?: CardConfig;

  setConfig(config: CardConfig): void {
    this._config = config;
  }

  protected render() {
    if (!this.hass || !this._config) return html``;
    return html`<ha-form
      .hass=${this.hass}
      .data=${this._config}
      .schema=${SCHEMA}
      .computeLabel=${(s: { name: string }) => t(this.hass, LABELS[s.name])}
      @value-changed=${this._changed}
    ></ha-form>
    <p class="credit">
      ${t(this.hass, "credit")}
      <a href="https://github.com/JustAnotherPU/mova-local-ha" target="_blank" rel="noreferrer">MOVA Local</a>
      (JustAnotherPU)
    </p>`;
  }

  static styles = css`
    .credit {
      margin: 16px 0 0;
      font-size: 0.85rem;
      color: var(--secondary-text-color);
    }
    .credit a {
      color: var(--primary-color);
    }
  `;

  private _changed(ev: CustomEvent<{ value: CardConfig }>): void {
    const config = { ...ev.detail.value };
    if (!config.name) delete config.name;
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
  }
}
