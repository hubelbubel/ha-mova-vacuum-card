/**
 * Auswertungen im Reiter „Statistik“: Verlauf je Woche oder Monat (mit Vergleich der Roboter),
 * Räume zuletzt gereinigt und Wochentag × Uhrzeit. Den Zustand (Zeitraum, Kennzahl, Auswahl,
 * geladene Langzeitstatistik) hält `InsightsState`, ein Controller des Panels; gezeichnet wird in
 * dessen Shadow-DOM, damit die Abschnitte wie die übrigen aussehen.
 */
import { css, html, nothing, svg, type ReactiveController, type ReactiveControllerHost } from "lit";
import type { Archive } from "./consumables";
import type { Hass } from "./hass";
import { lang, roomText } from "./i18n";
import {
  METRICS,
  PERIODS,
  SLOTS,
  SLOT_HOURS,
  bucketAverage,
  bucketsFromRuns,
  bucketsFromStatistics,
  chartValue,
  daysAgo,
  gridLevel,
  roomStats,
  statisticsRequest,
  totals,
  weekGrid,
  type Bucket,
  type FullRun,
  type Metric,
  type Period,
  type StatIds,
  type StatsReply,
} from "./insights";
import { pt } from "./panel-i18n";
import { duration, niceMax } from "./stats";

const HOUR = 3600 * 1000;
/** Ab so vielen Tagen ohne Reinigung wird ein Raum hervorgehoben. */
export const ROOM_STALE_DAYS = 7;

export interface InsightRobot {
  vacuum: string;
  name: string;
  ids: StatIds;
}

/** Zeitraum, Kennzahl, Auswahl und die Langzeitstatistik (Wochen und Monate) aller Roboter. */
export class InsightsState implements ReactiveController {
  period: Period = "week";
  metric: Metric = "area";
  /** Angetippte Periode (Index, älteste zuerst). */
  selected?: number;
  /** Angetipptes Feld im Raster: [Wochentag, Zeitfeld]. */
  cell?: [number, number];
  table = false;
  /** undefined: lädt noch; null: keine Langzeitstatistik (Recorder fehlt oder Fehler). */
  replies?: Record<Period, StatsReply> | null;
  private key = "";

  constructor(private readonly host: ReactiveControllerHost) {
    host.addController(this);
  }

  hostConnected(): void {}

  hostDisconnected(): void {
    this.key = "";
  }

  set(changes: Partial<Pick<InsightsState, "period" | "metric" | "selected" | "cell" | "table">>): void {
    Object.assign(this, changes);
    this.host.requestUpdate();
  }

  /** Neu laden, wenn sich die Roboter ändern, eine Reinigung dazukommt (`extra`) oder eine Stunde um ist. */
  watch(hass: Hass, robots: InsightRobot[], extra: string): void {
    const ids = [...new Set(robots.flatMap((r) => METRICS.map((m) => r.ids[m]).filter((id): id is string => !!id)))];
    const key = [...ids, Math.floor(Date.now() / HOUR), extra].join("|");
    if (key === this.key) return;
    this.key = key;
    if (!ids.length || !hass.callWS) {
      this.replies = null;
      return;
    }
    void this.load(hass, ids, key);
  }

  private async load(hass: Hass, ids: string[], key: string): Promise<void> {
    const now = new Date();
    try {
      const [week, month] = await Promise.all(
        (["week", "month"] as const).map((p) => hass.callWS!<StatsReply>(statisticsRequest(ids, now, p))),
      );
      if (key !== this.key) return;
      this.replies = { week, month };
    } catch {
      if (key !== this.key) return;
      this.replies = null;
    }
    this.host.requestUpdate();
  }
}

export interface InsightsInput {
  hass: Hass;
  state: InsightsState;
  /** Alle Roboter (für den Vergleich); der gewählte ist `vacuum`. */
  robots: InsightRobot[];
  vacuum: string;
  /** Läufe des gewählten Roboters aus Archiv und Verlauf. */
  runs: FullRun[];
  archive?: Archive;
  /** In der Integration eingerichtet; sonst gibt es kein Archiv. */
  configured: boolean;
  now: Date;
}

