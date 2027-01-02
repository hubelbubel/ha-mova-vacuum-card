/** Statistik eines Roboters: Summen und Durchschnitt (Kacheln), Diagramm und Liste der letzten Reinigungen. */
import { css, html, nothing, svg } from "lit";
import type { Robot } from "./entities";
import { numberOf, stateOf, type Hass } from "./hass";
import { lang, runLabel, t } from "./i18n";
import type { TrackKind } from "./map";
import { averages, duration, niceMax, runs, type Run } from "./stats";

export interface StatsHost {
  hass: Hass;
  robot: Robot;
  /** Im Diagramm angetippte Reinigung (Index in der Liste, älteste zuerst). */
  selectedRun?: number;
  selectRun(index: number | undefined): void;
  /** Was je Reinigung getan wurde (aus dem Archiv der Integration); undefined: kein Archiv, keine Fahrwege. */
  kinds?: Record<string, TrackKind>;
}

/** „Gesaugt“, „Gewischt“ oder beides; undefined, wenn es keine genaue Spur gibt. */
export function kindText(hass: Hass, kind: TrackKind | null | undefined): string | undefined {
  return kind ? t(hass, `done_${kind}`) : undefined;
}

export function when(hass: Hass, start: number, withTime = true): string {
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

/**
 * Verfahren, die nichts sagen: E40 und E30 melden jede Reinigung als `customized_cleaning`, auch wenn
 * „Raumweise Einstellungen“ aus ist (Diagnosen vom 22. und 23.12.2026).
 */
const SILENT_METHODS = new Set(["default_mode", "customized_cleaning"]);

export function runText(hass: Hass, r: Run): string {
  const kind = [r.status, r.method && !SILENT_METHODS.has(r.method) ? r.method : undefined]
    .filter((k): k is string => Boolean(k))
    .map((k) => runLabel(hass, k));
  return [`${r.area} m²`, duration(r.minutes), ...kind].join(" · ");
}

/** Säulen: gereinigte Fläche je Reinigung, älteste links. Abgebrochene schraffiert. */
function chart(host: StatsHost, list: Run[]) {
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

/** Summen des Add-ons und Mittelwerte der letzten Reinigungen als Kacheln. */
export function statsTiles(hass: Hass, robot: Robot) {
  const historyId = robot.ids.cleaning_history;
  const list = runs(historyId ? (hass.states[historyId]?.attributes as Record<string, unknown>) : undefined);
  const avg = averages(list);
  const count = numberOf(hass, robot.ids.cleaning_count);
  const area = numberOf(hass, robot.ids.total_cleaned_area);
  const time = numberOf(hass, robot.ids.total_cleaning_time);
  const firstRaw = stateOf(hass, robot.ids.first_cleaning_date);
  const first = firstRaw && !Number.isNaN(Date.parse(firstRaw)) ? Date.parse(firstRaw) / 1000 : undefined;
  const locale = lang(hass) === "de" ? "de-DE" : "en-GB";
  return html`<div class="stats">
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
  </div>`;
}

/** Diagramm und Liste der letzten Reinigungen aus dem Verlauf des Add-ons. */
export function recentRuns(host: StatsHost) {
  const { hass, robot } = host;
  const historyId = robot.ids.cleaning_history;
  const list = runs(historyId ? (hass.states[historyId]?.attributes as Record<string, unknown>) : undefined);
  if (!list.length) return html`<div class="small-note">${t(hass, "no_history")}</div>`;
  const sel = host.selectedRun !== undefined ? list[host.selectedRun] : undefined;
  return html`<div class="stats">
    ${chart(host, list)}
    ${sel && host.kinds
      ? html`<figure class="run-track">
          <figcaption>${t(hass, "track_title")} · ${when(hass, sel.start)}</figcaption>
          <mova-run-map .hass=${hass} vacuum=${robot.vacuum} .start=${sel.start}></mova-run-map>
        </figure>`
      : nothing}
    <div class="runs">
      ${[...list].reverse().map((r) => {
        const i = list.indexOf(r);
        const kind = kindText(hass, host.kinds?.[String(Math.round(r.start))]);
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
            <span class="run-when">${when(hass, r.start)}${kind ? ` · ${kind}` : nothing}</span>
            <span class="run-what">
              ${runText(hass, r)}${r.completed === false ? ` · ${t(hass, "aborted")}` : ""}
              ${r.blocked
                ? html` · ${r.blocked === 1 ? t(hass, "blocked_one") : t(hass, "blocked_many", { count: r.blocked })}`
                : nothing}
            </span>
          </span>
        </button>`;
      })}
    </div>
  </div>`;
}

export const statsStyles = css`
  .stats {
    display: flex;
    flex-direction: column;
    gap: 12px;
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
  .chart,
  .run-track {
    margin: 0;
  }
  .run-track figcaption {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 0.85rem;
    font-weight: 500;
    margin-bottom: 6px;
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
  h3 {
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
`;
