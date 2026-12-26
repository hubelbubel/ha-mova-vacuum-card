/** Dialoge für Favoriten und geplante Läufe (Inhalt des `<dialog>` der Karte). */
import { css, html, nothing } from "lit";
import type { Hass } from "./hass";
import { t, type UiKey } from "./i18n";
import { jobSettings, jobTarget, localInput, parseLocal, tomorrowAt, type Favorite, type Job } from "./jobs";

function head(hass: Hass, icon: string, title: string, close: () => void) {
  return html`<div class="dlg-head">
    <span class="dlg-icon"><ha-icon icon=${icon}></ha-icon></span>
    <h2 id="dlg-title" tabindex="-1">${title}</h2>
    <button class="icon small" aria-label=${t(hass, "close")} title=${t(hass, "close")} @click=${close}>
      <ha-icon icon="mdi:close"></ha-icon>
    </button>
  </div>`;
}

/** Kasten mit Ziel und Einstellungen eines Auftrags. */
export function jobBox(hass: Hass, job: Job) {
  const settings = jobSettings(hass, job);
  return html`<div class="job-box">
    <div class="job-target">${jobTarget(hass, job)}</div>
    ${settings ? html`<div class="job-settings">${settings}</div>` : nothing}
  </div>`;
}

export interface PlanDialog {
  hass: Hass;
  now: Date;
  job: Job;
  /** Favorit, falls einer geplant wird (Titel ist dann sein Name). */
  favorite?: Favorite;
  value: string;
  setValue(v: string): void;
  submit(): void;
  close(): void;
}

export function planDialog(d: PlanDialog) {
  const { hass, now } = d;
  const when = parseLocal(d.value);
  const past = !when || when.getTime() <= now.getTime();
  const quick: [UiKey, Record<string, string | number>, Date][] = [
    ["plan_plus", { hours: 1 }, new Date(now.getTime() + 3600_000)],
    ["plan_plus", { hours: 3 }, new Date(now.getTime() + 3 * 3600_000)],
    ["plan_tomorrow", { time: "09:00" }, tomorrowAt(now, 9)],
  ];
  return html`${head(hass, "mdi:calendar-clock", d.favorite ? d.favorite.name : t(hass, "plan_title"), d.close)}
    <div class="dlg-body">
      ${jobBox(hass, d.job)}
      <label class="field">
        <span>${t(hass, "plan_at")}</span>
        <input
          type="datetime-local"
          .value=${d.value}
          min=${localInput(now)}
          @input=${(ev: Event) => d.setValue((ev.target as HTMLInputElement).value)}
        />
      </label>
      <div class="quick">
        ${quick.map(
          ([key, vars, date]) => html`<button class="chip" @click=${() => d.setValue(localInput(date))}>
            ${t(hass, key, vars)}
          </button>`,
        )}
      </div>
      ${when && past ? html`<div class="field-error">${t(hass, "plan_past")}</div>` : nothing}
      ${d.favorite ? nothing : html`<div class="dlg-hint">${t(hass, "plan_settings")}</div>`}
      <button class="primary" data-action="plan" ?disabled=${past} @click=${d.submit}>
        <ha-icon icon="mdi:calendar-check"></ha-icon><span>${t(hass, "plan_button")}</span>
      </button>
    </div>`;
}

export interface FavoriteDialog {
  hass: Hass;
  favorite: Favorite;
  busy: boolean;
  confirmDelete: boolean;
  start(): void;
  plan(): void;
  remove(): void;
  close(): void;
}

export function favoriteDialog(d: FavoriteDialog) {
  const { hass } = d;
  return html`${head(hass, "mdi:star", d.favorite.name, d.close)}
    <div class="dlg-body">
      ${jobBox(hass, d.favorite)}
      <div class="dlg-actions">
        <button class="primary" data-action="start" ?disabled=${d.busy} @click=${d.start}>
          <ha-icon icon="mdi:play"></ha-icon><span>${t(hass, "favorite_start")}</span>
        </button>
        <button class="secondary" data-action="plan" @click=${d.plan}>
          <ha-icon icon="mdi:calendar-clock"></ha-icon><span>${t(hass, "favorite_plan")}</span>
        </button>
      </div>
      <button class="text ${d.confirmDelete ? "danger" : ""} delete" data-action="delete" @click=${d.remove}>
        <ha-icon icon="mdi:delete-outline"></ha-icon>${t(hass, d.confirmDelete ? "favorite_delete_confirm" : "favorite_delete")}
      </button>
    </div>`;
}

export interface SaveDialog {
  hass: Hass;
  job: Job;
  name: string;
  existing: string[];
  setName(v: string): void;
  save(): void;
  close(): void;
}