function loc(hass: Hass): string {
  return lang(hass) === "de" ? "de-DE" : "en-GB";
}

function num(hass: Hass, value: number, digits = 0): string {
  return value.toLocaleString(loc(hass), { maximumFractionDigits: digits });
}

/** Wert einer Kennzahl zum Lesen: „142 m²“, „3 h 05 min“, „12“. */
export function metricText(hass: Hass, metric: Metric, value: number): string {
  if (metric === "area") return `${num(hass, value)} m²`;
  if (metric === "minutes") return duration(value);
  return num(hass, value);
}

function runsText(hass: Hass, count: number): string {
  return pt(hass, count === 1 ? "ins_runs_one" : "ins_runs", { count: num(hass, count) });
}

function bucketText(hass: Hass, b: Bucket): string {
  return [metricText(hass, "area", b.area), metricText(hass, "minutes", b.minutes), runsText(hass, b.count)].join(" · ");
}

function dayMonth(hass: Hass, d: Date): string {
  return d.toLocaleDateString(loc(hass), { day: "numeric", month: "numeric" });
}

/** Name einer Periode: „Woche 7.12.–13.12.“ bzw. „Dezember 2026“; kurz „7.12.–13.12.“, „Dez. 2026“. */
export function periodName(hass: Hass, b: Bucket, period: Period, short = false): string {
  const start = new Date(b.start);
  if (period === "month") return start.toLocaleDateString(loc(hass), { month: short ? "short" : "long", year: "numeric" });
  const end = new Date(start.getFullYear(), start.getMonth(), start.getDate() + 6);
  const range = `${dayMonth(hass, start)}–${dayMonth(hass, end)}`;
  return short ? range : pt(hass, "ins_week_of", { range });
}

function axisLabel(hass: Hass, b: Bucket, period: Period): string {
  const d = new Date(b.start);
  return period === "month" ? d.toLocaleDateString(loc(hass), { month: "short" }) : dayMonth(hass, d);
}

/** Wochen bzw. Monate eines Roboters: Langzeitstatistik, sonst die Läufe. */
function bucketsFor(i: InsightsInput, robot: InsightRobot | undefined): { buckets: Bucket[]; source: "statistik" | "archiv" } {
  const { state, now } = i;
  const fromStats = robot ? bucketsFromStatistics(state.replies?.[state.period], robot.ids, now, state.period) : undefined;
  if (fromStats) return { buckets: fromStats, source: "statistik" };
  return { buckets: bucketsFromRuns(i.runs, now, state.period), source: "archiv" };
}

function segmented<T extends string>(label: string, options: [T, string][], value: T, choose: (v: T) => void, data: string) {
  return html`<div class="segmented" role="group" aria-label=${label} data-filter=${data}>
    ${options.map(
      ([key, text]) =>
        html`<button class=${key === value ? "on" : ""} aria-pressed=${key === value} data-value=${key} @click=${() => choose(key)}>
          ${text}
        </button>`,
    )}
  </div>`;
}

/** Enter und Leertaste wirken auf Säulen und Felder wie ein Tippen. */
function keyActivate(fn: () => void) {
  return (e: KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      fn();
    }
  };
}

