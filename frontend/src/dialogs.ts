/** Dialoge der Karte: Wartung (Verschleißteile) und Station. */
import { css, html, nothing } from "lit";
import type { Key, Robot } from "./entities";
import { UNAVAILABLE, numberOf, stateOf, type Hass } from "./hass";
import { optionLabel, partLabel, stationLabel, t, type UiKey } from "./i18n";
import { STATION_STATUS, parts, stationProblem, type Part } from "./maintenance";

export interface DialogHost {
  hass: Hass;
  robot: Robot;
  close(): void;
  press(entityId: string): void;
  select(entityId: string, option: string): void;
  toggle(entityId: string, on: boolean): void;
  /** Teil, dessen „Zurücksetzen“ gerade bestätigt werden soll. */
  confirm?: string;
  setConfirm(part: string | undefined): void;
  openDevice(): void;
}

function head(host: DialogHost, icon: string, title: UiKey) {
  return html`<div class="dlg-head">
    <ha-icon icon=${icon}></ha-icon>
    <h2>${t(host.hass, title)}</h2>
    <button class="icon small" aria-label=${t(host.hass, "close")} title=${t(host.hass, "close")} @click=${host.close}>
      <ha-icon icon="mdi:close"></ha-icon>
    </button>
  </div>`;
}

function partRow(host: DialogHost, p: Part) {
  const { hass } = host;
  const confirming = host.confirm === p.part;
  const percent = p.percent ?? 0;
  return html`<div class="part ${p.level}" data-part=${p.part}>
    <div class="part-line">
      <span class="part-name">${partLabel(hass, p.part)}</span>
      ${p.level !== "ok" ? html`<span class="tag ${p.level}">${t(hass, p.level)}</span>` : nothing}
      <span class="part-value">${p.percent === undefined ? "–" : `${p.percent} %`}</span>
    </div>
    <div class="meter"><div style="width: ${Math.min(100, Math.max(0, percent))}%"></div></div>
    <div class="part-line small">
      <span>${p.hours !== undefined ? t(hass, "hours_left", { hours: p.hours }) : ""}</span>
      ${p.reset
        ? html`<button
            class="text ${confirming ? "danger" : ""}"
            @click=${() => {
              if (confirming) {
                host.press(p.reset!);
                host.setConfirm(undefined);
              } else host.setConfirm(p.part);
            }}
          >
            <ha-icon icon="mdi:restore"></ha-icon>${t(hass, confirming ? "reset_confirm" : "reset")}
          </button>`
        : nothing}
    </div>
  </div>`;
}

export function maintenanceDialog(host: DialogHost) {
  const items = parts(host.hass, host.robot);
  const order = { due: 0, soon: 1, ok: 2 };
  const sorted = [...items].sort((a, b) => order[a.level] - order[b.level] || (a.percent ?? 100) - (b.percent ?? 100));
  const missingReset = items.some((p) => !p.reset);
  return html`${head(host, "mdi:wrench-outline", "maintenance")}
    <div class="dlg-body">
      ${sorted.map((p) => partRow(host, p))}
      ${missingReset
        ? html`<div class="dlg-note">
            <ha-icon icon="mdi:information-outline"></ha-icon>
            <span>${t(host.hass, "resets_disabled")}</span>
            <button class="text" @click=${host.openDevice}>${t(host.hass, "open_device")}</button>
          </div>`
        : nothing}
    </div>`;
}

/** Segmentierte Auswahl für eine Auswahl-Entität im Dialog. */
function choice(host: DialogHost, key: Key, title: UiKey) {
  const id = host.robot.ids[key];
  const entity = id ? host.hass.states[id] : undefined;
  if (!entity) return nothing;
  const options = (entity.attributes.options as string[] | undefined) ?? [];
  const locked = UNAVAILABLE.has(entity.state);
  return html`<div class="row">
    <div class="row-title">${t(host.hass, title)}</div>
    <div class="segmented ${options.length > 4 ? "wrap" : ""} ${locked ? "locked" : ""}" data-key=${key}>
      ${options.map(
        (o) => html`<button
          class=${entity.state === o ? "on" : ""}
          aria-pressed=${entity.state === o}
          ?disabled=${locked}
          @click=${() => host.select(id!, o)}
        >
          ${optionLabel(host.hass, o)}
        </button>`,
      )}
    </div>
  </div>`;
}

function stationButton(host: DialogHost, key: Key, icon: string, label: UiKey) {
  const id = host.robot.ids[key];
  if (!id) return nothing;
  const available = stateOf(host.hass, id) !== undefined || host.hass.states[id]?.state === "unknown";
  return html`<button class="pill" ?disabled=${!available} @click=${() => host.press(id)}>
    <ha-icon icon=${icon}></ha-icon><span>${t(host.hass, label)}</span>
  </button>`;
}