export function saveDialog(d: SaveDialog) {
  const { hass } = d;
  const name = d.name.trim();
  const replaces = d.existing.some((n) => n.toLocaleLowerCase() === name.toLocaleLowerCase());
  return html`${head(hass, "mdi:star-plus-outline", t(hass, "favorite_save_title"), d.close)}
    <div class="dlg-body">
      ${jobBox(hass, d.job)}
      <label class="field">
        <span>${t(hass, "favorite_name")}</span>
        <input
          type="text"
          maxlength="40"
          .value=${d.name}
          @input=${(ev: Event) => d.setName((ev.target as HTMLInputElement).value)}
          @keydown=${(ev: KeyboardEvent) => {
            if (ev.key === "Enter" && name) d.save();
          }}
        />
      </label>
      ${replaces ? html`<div class="dlg-hint">${t(hass, "favorite_same_name")}</div>` : nothing}
      <button class="primary" data-action="save" ?disabled=${!name} @click=${d.save}>
        <ha-icon icon="mdi:star-check-outline"></ha-icon><span>${t(hass, "favorite_save")}</span>
      </button>
    </div>`;
}

export const jobStyles = css`
  /* Handy: Blatt am unteren Rand; ab 600 px Breite: Karte in der Mitte. */
  dialog {
    box-sizing: border-box;
    width: 100%;
    max-width: 100%;
    max-height: 88vh;
    max-height: 88dvh;
    margin: auto 0 0;
    padding: 0;
    border: none;
    border-radius: var(--ds-radius-l, 24px) var(--ds-radius-l, 24px) 0 0;
    background: var(--card-background-color, #fff);
    color: var(--primary-text-color);
    box-shadow: var(--ds-shadow, 0 8px 24px rgba(0, 0, 0, 0.35));
    overflow: auto;
    overscroll-behavior: contain;
  }
  dialog[open] {
    animation: dlg-in 0.25s var(--ds-ease, ease);
  }
  dialog::backdrop {
    background: rgba(0, 0, 0, 0.5);
    -webkit-backdrop-filter: blur(4px);
    backdrop-filter: blur(4px);
  }
  @keyframes dlg-in {
    from {
      transform: translateY(40px);
      opacity: 0;
    }
  }
  @media (min-width: 600px) {
    dialog {
      width: 440px;
      margin: auto;
      border-radius: var(--ds-radius-l, 24px);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    dialog[open] {
      animation: none;
    }
  }
  .dlg-head {
    position: sticky;
    top: 0;
    z-index: 1;
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 20px 20px 12px;
    background: var(--card-background-color, #fff);
  }
  .dlg-icon {
    flex: none;
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    background: var(--ds-gold-soft, color-mix(in srgb, var(--mvc-accent) 16%, transparent));
    color: var(--ds-gold-text, var(--mvc-accent));
  }
  .dlg-icon ha-icon {
    --mdc-icon-size: 22px;
  }
  .dlg-head h2 {
    flex: 1;
    min-width: 0;
    margin: 0;
    font-size: 1.2rem;
    font-weight: 600;
    line-height: 1.25;
    letter-spacing: -0.01em;
    overflow-wrap: anywhere;
    outline: none;
  }
  .dlg-body {
    display: flex;
    flex-direction: column;
    gap: 16px;
    padding: 4px 20px 20px;
  }
  .dlg-body button.primary,
  .dlg-body button.secondary {
    flex: 1 1 0;
    justify-content: center;
    min-height: 48px;
  }
  .dlg-body > button.primary {
    flex: none;
  }
  .dlg-body .chip {
    min-height: 40px;
    padding: 0 14px;
  }
  .job-box {
    padding: 14px 16px;
    border-radius: var(--ds-radius-m, 16px);
    background: var(--mvc-surface);
  }
  .job-target {
    font-weight: 600;
  }
  .job-settings {
    margin-top: 2px;
    font-size: 0.875rem;
    color: var(--secondary-text-color);
  }
  .field {
    display: flex;
    flex-direction: column;
    gap: 6px;
    font-size: 0.85rem;
    color: var(--secondary-text-color);
  }
  .field input {
    box-sizing: border-box;
    width: 100%;
    min-width: 0;
    min-height: 48px;
    -webkit-appearance: none;
    appearance: none;
    font: inherit;
    font-size: 1rem;
    color: var(--primary-text-color);
    padding: 10px 12px;
    border-radius: 12px;
    border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
    background: var(--mvc-surface);
  }
  .field input:focus {
    outline: 2px solid var(--mvc-accent);
    outline-offset: -1px;
  }
  .quick {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .field-error {
    font-size: 0.85rem;
    color: var(--error-color, #db4437);
  }
  .dlg-hint {
    font-size: 0.85rem;
    color: var(--secondary-text-color);
  }
  .dlg-actions {
    display: flex;
    gap: 8px;
  }
  .dlg-body button.primary:disabled {
    opacity: 0.45;
    cursor: default;
  }
  button.text.delete {
    justify-content: center;
    min-height: 44px;
    margin-top: -4px;
    color: var(--secondary-text-color);
  }
  button.text.delete.danger {
    background: color-mix(in srgb, var(--error-color, #db4437) 14%, transparent);
    color: var(--error-color, #db4437);
  }
`;