/** Säulen je Woche oder Monat, gestrichelt der Durchschnitt der abgeschlossenen Perioden. */
function periodChart(i: InsightsInput, buckets: Bucket[]) {
  const { hass, state } = i;
  const { metric, period } = state;
  const W = 320;
  const H = 168;
  const left = 30;
  const right = 4;
  const top = 16;
  const bottom = 20;
  const plotW = W - left - right;
  const plotH = H - top - bottom;
  const values = buckets.map((b) => chartValue(b, metric));
  const avg = bucketAverage(buckets, metric);
  const max = niceMax(Math.max(...values, avg ?? 0));
  const slot = plotW / buckets.length;
  const bw = Math.min(18, Math.max(4, slot - 6));
  const y = (v: number) => top + plotH - (v / max) * plotH;
  const sel = state.selected;
  const digits = metric === "minutes" ? 1 : 0;
  const label = pt(hass, `ins_chart_${metric}_${period}`);
  const bar = (b: Bucket, n: number) => {
    const v = values[n];
    const x = left + n * slot + (slot - bw) / 2;
    const h = v > 0 ? Math.max(2, (v / max) * plotH) : 0;
    const yy = top + plotH - h;
    const rad = Math.min(4, bw / 2, h);
    // Oben gerundet, unten an der Grundlinie gerade.
    const d = h
      ? `M ${x} ${top + plotH} V ${yy + rad} Q ${x} ${yy} ${x + rad} ${yy} H ${x + bw - rad} Q ${x + bw} ${yy} ${x + bw} ${yy + rad} V ${top + plotH} Z`
      : "";
    const pick = () => state.set({ selected: sel === n ? undefined : n });
    // Wochen: jede dritte beschriften (von der laufenden aus), Monate: alle.
    const labelled = period === "month" || (buckets.length - 1 - n) % 3 === 0;
    const cls = [b.current ? "current" : "", sel !== undefined && sel !== n ? "dim" : ""].join(" ");
    return svg`<g class="bar ${cls}" data-bucket=${n}>
      ${d ? svg`<path d=${d}></path>` : nothing}
      ${sel === n ? svg`<text class="value" x=${x + bw / 2} y=${yy - 4}>${num(hass, v, digits)}</text>` : nothing}
      ${labelled ? svg`<text class="xlabel" x=${x + bw / 2} y=${H - 6}>${axisLabel(hass, b, period)}</text>` : nothing}
      <rect class="hit" x=${left + n * slot} y=${top} width=${slot} height=${plotH + bottom}
        tabindex="0" role="button" aria-pressed=${sel === n}
        aria-label=${`${periodName(hass, b, period)}: ${metricText(hass, metric, b[metric])}`}
        @click=${pick} @keydown=${keyActivate(pick)}>
        <title>${periodName(hass, b, period)}: ${bucketText(hass, b)}</title>
      </rect>
    </g>`;
  };
  return html`<figure class="chart periods">
    <figcaption>${label}</figcaption>
    <svg viewBox="0 0 ${W} ${H}" role="img" aria-label=${label}>
      ${[0, max / 2, max].map(
        (v) => svg`<line class="grid" x1=${left} x2=${W - right} y1=${y(v)} y2=${y(v)}></line>
          <text class="axis" x=${left - 6} y=${y(v)}>${num(hass, v, 1)}</text>`,
      )}
      ${buckets.map(bar)}
      ${avg !== undefined
        ? svg`<g class="avg">
            <line x1=${left} x2=${W - right} y1=${y(avg)} y2=${y(avg)}></line>
            <text x=${W - right} y=${y(avg) - 4}>${pt(hass, "ins_avg", { value: num(hass, avg, digits) })}</text>
          </g>`
        : nothing}
    </svg>
  </figure>`;
}

function periodTable(i: InsightsInput, buckets: Bucket[]) {
  const { hass, state } = i;
  return html`<table class="ins-table" data-table="verlauf">
    <thead>
      <tr>
        <th>${pt(hass, state.period === "week" ? "ins_week" : "ins_month")}</th>
        <th>${pt(hass, "ins_metric_area")}</th>
        <th>${pt(hass, "ins_metric_minutes")}</th>
        <th>${pt(hass, "ins_metric_count")}</th>
      </tr>
    </thead>
    <tbody>
      ${[...buckets].reverse().map(
        (b) => html`<tr class=${b.current ? "current" : ""}>
          <td>${periodName(hass, b, state.period, true)}</td>
          <td>${metricText(hass, "area", b.area)}</td>
          <td>${metricText(hass, "minutes", b.minutes)}</td>
          <td>${num(hass, b.count)}</td>
        </tr>`,
      )}
    </tbody>
  </table>`;
}