export function stationDialog(host: DialogHost) {
  const { hass, robot } = host;
  const base = stateOf(hass, robot.ids.self_wash_base_status);
  const dryingLeft = numberOf(hass, robot.ids.drying_left);
  const dryingProgress = numberOf(hass, robot.ids.drying_progress);
  const detergentId = robot.ids.detergent_a;
  const detergent = detergentId ? hass.states[detergentId] : undefined;
  return html`${head(host, "mdi:washing-machine", "station")}
    <div class="dlg-body">
      <div class="status-grid">
        ${STATION_STATUS.map((key) => {
          const value = stateOf(hass, robot.ids[key]);
          if (value === undefined) return nothing;
          return html`<div class="status-item ${stationProblem(value) ? "warn" : ""}" data-status=${key}>
            <span class="status-name">${t(hass, key)}</span>
            <span class="status-value">${stationLabel(hass, value)}</span>
          </div>`;
        })}
      </div>
      ${base === "drying" && dryingLeft !== undefined
        ? html`<div class="drying">
            <span>${t(hass, "drying_now", { minutes: dryingLeft })}</span>
            <div class="meter"><div style="width: ${Math.min(100, dryingProgress ?? 0)}%"></div></div>
          </div>`
        : nothing}
      <div class="pills">
        ${stationButton(host, "self_clean", "mdi:water-sync", "wash")}
        ${stationButton(host, "manual_drying", "mdi:weather-windy", "dry")}
        ${stationButton(host, "start_auto_empty", "mdi:delete-restore", "empty")}
      </div>
      ${choice(host, "auto_empty_mode", "auto_empty_mode")} ${choice(host, "washing_mode", "washing_mode")}
      ${choice(host, "water_temperature", "water_temperature")} ${choice(host, "drying_time", "drying_time")}
      ${detergent
        ? html`<div class="row">
            <div class="row-title">${t(hass, "detergent_a")}</div>
            <div class="segmented" data-key="detergent_a">
              ${(["off", "on"] as const).map(
                (v) => html`<button
                  class=${detergent.state === v ? "on" : ""}
                  aria-pressed=${detergent.state === v}
                  ?disabled=${UNAVAILABLE.has(detergent.state)}
                  @click=${() => host.toggle(detergentId!, v === "on")}
                >
                  ${optionLabel(hass, v)}
                </button>`,
              )}
            </div>
          </div>`
        : nothing}
    </div>`;
}

export const dialogStyles = css`
  dialog {
    width: min(440px, calc(100vw - 24px));
    max-height: calc(100vh - 48px);
    padding: 0;
    border: none;
    border-radius: var(--ha-dialog-border-radius, 24px);
    background: var(--card-background-color, #fff);
    color: var(--primary-text-color);
    box-shadow: 0 12px 40px rgba(0, 0, 0, 0.3);
    overflow: auto;
  }
  dialog::backdrop {
    background: rgba(0, 0, 0, 0.45);
  }
  .dlg-head {
    position: sticky;
    top: 0;
    z-index: 1;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 16px 12px 8px 20px;
    background: var(--card-background-color, #fff);
  }
  .dlg-head h2 {
    flex: 1;
    margin: 0;
    font-size: 1.2rem;
    font-weight: 600;
  }
  .dlg-head > ha-icon {
    --mdc-icon-size: 22px;
    color: var(--mvc-accent);
  }
  button.icon.small {
    width: 36px;
    height: 36px;
    background: none;
  }
  .dlg-body {
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 4px 20px 20px;
  }
  .part {
    padding: 10px 12px;
    border-radius: 12px;
    background: var(--mvc-surface);
    --mvc-level: var(--success-color, #43a047);
  }
  .part.soon {
    --mvc-level: var(--warning-color, #ffa000);
  }
  .part.due {
    --mvc-level: var(--error-color, #db4437);
  }
  .part-line {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .part-line.small {
    justify-content: space-between;
    min-height: 28px;
    margin-top: 4px;
    font-size: 0.85rem;
    color: var(--secondary-text-color);
  }
  .part-name {
    flex: 1;
    font-weight: 500;
  }
  .part-value {
    font-weight: 600;
  }
  .tag {
    padding: 1px 8px;
    border-radius: 999px;
    font-size: 0.75rem;
    font-weight: 600;
    color: var(--mvc-level);
    background: color-mix(in srgb, var(--mvc-level) 15%, transparent);
  }
  .meter {
    height: 6px;
    margin-top: 6px;
    border-radius: 3px;
    background: color-mix(in srgb, var(--primary-text-color) 10%, transparent);
    overflow: hidden;
  }
  .meter div {
    height: 100%;
    border-radius: 3px;
    background: var(--mvc-level, var(--mvc-accent));
  }
  button.text.danger {
    color: var(--error-color, #db4437);
    background: color-mix(in srgb, var(--error-color, #db4437) 12%, transparent);
  }
  .dlg-note {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    padding: 10px 12px;
    border-radius: 12px;
    background: color-mix(in srgb, var(--mvc-accent) 10%, transparent);
    font-size: 0.85rem;
  }
  .dlg-note span {
    flex: 1 1 200px;
  }
  .dlg-note ha-icon {
    color: var(--mvc-accent);
  }
  .status-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
    gap: 8px;
  }
  .status-item {
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding: 8px 12px;
    border-radius: 12px;
    background: var(--mvc-surface);
  }
  .status-item.warn {
    background: color-mix(in srgb, var(--warning-color, #ffa000) 16%, transparent);
  }
  .status-name {
    font-size: 0.78rem;
    color: var(--secondary-text-color);
  }
  .status-value {
    font-weight: 600;
  }
  .status-item.warn .status-value {
    color: var(--warning-color, #ffa000);
  }
  .drying {
    font-size: 0.9rem;
  }
  .pills {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  button.pill {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 8px 14px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--mvc-accent) 14%, transparent);
    color: var(--mvc-accent);
    font-weight: 600;
    font-size: 0.875rem;
  }
  .segmented.wrap {
    flex-wrap: wrap;
  }
  .segmented.wrap button {
    flex: 1 1 30%;
  }
`;
