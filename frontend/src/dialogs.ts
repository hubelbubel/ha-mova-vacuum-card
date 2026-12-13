/** Dialoge der Karte: Wartung (Verschleißteile) und Station. */
import { css, html, nothing, svg } from "lit";
import type { Key, Robot } from "./entities";
import { UNAVAILABLE, numberOf, stateOf, type Hass } from "./hass";
import { lang, optionLabel, partLabel, runLabel, stationLabel, t, type UiKey } from "./i18n";
import { STATION_STATUS, parts, stationProblem, type Part } from "./maintenance";
import { averages, duration, niceMax, runs, type Run } from "./stats";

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
  /** Seitenleiste „MOVA“ mit diesem Roboter öffnen. */
  openPanel(tab: "teile" | "statistik"): void;
  /** Im Diagramm angetippte Reinigung (Index in der Liste, älteste zuerst). */
  selectedRun?: number;
  selectRun(index: number | undefined): void;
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

/** Verweis auf die Seitenleiste mit Zeichnungen, Schätzung und mehr Statistik. */
function panelLink(host: DialogHost, tab: "teile" | "statistik") {
  return html`<button class="panel-link" @click=${() => host.openPanel(tab)}>
    <ha-icon icon="mdi:open-in-app"></ha-icon><span>${t(host.hass, "more_in_panel")}</span>
    <ha-icon icon="mdi:chevron-right"></ha-icon>
  </button>`;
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
      ${panelLink(host, "teile")}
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

function when(hass: Hass, start: number, withTime = true): string {
  const d = new Date(start * 1000);
  const locale = lang(hass) === "de" ? "de-DE" : "en-GB";
  const date = d.toLocaleDateString(locale, { weekday: "short", day: "2-digit", month: "2-digit" });
  return withTime ? `${date}, ${d.toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit" })}` : date;
}

function tile(label: string, value: string, data: string) {
  return html`<div class="tile" data-stat=${data}>
    <span class="tile-value">${value}</span>
    <span class="tile-label">${label}</span>
  </div>`;
}

function runText(hass: Hass, r: Run): string {
  const kind = [r.status, r.method && r.method !== "default_mode" ? r.method : undefined]
    .filter((k): k is string => Boolean(k))
    .map((k) => runLabel(hass, k));
  return [`${r.area} m²`, duration(r.minutes), ...kind].join(" · ");
}

/** Säulen: gereinigte Fläche je Reinigung, älteste links. Abgebrochene schraffiert. */
function chart(host: DialogHost, list: Run[]) {
  const { hass } = host;
  const W = 320;
  const H = 150;
  const left = 30;
  const top = 12;
  const bottom = 22;
  const plotW = W - left - 4;
  const plotH = H - top - bottom;
  const max = niceMax(Math.max(...list.map((r) => r.area)));
  const slot = plotW / list.length;
  const bw = Math.min(18, Math.max(4, slot - 2));
  const y = (v: number) => top + plotH - (v / max) * plotH;
  const sel = host.selectedRun;
  const bar = (r: Run, i: number) => {
    const x = left + i * slot + (slot - bw) / 2;
    const h = Math.max(1, (r.area / max) * plotH);
    const yy = top + plotH - h;
    const rad = Math.min(4, bw / 2, h);
    // Oben gerundet, unten an der Grundlinie gerade.
    const d = `M ${x} ${top + plotH} V ${yy + rad} Q ${x} ${yy} ${x + rad} ${yy} H ${x + bw - rad} Q ${x + bw} ${yy} ${x + bw} ${yy + rad} V ${top + plotH} Z`;
    const dim = sel !== undefined && sel !== i;
    return svg`<g class="bar ${r.completed === false ? "aborted" : ""} ${dim ? "dim" : ""}" data-run=${i}>
      <path d=${d}></path>
      ${sel === i ? svg`<text class="value" x=${x + bw / 2} y=${yy - 4}>${r.area}</text>` : nothing}
      <rect class="hit" x=${left + i * slot} y=${top} width=${slot} height=${plotH + bottom}
        @click=${() => host.selectRun(sel === i ? undefined : i)}>
        <title>${when(hass, r.start)}: ${runText(hass, r)}</title>
      </rect>
    </g>`;
  };
  return html`<figure class="chart">
    <figcaption>${t(hass, "chart_title", { count: list.length })}</figcaption>
    <svg viewBox="0 0 ${W} ${H}" role="img" aria-label=${t(hass, "chart_title", { count: list.length })}>
      <defs>
        <pattern id="hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="5" height="5" class="hatch-bg"></rect>
          <line x1="0" y1="0" x2="0" y2="5" class="hatch-line"></line>
        </pattern>
      </defs>
      ${[0, max / 2, max].map(
        (v) => svg`<line class="grid" x1=${left} x2=${W - 4} y1=${y(v)} y2=${y(v)}></line>
          <text class="axis" x=${left - 6} y=${y(v)}>${v.toLocaleString("de-DE")}</text>`,
      )}
      ${list.map(bar)}
      <text class="axis date" x=${left} y=${H - 6}>${when(hass, list[0].start, false)}</text>
      <text class="axis date end" x=${W - 4} y=${H - 6}>${when(hass, list[list.length - 1].start, false)}</text>
    </svg>
    <div class="chart-foot">
      ${sel !== undefined && list[sel]
        ? html`<span class="chart-detail"><b>${when(hass, list[sel].start)}</b> · ${runText(hass, list[sel])}</span>`
        : html`<span>${t(hass, "chart_hint")}</span>`}
      ${list.some((r) => r.completed === false)
        ? html`<span class="legend"><i class="swatch aborted"></i>${t(hass, "aborted_legend")}</span>`
        : nothing}
    </div>
  </figure>`;
}

export function statsDialog(host: DialogHost) {
  const { hass, robot } = host;
  const historyId = robot.ids.cleaning_history;
  const list = runs(historyId ? (hass.states[historyId]?.attributes as Record<string, unknown>) : undefined);
  const avg = averages(list);
  const count = numberOf(hass, robot.ids.cleaning_count);
  const area = numberOf(hass, robot.ids.total_cleaned_area);
  const time = numberOf(hass, robot.ids.total_cleaning_time);
  const firstRaw = stateOf(hass, robot.ids.first_cleaning_date);
  const first = firstRaw && !Number.isNaN(Date.parse(firstRaw)) ? Date.parse(firstRaw) / 1000 : undefined;
  const locale = lang(hass) === "de" ? "de-DE" : "en-GB";
  return html`${head(host, "mdi:chart-bar", "statistics")}
    <div class="dlg-body">
      <div class="tiles">
        ${count !== undefined ? tile(t(hass, "stat_count"), count.toLocaleString(locale), "count") : nothing}
        ${area !== undefined ? tile(t(hass, "stat_area"), `${area.toLocaleString(locale)} m²`, "area") : nothing}
        ${time !== undefined ? tile(t(hass, "stat_time"), duration(time), "time") : nothing}
        ${first !== undefined
          ? tile(t(hass, "stat_since"), new Date(first * 1000).toLocaleDateString(locale), "since")
          : nothing}
        ${avg.area !== undefined ? tile(t(hass, "avg_area"), `${avg.area} m²`, "avg_area") : nothing}
        ${avg.minutes !== undefined ? tile(t(hass, "avg_time"), duration(avg.minutes), "avg_time") : nothing}
      </div>
      ${avg.count ? html`<div class="small-note">${t(hass, "avg_note", { count: avg.count })}</div>` : nothing}
      ${list.length ? chart(host, list) : html`<div class="small-note">${t(hass, "no_history")}</div>`}
      ${list.length
        ? html`<h3>${t(hass, "recent")}</h3>
            <div class="runs">
              ${[...list].reverse().map((r) => {
                const i = list.indexOf(r);
                return html`<button
                  class="run ${host.selectedRun === i ? "on" : ""}"
                  @click=${() => host.selectRun(host.selectedRun === i ? undefined : i)}
                >
                  <ha-icon
                    class=${r.completed === false ? "warn" : "ok"}
                    icon=${r.completed === false ? "mdi:alert-circle-outline" : "mdi:check-circle-outline"}
                    title=${t(hass, r.completed === false ? "aborted" : "finished")}
                  ></ha-icon>
                  <span class="run-main">
                    <span class="run-when">${when(hass, r.start)}</span>
                    <span class="run-what">
                      ${runText(hass, r)}${r.completed === false ? ` · ${t(hass, "aborted")}` : ""}
                      ${r.blocked
                        ? html` · ${r.blocked === 1 ? t(hass, "blocked_one") : t(hass, "blocked_many", { count: r.blocked })}`
                        : nothing}
                    </span>
                  </span>
                </button>`;
              })}
            </div>`
        : nothing}
      ${panelLink(host, "statistik")}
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
  .panel-link {
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    padding: 12px;
    border-radius: 12px;
    background: color-mix(in srgb, var(--primary-text-color) 5%, transparent);
    color: var(--mvc-accent);
    font-weight: 500;
    text-align: left;
  }
  .panel-link span {
    flex: 1;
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
  .tiles {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
    gap: 8px;
  }
  .tile {
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding: 10px 12px;
    border-radius: 12px;
    background: var(--mvc-surface);
  }
  .tile-value {
    font-size: 1.25rem;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }
  .tile-label,
  .small-note {
    font-size: 0.8rem;
    color: var(--secondary-text-color);
  }
  .small-note {
    margin-top: -4px;
  }
  .chart {
    margin: 0;
  }
  .chart figcaption {
    font-size: 0.85rem;
    font-weight: 500;
    margin-bottom: 6px;
  }
  .chart svg {
    width: 100%;
    height: auto;
    display: block;
  }
  .chart .grid {
    stroke: var(--divider-color, rgba(127, 127, 127, 0.25));
    stroke-width: 1;
  }
  .chart text {
    font-size: 9px;
    fill: var(--secondary-text-color);
    font-variant-numeric: tabular-nums;
  }
  .chart text.axis {
    text-anchor: end;
    dominant-baseline: central;
  }
  .chart text.date {
    text-anchor: start;
    dominant-baseline: auto;
  }
  .chart text.date.end {
    text-anchor: end;
  }
  .chart .bar path {
    fill: var(--mvc-accent);
  }
  .chart .bar.aborted path {
    fill: url(#hatch);
    stroke: var(--mvc-accent);
    stroke-width: 1;
  }
  .chart .hatch-bg {
    fill: color-mix(in srgb, var(--mvc-accent) 15%, transparent);
  }
  .chart .hatch-line {
    stroke: var(--mvc-accent);
    stroke-width: 2;
  }
  .chart .bar.dim path {
    opacity: 0.35;
  }
  .chart .bar text.value {
    text-anchor: middle;
    font-weight: 600;
    fill: var(--primary-text-color);
  }
  .chart .hit {
    fill: transparent;
    cursor: pointer;
  }
  .chart-foot {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 4px 12px;
    margin-top: 6px;
    min-height: 1.3em;
    font-size: 0.8rem;
    color: var(--secondary-text-color);
  }
  .chart-detail {
    color: var(--primary-text-color);
  }
  .legend {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .swatch.aborted {
    width: 12px;
    height: 12px;
    border-radius: 3px;
    border: 1px solid var(--mvc-accent);
    background: repeating-linear-gradient(
      45deg,
      var(--mvc-accent) 0 2px,
      color-mix(in srgb, var(--mvc-accent) 15%, transparent) 2px 5px
    );
  }
  .dlg-body h3 {
    margin: 4px 0 -4px;
    font-size: 0.95rem;
    font-weight: 600;
  }
  .runs {
    display: flex;
    flex-direction: column;
  }
  button.run {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    padding: 10px 4px;
    text-align: left;
    border-bottom: 1px solid var(--divider-color, rgba(127, 127, 127, 0.2));
  }
  button.run.on {
    background: color-mix(in srgb, var(--mvc-accent) 10%, transparent);
  }
  button.run ha-icon {
    --mdc-icon-size: 20px;
    margin-top: 1px;
  }
  button.run ha-icon.ok {
    color: var(--success-color, #43a047);
  }
  button.run ha-icon.warn {
    color: var(--warning-color, #ffa000);
  }
  .run-main {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .run-when {
    font-weight: 500;
  }
  .run-what {
    font-size: 0.85rem;
    color: var(--secondary-text-color);
  }
  .segmented.wrap {
    flex-wrap: wrap;
  }
  .segmented.wrap button {
    flex: 1 1 30%;
  }
`;