/** Je Roboter die Summe über den gewählten Zeitraum; der gewählte Roboter farbig, die anderen grau. */
function comparison(i: InsightsInput) {
  const { hass, state, robots, vacuum } = i;
  if (robots.length < 2 || !state.replies) return nothing;
  const rows = robots.map((r) => {
    const b = bucketsFromStatistics(state.replies?.[state.period], r.ids, i.now, state.period);
    return { robot: r, sum: b ? totals(b) : undefined };
  });
  if (!rows.some((r) => r.sum)) return nothing;
  const max = Math.max(0, ...rows.map((r) => (r.sum ? r.sum[state.metric] : 0)));
  return html`<div class="compare" data-part="vergleich">
    <h3>${pt(hass, state.period === "week" ? "ins_compare_weeks" : "ins_compare_months", { count: PERIODS })}</h3>
    ${rows.map(({ robot, sum }) => {
      const v = sum ? sum[state.metric] : 0;
      const others = sum
        ? METRICS.filter((m) => m !== state.metric)
            .map((m) => (m === "count" ? runsText(hass, sum.count) : metricText(hass, m, sum[m])))
            .join(" · ")
        : pt(hass, "ins_compare_none");
      return html`<div class="ins-meter ${robot.vacuum === vacuum ? "mine" : ""}" data-robot=${robot.vacuum}>
        <div class="ins-meter-head">
          <span class="ins-meter-name">${robot.name}</span>
          <span class="ins-meter-value">${sum ? metricText(hass, state.metric, v) : "–"}</span>
        </div>
        <div class="ins-meter-track"><div class="ins-meter-fill" style="width:${max > 0 ? (v / max) * 100 : 0}%"></div></div>
        <div class="ins-meter-sub">${others}</div>
      </div>`;
    })}
  </div>`;
}

function historySection(i: InsightsInput) {
  const { hass, state, robots, vacuum } = i;
  const { buckets, source } = bucketsFor(
    i,
    robots.find((r) => r.vacuum === vacuum),
  );
  const sel = state.selected !== undefined ? buckets[state.selected] : undefined;
  const empty = buckets.every((b) => b.area === 0 && b.minutes === 0 && b.count === 0);
  const loading = state.replies === undefined;
  const filters = html`<div class="filters">
    ${segmented(
      pt(hass, "ins_period"),
      [
        ["week", pt(hass, "ins_weeks")],
        ["month", pt(hass, "ins_months")],
      ],
      state.period,
      (period) => state.set({ period, selected: undefined }),
      "zeitraum",
    )}
    ${segmented(
      pt(hass, "ins_metric"),
      METRICS.map((m) => [m, pt(hass, `ins_metric_${m}`)] as [Metric, string]),
      state.metric,
      (metric) => state.set({ metric }),
      "kennzahl",
    )}
  </div>`;
  let body;
  if (loading) body = html`<p class="group-note">${pt(hass, "ins_loading")}</p>`;
  else if (empty) body = html`<p class="group-note">${pt(hass, "ins_empty")}</p>`;
  else if (state.table) body = periodTable(i, buckets);
  else
    body = html`${periodChart(i, buckets)}
      <div class="chart-foot">
        ${sel
          ? html`<span class="chart-detail"><b>${periodName(hass, sel, state.period)}</b> · ${bucketText(hass, sel)}</span>`
          : html`<span>${pt(hass, "ins_hint")}</span>`}
        <span class="legend"><i class="swatch current"></i>${pt(hass, state.period === "week" ? "ins_current_week" : "ins_current_month")}</span>
      </div>`;
  return html`<section class="group insights" data-group="verlauf">
    <h2><ha-icon icon="mdi:chart-timeline-variant"></ha-icon>${pt(hass, "ins_history")}</h2>
    ${filters} ${body}
    ${loading
      ? nothing
      : html`<div class="ins-foot">
            <span class="source">${pt(hass, source === "statistik" ? "ins_source_stats" : "ins_source_archive")}</span>
            ${empty
              ? nothing
              : html`<button class="pill small" data-action="tabelle" @click=${() => state.set({ table: !state.table })}>
                  <ha-icon icon=${state.table ? "mdi:chart-bar" : "mdi:table"}></ha-icon>${pt(hass, state.table ? "ins_as_chart" : "ins_as_table")}
                </button>`}
          </div>
          ${comparison(i)}`}
  </section>`;
}

