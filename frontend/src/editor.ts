/** Visueller Editor: Sauger wählen, optional einen Namen, Ansicht voll oder kompakt. */
import { LitElement, css, html } from "lit";
import { property, state } from "lit/decorators.js";
import type { Hass } from "./hass";
import { t, type UiKey } from "./i18n";
import type { CardConfig } from "./types";

const schema = (hass: Hass | undefined) => [
  { name: "entity", required: true, selector: { entity: { domain: "vacuum" } } },
  { name: "name", selector: { text: {} } },
  {
    name: "ansicht",
    selector: {
      select: {
        mode: "list",
        options: (["voll", "kompakt"] as const).map((v) => ({ value: v, label: t(hass, `view_${v}`) })),
      },
    },
  },
];
const LABELS: Record<string, UiKey> = { entity: "editor_entity", name: "editor_name", ansicht: "editor_view" };

export class MovaCardEditor extends LitElement {
  @property({ attribute: false }) hass?: Hass;
  @state() private _config?: CardConfig;

  setConfig(config: CardConfig): void {
    this._config = config;
  }

  protected render() {
    if (!this.hass || !this._config) return html``;
    return html`<ha-form
      .hass=${this.hass}
      .data=${{ ansicht: "voll", ...this._config }}
      .schema=${schema(this.hass)}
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
    if (config.ansicht !== "kompakt") delete config.ansicht;
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
  }
}