function lastText(hass: Hass, last: number | undefined, now: number): string {
  if (last === undefined) return pt(hass, "ins_room_never");
  const days = daysAgo(last, now);
  if (days <= 0) return pt(hass, "ins_today");
  if (days === 1) return pt(hass, "ins_yesterday");
  return pt(hass, "ins_days_ago", { count: days });
}

function roomsSection(i: InsightsInput) {
  const { hass, archive } = i;
  const now = i.now.getTime() / 1000;
  const stats = roomStats(archive, now);
  const withRooms = archive?.laeufe.some((r) => r.raeume?.length);
  const max = Math.max(1, ...stats.map((s) => s.recent));
  const since = archive?.laeufe.length ? new Date(archive.laeufe[0].start * 1000).toLocaleDateString(loc(hass)) : "";
  let body;
  if (!i.configured) body = html`<p class="group-note">${pt(hass, "ins_rooms_no_archive")}</p>`;
  else if (!archive) body = html`<p class="group-note">${pt(hass, "ins_rooms_loading")}</p>`;
  else if (!withRooms || !stats.length) body = html`<p class="group-note">${pt(hass, "ins_rooms_empty")}</p>`;
  else
    body = html`<p class="group-note">${pt(hass, "ins_rooms_note", { date: since })}</p>
      <div class="meters">
        ${stats.map((s) => {
          const stale = s.last === undefined || daysAgo(s.last, now) >= ROOM_STALE_DAYS;
          return html`<div class="ins-meter" data-room=${s.id}>
            <div class="ins-meter-head">
              <span class="ins-meter-name">${roomText(hass, s.name)}</span>
              <span class="ins-meter-value" title=${pt(hass, "ins_rooms_count_title")}>${pt(hass, "ins_times", { count: s.recent })}</span>
            </div>
            <div class="ins-meter-track"><div class="ins-meter-fill" style="width:${(s.recent / max) * 100}%"></div></div>
            <div class="ins-meter-sub ${stale ? "stale" : ""}">
              ${stale ? html`<ha-icon icon="mdi:clock-alert-outline"></ha-icon>` : nothing}${lastText(hass, s.last, now)}
            </div>
          </div>`;
        })}
      </div>`;
  return html`<section class="group insights" data-group="raeume-statistik">
    <h2><ha-icon icon="mdi:floor-plan"></ha-icon>${pt(hass, "ins_rooms")}</h2>
    ${body}
  </section>`;
}

/** Wochentage, Montag zuerst (1.1.2024 war ein Montag). */
function weekdays(hass: Hass, style: "short" | "long"): string[] {
  return Array.from({ length: 7 }, (_, n) => new Date(2024, 0, 1 + n).toLocaleDateString(loc(hass), { weekday: style }));
}

function heatSection(i: InsightsInput) {
  const { hass, state, runs } = i;
  const grid = weekGrid(runs);
  const max = Math.max(...grid.flat());
  const short = weekdays(hass, "short");
  const long = weekdays(hass, "long");
  const W = 320;
  const left = 30;
  const top = 14;
  const cw = (W - left - 2) / SLOTS;
  const ch = 22;
  const H = top + 7 * ch;
  const cell = state.cell;
  const slotText = (s: number) => pt(hass, "ins_slot", { from: s * SLOT_HOURS, to: (s + 1) * SLOT_HOURS });
  const startsText = (v: number) => pt(hass, v === 1 ? "ins_starts_one" : "ins_starts", { count: v });
  const detail = cell ? `${long[cell[0]]}, ${slotText(cell[1])}: ${startsText(grid[cell[0]][cell[1]])}` : undefined;
  const since = runs.length ? new Date(runs[0].start * 1000).toLocaleDateString(loc(hass)) : "";
  const cells = (row: number[], d: number) =>
    row.map((v, s) => {
      const on = !!cell && cell[0] === d && cell[1] === s;
      const pick = () => state.set({ cell: on ? undefined : [d, s] });
      return svg`<rect class="cell lv${gridLevel(v, max)} ${on ? "sel" : ""}" data-cell=${`${d}-${s}`}
        x=${left + s * cw + 1} y=${top + d * ch + 1} width=${cw - 2} height=${ch - 2} rx="3"
        tabindex="0" role="button" aria-pressed=${on} aria-label=${`${long[d]}, ${slotText(s)}: ${startsText(v)}`}
        @click=${pick} @keydown=${keyActivate(pick)}>
        <title>${long[d]}, ${slotText(s)}: ${startsText(v)}</title>
      </rect>`;
    });
  const body = !runs.length
    ? html`<p class="group-note">${pt(hass, "ins_when_empty")}</p>`
    : html`<p class="group-note">${pt(hass, "ins_when_note", { runs: runsText(hass, runs.length), date: since })}</p>
        <figure class="heat">
          <svg viewBox="0 0 ${W} ${H}" role="img" aria-label=${pt(hass, "ins_when")}>
            ${[0, 3, 6, 9].map((s) => svg`<text class="xlabel" x=${left + s * cw + 1} y=${top - 4}>${s * SLOT_HOURS}</text>`)}
            ${grid.map((row, d) => svg`<text class="axis" x=${left - 6} y=${top + d * ch + ch / 2}>${short[d]}</text>${cells(row, d)}`)}
          </svg>
        </figure>
        <div class="chart-foot">
          ${detail ? html`<span class="chart-detail">${detail}</span>` : html`<span>${pt(hass, "ins_hint_cell")}</span>`}
          <span class="legend heat-legend">
            ${pt(hass, "ins_less")} ${[0, 1, 2, 3, 4].map((l) => html`<i class="lv lv${l}"></i>`)} ${pt(hass, "ins_more")}
          </span>
        </div>`;
  return html`<section class="group insights" data-group="uhrzeit">
    <h2><ha-icon icon="mdi:calendar-clock"></ha-icon>${pt(hass, "ins_when")}</h2>
    ${body}
  </section>`;
}

export function insightsSections(i: InsightsInput) {
  return html`${historySection(i)}${roomsSection(i)}${heatSection(i)}`;
}

export const insightsStyles = css`
  .insights .filters {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin: 4px 0 10px;
  }
  .insights .filters .segmented {
    justify-content: flex-start;
  }
  .insights .chart {
    margin: 0;
  }
  .chart.periods .bar.current path {
    opacity: 0.45;
  }
  .chart.periods .bar.dim path {
    opacity: 0.3;
  }
  .chart.periods .bar.current.dim path {
    opacity: 0.18;
  }
  .chart .xlabel,
  .heat .xlabel {
    text-anchor: middle;
    font-size: 9px;
    fill: var(--secondary-text-color);
  }
  .heat .xlabel {
    text-anchor: start;
  }
  .chart .avg line {
    stroke: var(--secondary-text-color);
    stroke-width: 1.5;
    stroke-dasharray: 6 4;
  }
  .chart .avg text {
    text-anchor: end;
    font-size: 9px;
    font-weight: 600;
    fill: var(--secondary-text-color);
  }
  .swatch.current {
    width: 12px;
    height: 12px;
    border-radius: 3px;
    background: color-mix(in srgb, var(--mvc-accent) 45%, transparent);
  }
  .ins-foot {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin: 8px 0 4px;
  }
  .ins-foot .source {
    flex: 1 1 200px;
    font-size: 0.8rem;
    color: var(--secondary-text-color);
  }
  button.pill.small {
    min-height: 32px;
    padding: 0 12px;
    font-size: 0.85rem;
  }
  .pill.small ha-icon {
    --mdc-icon-size: 18px;
  }
  .ins-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.85rem;
    font-variant-numeric: tabular-nums;
  }
  .ins-table th,
  .ins-table td {
    padding: 6px 4px;
    text-align: right;
    border-bottom: 1px solid var(--divider-color, rgba(127, 127, 127, 0.2));
  }
  .ins-table th:first-child,
  .ins-table td:first-child {
    text-align: left;
  }
  .ins-table td {
    white-space: nowrap;
  }
  .ins-table th {
    font-weight: 500;
    color: var(--secondary-text-color);
  }
  .ins-table tr.current td {
    color: var(--secondary-text-color);
  }
  .compare {
    margin-top: 12px;
    padding-top: 10px;
    border-top: 1px solid var(--divider-color, rgba(127, 127, 127, 0.2));
  }
  .compare h3 {
    margin: 0 0 4px;
    font-size: 0.95rem;
    font-weight: 600;
  }
  .meters {
    display: flex;
    flex-direction: column;
    margin-bottom: 6px;
  }
  .ins-meter {
    padding: 8px 0;
  }
  .meters .ins-meter + .ins-meter {
    border-top: 1px solid var(--divider-color, rgba(127, 127, 127, 0.2));
  }
  .ins-meter-head {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 12px;
  }
  .ins-meter-name {
    font-weight: 500;
  }
  .ins-meter-value {
    font-weight: 600;
    white-space: nowrap;
  }
  .ins-meter-track {
    height: 8px;
    margin: 5px 0 4px;
    border-radius: 4px;
    background: var(--mvc-surface);
    overflow: hidden;
  }
  .ins-meter-fill {
    height: 100%;
    border-radius: 4px;
    background: var(--mvc-accent);
  }
  .compare .ins-meter:not(.mine) .ins-meter-fill {
    background: color-mix(in srgb, var(--secondary-text-color) 55%, transparent);
  }
  .ins-meter-sub {
    display: flex;
    align-items: center;
    gap: 4px;
    font-size: 0.8rem;
    color: var(--secondary-text-color);
  }
  .ins-meter-sub.stale {
    color: var(--warning-color, #ffa000);
  }
  .ins-meter-sub ha-icon {
    --mdc-icon-size: 16px;
  }
  .heat {
    margin: 0;
  }
  .heat svg {
    width: 100%;
    height: auto;
    display: block;
  }
  .heat .axis {
    text-anchor: end;
    dominant-baseline: central;
    font-size: 9px;
    fill: var(--secondary-text-color);
  }
  .heat .cell {
    cursor: pointer;
  }
  .heat .cell.sel {
    stroke: var(--primary-text-color);
    stroke-width: 1.5;
  }
  .chart .hit:focus,
  .heat .cell:focus {
    outline: none;
  }
  .chart .hit:focus-visible,
  .heat .cell:focus-visible {
    stroke: var(--primary-text-color);
    stroke-width: 1.5;
  }
  .lv0 {
    fill: var(--mvc-surface);
    background: var(--mvc-surface);
  }
  .lv1 {
    fill: color-mix(in srgb, var(--mvc-accent) 25%, var(--mvp-card, transparent));
    background: color-mix(in srgb, var(--mvc-accent) 25%, var(--mvp-card, transparent));
  }
  .lv2 {
    fill: color-mix(in srgb, var(--mvc-accent) 45%, var(--mvp-card, transparent));
    background: color-mix(in srgb, var(--mvc-accent) 45%, var(--mvp-card, transparent));
  }
  .lv3 {
    fill: color-mix(in srgb, var(--mvc-accent) 70%, var(--mvp-card, transparent));
    background: color-mix(in srgb, var(--mvc-accent) 70%, var(--mvp-card, transparent));
  }
  .lv4 {
    fill: var(--mvc-accent);
    background: var(--mvc-accent);
  }
  .heat-legend i.lv {
    display: inline-block;
    width: 11px;
    height: 11px;
    border-radius: 3px;
  }
`;
