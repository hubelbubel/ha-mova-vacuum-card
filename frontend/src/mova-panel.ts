/**
 * Seitenleiste „MOVA Cockpit“, Ersatz für die App: Steuerung (derselbe Baustein wie die Karte), Karte
 * (`mova-map-editor`), Pflege
 * (Station und Verbrauchsteile mit Zeichnung und Schätzung), Geräteeinstellungen (Räume, auch
 * „Nicht stören“) und Statistik.
 *
 * Adresse: /mova-cockpit?sauger=vacuum.x&tab=steuerung|karte|pflege|einstellungen|statistik
 */
import { LitElement, css, html, nothing, type PropertyValues, type TemplateResult } from "lit";
import { property, state } from "lit/decorators.js";
import { live } from "lit/directives/live.js";
import {
  STATION_ITEMS,
  consumables,
  mergeRuns,
  stationState,
  usage,
  type Archive,
  type Consumable,
} from "./consumables";
import { lookup, objectId, resolve, robotList, type RobotEntry } from "./entities";
import { UNAVAILABLE, numberOf, stateOf, type Hass, type HassEntity } from "./hass";
import { humanize, lang, partLabel, stationLabel, t, type UiKey } from "./i18n";
import { roboterBild } from "./bilder";
import { tokens, haBridge } from "./design";
import { bauform, leuchte } from "./header";
import { illustration } from "./illustrations";
import { DOMAIN } from "./jobs";
import type { MovaMapEditor } from "./map-editor";
import { METRICS, STAT_SENSORS, allRuns } from "./insights";
import { InsightsState, insightsSections, insightsStyles, type InsightRobot } from "./insights-view";
import { PARTS, stationProblem } from "./maintenance";
import { careLabel, doneLabel, lastLabel, pt, tipOf } from "./panel-i18n";
import { PANEL_PATH, panelPath, tabFrom, type Tab } from "./panel-route";
import { errorText, moveRoom, withOrder, withValue, type RoomField, type RoomsReply } from "./rooms";
import { roomsSection, roomsStyles } from "./rooms-view";
import {
  GROUP_ICONS,
  GROUP_ORDER,
  groupLabel,
  settingEntities,
  settingOption,
  settingText,
  type SettingEntity,
  type SettingGroup,
} from "./settings-catalog";
import { runs } from "./stats";
import { recentRuns, statsStyles, statsTiles } from "./stats-view";
import { VERSION } from "./version";

const TABS: readonly [Tab, string, "tab_control" | "tab_map" | "tab_care" | "tab_settings" | "tab_stats"][] = [
  ["steuerung", "mdi:robot-vacuum", "tab_control"],
  ["karte", "mdi:floor-plan", "tab_map"],
  ["pflege", "mdi:wrench-outline", "tab_care"],
  ["einstellungen", "mdi:tune-variant", "tab_settings"],
  ["statistik", "mdi:chart-bar", "tab_stats"],
];
const STORAGE = "mova-vacuum-panel";
const TIME = /^\d{1,2}:\d{2}(:\d{2})?$/;

function locale(hass: Hass): string {
  return lang(hass) === "de" ? "de-DE" : "en-GB";
}

export class MovaPanel extends LitElement {
  @property({ attribute: false }) hass?: Hass;
  @property({ type: Boolean, reflect: true }) narrow = false;
  @property({ attribute: false }) route?: unknown;
  @property({ attribute: false }) panel?: unknown;

  @state() private _vacuum?: string;
  @state() private _tab: Tab = "steuerung";
  @state() private _archive?: Archive;
  @state() private _archiveFor?: string;
  /** Teil, dessen Zurücksetzen bestätigt werden soll. */
  @state() private _confirm?: string;
  /** Im Diagramm der Statistik angetippte Reinigung. */
  @state() private _selectedRun?: number;
  /** Werte der Schieberegler, solange sie gezogen werden. */
  @state() private _draft: Record<string, number> = {};
  /** Räume mit Einstellungen und Reihenfolge (`mova_cockpit/raeume`) und für welchen Sauger. */
  @state() private _rooms?: RoomsReply;
  @state() private _roomsFor?: string;
  @state() private _roomOpen?: number;
  @state() private _roomsBusy = false;
  @state() private _roomsError?: string;

  private _archiveKey = "";
  private _archiveTimer?: number;
  private _confirmTimer?: number;
  private _roomsKey = "";
  private _roomsTimer?: number;
  /** Wie oft nachgefragt wurde, ob der Roboter eine Änderung übernommen hat. */
  private _roomsPolls = 0;
  /** Auswertungen der Statistik: Zeitraum, Kennzahl, Auswahl, Langzeitstatistik. */
  private _insights = new InsightsState(this);

  connectedCallback(): void {
    super.connectedCallback();
    this._readLocation();
    window.addEventListener("location-changed", this._onLocation);
    window.addEventListener("popstate", this._onLocation);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    window.removeEventListener("location-changed", this._onLocation);
    window.removeEventListener("popstate", this._onLocation);
    clearTimeout(this._archiveTimer);
    clearTimeout(this._confirmTimer);
    clearTimeout(this._roomsTimer);
    this._roomsKey = "";
  }

  private _onLocation = (): void => this._readLocation();

  /** Roboter und Reiter aus der Adresse, sonst wie zuletzt gewählt. */
  private _readLocation(): void {
    if (location.pathname !== PANEL_PATH && !location.pathname.startsWith(`${PANEL_PATH}/`)) return;
    const params = new URLSearchParams(location.search);
    let saved: { sauger?: string; tab?: Tab } = {};
    try {
      saved = JSON.parse(localStorage.getItem(STORAGE) ?? "{}");
    } catch {
      saved = {};
    }
    const tab = tabFrom(params.get("tab") ?? saved.tab);
    if (tab) this._tab = tab;
    const vacuum = params.get("sauger") ?? saved.sauger;
    if (vacuum) this._vacuum = vacuum;
  }

  /** Wechselt Roboter und Reiter; ungespeicherte Änderungen auf der Karte erst nach Rückfrage. */
  private _choose(vacuum: string | undefined, tab: Tab): void {
    const editor = this.renderRoot.querySelector<MovaMapEditor>("mova-map-editor");
    if (editor && (vacuum !== this._vacuum || tab !== this._tab)) editor.leave(() => this._go(vacuum, tab));
    else this._go(vacuum, tab);
  }

  private _go(vacuum: string | undefined, tab: Tab): void {
    if (vacuum !== this._vacuum) {
      this._roomOpen = undefined;
      this._insights.selected = undefined;
      this._insights.cell = undefined;
    }
    this._roomsError = undefined;
    this._vacuum = vacuum;
    this._tab = tab;
    this._confirm = undefined;
    this._selectedRun = undefined;
    try {
      localStorage.setItem(STORAGE, JSON.stringify({ sauger: vacuum, tab }));
    } catch {
      // Ohne Speicher (privater Modus) geht es auch.
    }
    history.replaceState(history.state, "", panelPath(vacuum, tab));
  }

  private _current(hass: Hass): { robots: RobotEntry[]; robot?: RobotEntry } {
    const robots = robotList(hass);
    return { robots, robot: robots.find((r) => r.vacuum === this._vacuum) ?? robots[0] };
  }

  // Archiv

  protected willUpdate(changed: PropertyValues): void {
    if (this.hass && changed.has("hass")) this.toggleAttribute("hell", this.hass.themes?.darkMode === false);
    if (!this.hass || !(changed.has("hass") || changed.has("_vacuum") || changed.has("_tab"))) return;
    const { robot } = this._current(this.hass);
    if (!robot) return;
    const hass = this.hass;
    const p = { vacuum: robot.vacuum, prefix: objectId(robot.vacuum) };
    const history = lookup(hass, p, "sensor", "cleaning_history");
    if (this._tab === "statistik") {
      this._insights.watch(hass, this._insightRobots(hass), history ? (hass.states[history]?.last_updated ?? "") : "");
    }
    if (!robot.configured) return;
    this._watchRooms(hass, robot.vacuum, p);
    // Neu laden, wenn eine Reinigung dazukommt oder ein Teil zurückgesetzt wurde.
    const key = [
      robot.vacuum,
      history ? hass.states[history]?.last_updated : "",
      ...PARTS.map(([, left]) => stateOf(hass, lookup(hass, p, "sensor", left)) ?? ""),
    ].join("|");
    if (key === this._archiveKey) return;
    const first = this._archiveFor !== robot.vacuum;
    this._archiveKey = key;
    clearTimeout(this._archiveTimer);
    this._archiveTimer = window.setTimeout(() => void this._loadArchive(robot.vacuum), first ? 0 : 3000);
  }

  private async _loadArchive(vacuum: string): Promise<void> {
    if (!this.hass?.callWS) return;
    try {
      const archive = await this.hass.callWS<Archive>({ type: `${DOMAIN}/archiv`, sauger: vacuum });
      if (this._current(this.hass).robot?.vacuum !== vacuum) return;
      this._archive = archive;
      this._archiveFor = vacuum;
    } catch {
      if (this._archiveFor === vacuum) this._archive = undefined;
    }
  }

  private _archiveOf(vacuum: string): Archive | undefined {
    return this._archiveFor === vacuum ? this._archive : undefined;
  }

  // Räume (über die API des Add-ons, nur im Reiter Einstellungen)

  private _watchRooms(hass: Hass, vacuum: string, p: { vacuum: string; prefix: string }): void {
    if (this._tab !== "einstellungen") {
      this._roomsKey = "";
      return;
    }
    // Neu laden beim Wechsel des Roboters und wenn „raumweise“ umgeschaltet wurde.
    const custom = stateOf(hass, lookup(hass, p, "switch", "customized_cleaning")) ?? "";
    const key = `${vacuum}|${custom}`;
    if (key === this._roomsKey) return;
    const first = this._roomsFor !== vacuum || !this._roomsKey;
    this._roomsKey = key;
    clearTimeout(this._roomsTimer);
    this._roomsPolls = 0;
    this._roomsTimer = window.setTimeout(() => void this._loadRooms(vacuum), first ? 0 : 1500);
  }

  private async _loadRooms(vacuum: string): Promise<void> {
    if (!this.hass?.callWS) return;
    try {
      const reply = await this.hass.callWS<RoomsReply>({ type: `${DOMAIN}/raeume`, sauger: vacuum });
      if (this._current(this.hass).robot?.vacuum !== vacuum) return;
      this._setRooms(vacuum, reply);
    } catch {
      this._setRooms(vacuum, { verfuegbar: false, grund: "keine_verbindung" });
    }
  }

  /** Antwort übernehmen; solange der Roboter Änderungen noch nicht bestätigt hat, nachfragen. */
  private _setRooms(vacuum: string, reply: RoomsReply): void {
    this._rooms = reply;
    this._roomsFor = vacuum;
    clearTimeout(this._roomsTimer);
    if (!reply.ausstehend?.length) this._roomsPolls = 0;
    else if (this._roomsPolls < 15) {
      this._roomsPolls += 1;
      this._roomsTimer = window.setTimeout(() => void this._loadRooms(vacuum), 4000);
    }
  }

  private _roomsOf(vacuum: string): RoomsReply | undefined {
    return this._roomsFor === vacuum ? this._rooms : undefined;
  }

  /** Änderung senden; `vorher` zeigt das Ergebnis schon an, bis die Antwort kommt. */
  private async _roomsChange(vacuum: string, msg: Record<string, unknown>, vorher?: RoomsReply): Promise<void> {
    if (!this.hass?.callWS || this._roomsBusy) return;
    const before = this._rooms;
    if (vorher) this._rooms = vorher;
    this._roomsBusy = true;
    this._roomsError = undefined;
    try {
      const reply = await this.hass.callWS<RoomsReply>({ ...msg, sauger: vacuum });
      this._roomsPolls = 0;
      this._setRooms(vacuum, reply);
    } catch (err) {
      const e = err as { code?: string; message?: string };
      this._rooms = before;
      this._roomsError = errorText(this.hass, e?.code, e?.message ?? String(err));
    } finally {
      this._roomsBusy = false;
    }
  }

  private _roomsSection(hass: Hass, robot: RobotEntry) {
    const v = robot.vacuum;
    const custom = lookup(hass, { vacuum: v, prefix: objectId(v) }, "switch", "customized_cleaning");
    return roomsSection({
      hass,
      reply: this._roomsOf(v),
      customId: custom,
      open: this._roomOpen,
      busy: this._roomsBusy,
      error: this._roomsError,
      toggleCustom: (on) => {
        if (custom) void this._call("switch", on ? "turn_on" : "turn_off", { entity_id: custom });
      },
      openRoom: (id) => (this._roomOpen = id),
      setValue: (id: number, field: RoomField, value: number) => {
        const reply = this._roomsOf(v);
        if (reply)
          void this._roomsChange(v, { type: `${DOMAIN}/raum_einstellen`, raum: id, [field]: value }, withValue(reply, id, field, value));
      },
      move: (id, delta) => {
        const reply = this._roomsOf(v);
        const ids = reply ? moveRoom(reply.raeume ?? [], id, delta) : undefined;
        if (reply && ids) void this._roomsChange(v, { type: `${DOMAIN}/reihenfolge`, raeume: ids }, withOrder(reply, ids));
      },
      resetOrder: () => void this._roomsChange(v, { type: `${DOMAIN}/reihenfolge`, zuruecksetzen: true }),
    });
  }

  // Dienste

  private async _call(domain: string, service: string, data: Record<string, unknown>): Promise<void> {
    try {
      await this.hass!.callService(domain, service, data);
    } catch (err) {
      const error = (err as { message?: string })?.message ?? String(err);
      this.dispatchEvent(
        new CustomEvent("hass-notification", {
          detail: { message: pt(this.hass, "failed", { error }) },
          bubbles: true,
          composed: true,
        }),
      );
    }
  }

  private _toggleMenu(): void {
    this.dispatchEvent(new CustomEvent("hass-toggle-menu", { bubbles: true, composed: true }));
  }

  // Darstellung

  render() {
    const hass = this.hass;
    if (!hass) return nothing;
    const { robots, robot } = this._current(hass);
    const menu = this.narrow || hass.dockedSidebar === "always_hidden";
    return html`
      <div class="toolbar">
        ${menu
          ? html`<button class="icon" aria-label=${pt(hass, "menu")} title=${pt(hass, "menu")} @click=${this._toggleMenu}>
              <ha-icon icon="mdi:menu"></ha-icon>
            </button>`
          : nothing}
        <div class="main-title">MOVA Cockpit</div>
      </div>
      <div class="content">
        ${robot
          ? html`${robots.length > 1 ? this._robotChips(hass, robots, robot) : nothing}
              <div class="tabs" role="tablist">
                ${TABS.map(
                  ([key, icon, label]) => html`<button
                    role="tab"
                    data-tab=${key}
                    aria-selected=${this._tab === key}
                    class=${this._tab === key ? "on" : ""}
                    @click=${() => this._choose(robot.vacuum, key)}
                  >
                    <ha-icon icon=${icon}></ha-icon><span>${pt(hass, label)}</span>
                  </button>`,
                )}
              </div>
              ${robot.configured ? nothing : html`<div class="note"><ha-icon icon="mdi:information-outline"></ha-icon>${pt(hass, "not_configured")}</div>`}
              ${this._tab === "steuerung" ? this._controlTab(hass, robot) : nothing}
              ${this._tab === "karte"
                ? html`<mova-map-editor
                    .hass=${hass}
                    .vacuum=${robot.vacuum}
                    ?narrow=${this.narrow}
                    @raeume-einstellen=${() => this._choose(robot.vacuum, "einstellungen")}
                  ></mova-map-editor>`
                : nothing}
              ${this._tab === "pflege" ? this._partsTab(hass, robot) : nothing}
              ${this._tab === "einstellungen" ? this._settingsTab(hass, robot) : nothing}
              ${this._tab === "statistik" ? this._statsTab(hass, robot) : nothing}`
          : html`<div class="empty"><ha-icon icon="mdi:robot-vacuum-off"></ha-icon><p>${pt(hass, "no_robot")}</p></div>`}
        ${this._tab === "karte" ? nothing : html`<div class="version">MOVA Cockpit ${VERSION}</div>`}
      </div>
    `;
  }

  private _robotChips(hass: Hass, robots: RobotEntry[], current: RobotEntry) {
    return html`<div class="robots">
      ${robots.map((r) => {
        const s = stateOf(hass, r.vacuum);
        return html`<button
          class="robot ${r.vacuum === current.vacuum ? "on" : ""}"
          data-vacuum=${r.vacuum}
          aria-pressed=${r.vacuum === current.vacuum}
          @click=${() => this._choose(r.vacuum, this._tab)}
        >
          <span class="robot-pic">${roboterBild(bauform(hass, r.vacuum), r.name, leuchte(s))}</span>
          <span class="robot-name">${r.name}</span>
          ${s === "cleaning" || s === "returning" ? html`<span class="dot active"></span>` : nothing}
        </button>`;
      })}
    </div>`;
  }

  // Steuerung: derselbe Baustein wie die Karte, breit mit Karte links

  private _controlTab(hass: Hass, robot: RobotEntry) {
    return html`<div class="surface steuerung">
      <mova-control .hass=${hass} .vacuum=${robot.vacuum} mode="seite"></mova-control>
    </div>`;
  }

  // Pflege: Station und Verbrauchsteile

  private _partsTab(hass: Hass, robot: RobotEntry) {
    const p = { vacuum: robot.vacuum, prefix: objectId(robot.vacuum) };
    const archive = this._archiveOf(robot.vacuum);
    const historyId = lookup(hass, p, "sensor", "cleaning_history");
    const history = runs(historyId ? (hass.states[historyId]?.attributes as Record<string, unknown>) : undefined);
    const now = Date.now() / 1000;
    const use = usage(mergeRuns(archive?.laeufe ?? [], history), now);
    const items = consumables(hass, p, use?.perDay, archive?.wechsel ?? {}, now);
    const due = items.filter((i) => i.level === "due").length;
    const soon = items.filter((i) => i.level === "soon").length;
    const station = STATION_ITEMS.filter(([sensor]) => lookup(hass, p, "sensor", sensor));
    return html`
      <div class="summary">
        ${due ? html`<span class="badge due">${pt(hass, "summary_due", { count: due })}</span>` : nothing}
        ${soon ? html`<span class="badge soon">${pt(hass, "summary_soon", { count: soon })}</span>` : nothing}
        ${!due && !soon && items.length ? html`<span class="badge ok">${pt(hass, "summary_ok")}</span>` : nothing}
        <span class="basis">
          ${use
            ? pt(hass, "estimate", { count: use.count, days: use.days, minutes: Math.round(use.perDay) })
            : pt(hass, "estimate_missing")}
        </span>
      </div>
      ${station.length
        ? html`<h2 class="section">${pt(hass, "station")}</h2>
            <div class="station-grid">
              ${station.map(([sensor, key]) => {
                const value = stationState(hass, p, sensor);
                const label = t(hass, sensor as UiKey);
                return html`<div class="station-item ${stationProblem(value) ? "warn" : ""}" data-sensor=${sensor}>
                  <div class="pic small">${illustration(key, label)}</div>
                  <div>
                    <div class="station-name">${label}</div>
                    <div class="station-value">${value === undefined ? "–" : stationLabel(hass, value)}</div>
                  </div>
                </div>`;
              })}
            </div>`
        : nothing}
      ${this._stationActions(hass, p)}
      <h2 class="section">${pt(hass, "parts")}</h2>
      <div class="parts-grid">${items.map((c) => this._partCard(hass, c))}</div>
      <div class="foot">
        ${items.some((c) => !c.reset) ? html`<p>${pt(hass, "reset_missing")}</p>` : nothing}
        <p>${pt(hass, "tips_note")}</p>
      </div>
    `;
  }

  /** Mopps waschen, trocknen, absaugen, Waschbrett reinigen; Restzeit beim Trocknen. */
  private _stationActions(hass: Hass, p: { vacuum: string; prefix: string }) {
    const buttons = (
      [
        ["self_clean", "mdi:water-sync", "wash"],
        ["manual_drying", "mdi:weather-windy", "dry"],
        ["start_auto_empty", "mdi:delete-restore", "empty"],
        // Stationsreinigung des Add-ons (4/4 „5,1“): reinigt Waschbrett und Wanne der Station
        ["base_station_cleaning", "mdi:spray", "clean_washboard"],
      ] as const
    )
      .map(([suffix, icon, label]) => [lookup(hass, p, "button", suffix), icon, label] as const)
      .filter(([id]) => id);
    const base = stateOf(hass, lookup(hass, p, "sensor", "self_wash_base_status"));
    const dryingLeft = numberOf(hass, lookup(hass, p, "sensor", "drying_left"));
    const dryingProgress = numberOf(hass, lookup(hass, p, "sensor", "drying_progress"));
    if (!buttons.length && !base) return nothing;
    return html`<div class="station-actions">
      ${base
        ? html`<div class="station-base">
            <span>${t(hass, "self_wash_base_status")}: <b>${stationLabel(hass, base)}</b></span>
            ${base === "drying" && dryingLeft !== undefined
              ? html`<span>${t(hass, "drying_now", { minutes: dryingLeft })}</span>
                  <div class="meter"><div style="width: ${Math.min(100, dryingProgress ?? 0)}%"></div></div>`
              : nothing}
          </div>`
        : nothing}
      <div class="pills" aria-label=${pt(hass, "station_actions")}>
        ${buttons.map(
          ([id, icon, label]) => html`<button
            class="pill"
            data-button=${id}
            ?disabled=${hass.states[id!]?.state === "unavailable"}
            @click=${() => this._call("button", "press", { entity_id: id })}
          >
            <ha-icon icon=${icon}></ha-icon>${t(hass, label)}
          </button>`,
        )}
      </div>
    </div>`;
  }

  private _partCard(hass: Hass, c: Consumable) {
    const name = partLabel(hass, c.part);
    const loc = locale(hass);
    const percent = Math.min(100, Math.max(0, c.percent ?? 0));
    const confirming = this._confirm === c.part;
    const dateText = (d: Date) =>
      d.toLocaleDateString(loc, {
        day: "numeric",
        month: "short",
        year: d.getFullYear() !== new Date().getFullYear() ? "numeric" : undefined,
      });
    return html`<article class="part ${c.level}" data-part=${c.part}>
      <div class="pic-col">
        <div class="pic">${illustration(c.part, name)}</div>
        <span class="care ${c.care}">${careLabel(hass, c.care)}</span>
      </div>
      <div class="part-info">
        <h3>${name}</h3>
        <div class="part-value">
          <span class="percent">${c.percent === undefined ? "–" : `${c.percent} %`}</span>
          ${c.level !== "ok" ? html`<span class="tag">${pt(hass, c.level)}</span>` : nothing}
          ${c.hours !== undefined ? html`<span class="hours">${pt(hass, "hours_left", { hours: c.hours })}</span>` : nothing}
        </div>
        <div class="meter"><div style="width: ${percent}%"></div></div>
        ${c.level !== "due" && c.due
          ? html`<div class="meta"><ha-icon icon="mdi:calendar-clock"></ha-icon>${pt(hass, "due_at", { date: dateText(c.due) })}</div>`
          : nothing}
        ${c.last
          ? html`<div class="meta"><ha-icon icon="mdi:history"></ha-icon>${lastLabel(hass, c.care, dateText(c.last))}</div>`
          : nothing}
        <p class="tip">${tipOf(hass, c.part)}</p>
        ${c.reset
          ? html`<button
              class="reset ${confirming ? "confirm" : ""}"
              @click=${() => {
                clearTimeout(this._confirmTimer);
                if (confirming) {
                  this._confirm = undefined;
                  void this._call("button", "press", { entity_id: c.reset });
                } else {
                  this._confirm = c.part;
                  this._confirmTimer = window.setTimeout(() => (this._confirm = undefined), 5000);
                }
              }}
            >
              <ha-icon icon=${confirming ? "mdi:check" : "mdi:restore"}></ha-icon>
              ${confirming ? pt(hass, "confirm") : doneLabel(hass, c.care)}
            </button>`
          : nothing}
      </div>
    </article>`;
  }

  // Einstellungen

  private _settingsTab(hass: Hass, robot: RobotEntry) {
    // „Raumweise Einstellungen“ steht bei den Räumen.
    const list = settingEntities(hass, robot.vacuum).filter((s) => s.suffix !== "customized_cleaning");
    if (!list.length)
      return html`<div class="note">${pt(hass, "no_settings")}</div>
        ${robot.configured ? html`<div class="settings-grid">${this._roomsSection(hass, robot)}</div>` : nothing}`;
    const groups = GROUP_ORDER.map((g) => [g, list.filter((s) => s.group === g)] as const).filter(([, l]) => l.length);
    return html`<p class="lead">${pt(hass, "settings_note")}</p>
      <div class="settings-grid">
        ${robot.configured ? this._roomsSection(hass, robot) : nothing}
        ${groups.map(
          ([group, items]) => html`<section class="group" data-group=${group}>
            <h2><ha-icon icon=${GROUP_ICONS[group]}></ha-icon>${groupLabel(hass, group)}</h2>
            ${this._rows(hass, group, items)}
          </section>`,
        )}
      </div>`;
  }

  private _rows(hass: Hass, group: SettingGroup, items: readonly SettingEntity[]) {
    const bySuffix = new Map(items.map((s) => [s.suffix, s]));
    const skip = new Set<string>();
    const out: TemplateResult[] = [];
    for (const s of items) {
      if (skip.has(s.suffix)) continue;
      const base = /^(.*)_start$/.exec(s.suffix)?.[1];
      const end = base ? bySuffix.get(`${base}_end`) : undefined;
      if (end) {
        skip.add(end.suffix);
        out.push(this._periodRow(hass, s, end));
      } else out.push(this._row(hass, s));
    }
    if (group === "nicht_stoeren") out.push(html`<p class="group-note">${pt(hass, "dnd_note")}</p>`);
    return out;
  }

  private _row(hass: Hass, s: SettingEntity) {
    const entity = hass.states[s.entityId];
    const fallback = hass.entities?.[s.entityId]?.name ?? humanize(s.suffix);
    const { name, help } = settingText(hass, s.suffix, fallback);
    const off = !entity || UNAVAILABLE.has(entity.state);
    const wide = s.domain === "number";
    return html`<div class="row ${wide ? "wide" : ""} ${off ? "off" : ""}" data-entity=${s.entityId}>
      <div class="label">
        <div class="name">${name}</div>
        ${help ? html`<div class="help">${help}</div>` : nothing}
        ${off ? html`<div class="help warn">${pt(hass, "unavailable")}</div>` : nothing}
      </div>
      <div class="control">${entity ? this._control(hass, s, entity, off, name) : nothing}</div>
    </div>`;
  }

  private _periodRow(hass: Hass, start: SettingEntity, end: SettingEntity) {
    const a = hass.states[start.entityId];
    const b = hass.states[end.entityId];
    const off = !a || !b || UNAVAILABLE.has(a.state) || UNAVAILABLE.has(b.state);
    return html`<div class="row period ${off ? "off" : ""}" data-entity=${start.entityId}>
      <div class="label">
        <div class="name">${pt(hass, "period")}</div>
        ${off ? html`<div class="help warn">${pt(hass, "unavailable")}</div>` : nothing}
      </div>
      <div class="control times">
        ${a ? this._time(start, a, off, pt(hass, "from")) : nothing}
        <span class="dash">–</span>
        ${b ? this._time(end, b, off, pt(hass, "to")) : nothing}
      </div>
    </div>`;
  }

  private _control(hass: Hass, s: SettingEntity, entity: HassEntity, off: boolean, name: string) {
    const id = s.entityId;
    switch (s.domain) {
      case "switch": {
        const on = entity.state === "on";
        return html`<button
          class="switch ${on ? "on" : ""}"
          role="switch"
          aria-checked=${on}
          aria-label=${name}
          ?disabled=${off}
          @click=${() => this._call("switch", on ? "turn_off" : "turn_on", { entity_id: id })}
        >
          <span></span>
        </button>`;
      }
      case "select": {
        const options = (entity.attributes.options as string[] | undefined) ?? [];
        const labels = options.map((o) => settingOption(hass, s.suffix, o));
        if (options.length <= 3 && labels.join("").length <= 16) {
          return html`<div class="segmented">
            ${options.map(
              (o, i) => html`<button
                class=${entity.state === o ? "on" : ""}
                aria-pressed=${entity.state === o}
                ?disabled=${off}
                @click=${() => this._call("select", "select_option", { entity_id: id, option: o })}
              >
                ${labels[i]}
              </button>`,
            )}
          </div>`;
        }
        return html`<select
          aria-label=${name}
          ?disabled=${off}
          .value=${live(entity.state)}
          @change=${(e: Event) =>
            this._call("select", "select_option", { entity_id: id, option: (e.target as HTMLSelectElement).value })}
        >
          ${options.map((o, i) => html`<option value=${o} ?selected=${entity.state === o}>${labels[i]}</option>`)}
        </select>`;
      }
      case "number": {
        const a = entity.attributes;
        const min = Number(a.min ?? 0);
        const max = Number(a.max ?? 100);
        const step = Number(a.step ?? 1);
        const value = this._draft[id] ?? numberOf(hass, id) ?? min;
        const unit = a.unit_of_measurement ? ` ${a.unit_of_measurement}` : "";
        return html`<div class="slider">
          <input
            type="range"
            aria-label=${name}
            min=${min}
            max=${max}
            step=${step}
            .value=${live(String(value))}
            ?disabled=${off}
            @input=${(e: Event) => (this._draft = { ...this._draft, [id]: Number((e.target as HTMLInputElement).value) })}
            @change=${async (e: Event) => {
              await this._call("number", "set_value", { entity_id: id, value: Number((e.target as HTMLInputElement).value) });
              const { [id]: _done, ...rest } = this._draft;
              this._draft = rest;
            }}
          />
          <span class="slider-value">${value.toLocaleString(locale(hass))}${unit}</span>
        </div>`;
      }
      case "text":
      case "time":
        if (s.domain === "time" || TIME.test(entity.state) || /_(start|end)$/.test(s.suffix)) return this._time(s, entity, off, name);
        return html`<input
          type="text"
          aria-label=${name}
          .value=${live(entity.state)}
          ?disabled=${off}
          @change=${(e: Event) => this._call("text", "set_value", { entity_id: id, value: (e.target as HTMLInputElement).value })}
        />`;
      default:
        return html`<span>${entity.state}</span>`;
    }
  }

  private _time(s: SettingEntity, entity: HassEntity, off: boolean, label: string) {
    const value = TIME.test(entity.state) ? entity.state.padStart(5, "0").slice(0, 5) : "";
    return html`<input
      type="time"
      aria-label=${label}
      .value=${live(value)}
      ?disabled=${off}
      @change=${(e: Event) => {
        const v = (e.target as HTMLInputElement).value;
        if (!TIME.test(v)) return;
        if (s.domain === "time") void this._call("time", "set_value", { entity_id: s.entityId, time: `${v.slice(0, 5)}:00` });
        else void this._call("text", "set_value", { entity_id: s.entityId, value: v.slice(0, 5) });
      }}
    />`;
  }

  // Statistik: Summen, Auswertungen (Wochen und Monate, Räume, Uhrzeit), letzte Reinigungen, Archiv

  /** Alle Roboter mit den Sensoren für Fläche, Zeit und Anzahl (Statistik-IDs der Langzeitstatistik). */
  private _insightRobots(hass: Hass): InsightRobot[] {
    return robotList(hass).map((r) => {
      const p = { vacuum: r.vacuum, prefix: objectId(r.vacuum) };
      return {
        vacuum: r.vacuum,
        name: r.name,
        ids: Object.fromEntries(METRICS.map((m) => [m, lookup(hass, p, "sensor", STAT_SENSORS[m])])),
      };
    });
  }

  private _statsTab(hass: Hass, robot: RobotEntry) {
    const loc = locale(hass);
    const archive = this._archiveOf(robot.vacuum);
    const oldest = archive?.laeufe.length ? new Date(archive.laeufe[0].start * 1000) : undefined;
    const resolved = resolve(hass, robot.vacuum);
    const historyId = resolved.ids.cleaning_history;
    const history = runs(historyId ? (hass.states[historyId]?.attributes as Record<string, unknown>) : undefined);
    return html`<div class="surface stats-box">${statsTiles(hass, resolved)}</div>
      <div class="settings-grid stats-grid">
        ${insightsSections({
          hass,
          state: this._insights,
          robots: this._insightRobots(hass),
          vacuum: robot.vacuum,
          runs: allRuns(archive?.laeufe ?? [], history),
          archive,
          configured: robot.configured,
          now: new Date(),
        })}
        <section class="group" data-group="letzte" @mova-track=${(e: CustomEvent<{ start: number }>) => {
          const key = String(Math.round(e.detail.start));
          if (archive && !archive.wege?.some((s) => String(Math.round(s)) === key)) void this._loadArchive(robot.vacuum);
        }}>
          <h2><ha-icon icon="mdi:history"></ha-icon>${t(hass, "recent")}</h2>
          ${recentRuns({
            hass,
            robot: resolved,
            selectedRun: this._selectedRun,
            selectRun: (i) => (this._selectedRun = i),
            kinds: archive ? (archive.wege_art ?? {}) : undefined,
          })}
        </section>
        ${robot.configured
          ? html`<section class="group archive" data-group="archiv">
              <h2><ha-icon icon="mdi:archive-outline"></ha-icon>${pt(hass, "archive")}</h2>
              <p>
                ${archive && oldest
                  ? pt(hass, "archive_count", { count: archive.laeufe.length.toLocaleString(loc), date: oldest.toLocaleDateString(loc) })
                  : pt(hass, "archive_empty")}
              </p>
            </section>`
          : nothing}
      </div>`;
  }

  static styles = [
    tokens,
    haBridge,
    statsStyles,
    insightsStyles,
    roomsStyles,
    css`
    /* Gescrollt wird das Dokument (das Frontend gibt Panels keine feste Höhe); die Kopfzeile klebt oben. */
    :host {
      display: block;
      min-height: 100vh;
      background: var(--primary-background-color);
      color: var(--primary-text-color);
      --mvp-accent: var(--primary-color, #03a9f4);
      --mvp-card: var(--ds-surface);
      --mvp-radius: var(--ds-radius-l);
      --mvp-border: 1px solid var(--ds-line);
      --mvp-line: color-mix(in srgb, var(--primary-text-color) 45%, transparent);
      --mvp-fill: var(--ds-surface-2);
      --mvp-due: var(--error-color, #db4437);
      --mvp-soon: var(--warning-color, #ffa000);
      --mvp-ok: var(--success-color, #43a047);
      /* Für die Statistik (gemeinsam mit der Karte). */
    }
    button {
      font: inherit;
      color: inherit;
      cursor: pointer;
      border: none;
      background: none;
      -webkit-tap-highlight-color: transparent;
    }
    button:disabled {
      cursor: default;
      opacity: 0.45;
    }
    button:focus-visible,
    select:focus-visible,
    input:focus-visible {
      outline: 2px solid var(--mvp-accent);
      outline-offset: 2px;
    }
    ha-icon {
      --mdc-icon-size: 20px;
      flex: none;
    }
    /* Home Assistant rückt das Panel um die Statusleiste des Handys ein (--oben). Der Kopf reicht bis unter sie,
       sonst schöbe er sich beim Scrollen hinter Uhr und Notch. */
    .toolbar {
      --oben: var(--safe-area-inset-top, 0px);
      position: sticky;
      top: 0;
      z-index: 2;
      display: flex;
      align-items: center;
      gap: 8px;
      height: calc(var(--header-height, 56px) + var(--oben));
      margin-top: calc(-1 * var(--oben));
      padding: var(--oben) 12px 0;
      box-sizing: border-box;
      background: var(--ds-glass);
      -webkit-backdrop-filter: var(--ds-blur);
      backdrop-filter: var(--ds-blur);
      color: var(--ds-text);
    }
    .toolbar .icon {
      display: grid;
      place-items: center;
      width: 40px;
      height: 40px;
      border-radius: 50%;
    }
    .toolbar ha-icon {
      --mdc-icon-size: 24px;
    }
    .main-title {
      font-size: 20px;
      font-weight: 600;
      letter-spacing: -0.01em;
      margin-left: 12px;
    }
    :host([narrow]) .main-title {
      margin-left: 4px;
    }
    .content {
      max-width: 1200px;
      margin: 0 auto;
      padding: 16px 16px 32px;
      box-sizing: border-box;
    }
    :host([narrow]) .content {
      padding: 12px 12px 32px;
    }
    .robots {
      display: flex;
      gap: 8px;
      margin-bottom: 12px;
      overflow-x: auto;
      scrollbar-width: none;
    }
    .robot {
      display: inline-flex;
      align-items: center;
      flex: 0 1 auto;
      min-width: 0;
      gap: 8px;
      min-height: 48px;
      padding: 0 18px 0 8px;
      border-radius: var(--ds-pill);
      background: var(--ds-surface);
      border: 1px solid var(--ds-line);
      transition: background 0.2s var(--ds-ease), color 0.2s;
    }
    .robot.on {
      background: var(--ds-gold);
      border-color: var(--ds-gold);
      color: var(--ds-on-gold);
    }
    .robot-pic {
      width: 36px;
      height: 28px;
      display: grid;
      place-items: center;
      flex: none;
    }
    .robot-pic svg {
      width: 100%;
      height: auto;
      display: block;
    }
    .robot-name {
      font-weight: 600;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    :host([narrow]) .robot {
      gap: 4px;
      padding: 0 12px 0 4px;
      font-size: 0.9rem;
    }
    .dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: currentColor;
    }
    /* Reiter: Leiste mit goldener Pille; schmal schwebt sie als Glasleiste unten */
    .tabs {
      display: flex;
      gap: 4px;
      padding: 4px;
      margin-bottom: 16px;
      width: fit-content;
      max-width: 100%;
      box-sizing: border-box;
      border-radius: var(--ds-pill);
      background: var(--ds-surface);
      border: 1px solid var(--ds-line);
      overflow-x: auto;
      scrollbar-width: none;
    }
    .tabs button {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      min-height: 40px;
      padding: 0 16px;
      border-radius: var(--ds-pill);
      color: var(--ds-text-2);
      font-weight: 600;
      white-space: nowrap;
      transition: background 0.25s var(--ds-ease), color 0.2s;
    }
    .tabs button.on {
      background: var(--ds-gold);
      color: var(--ds-on-gold);
    }
    :host([narrow]) .tabs {
      position: fixed;
      z-index: 3;
      left: 12px;
      right: 12px;
      /* Den sicheren Rand unten hält die App von Home Assistant schon frei. */
      bottom: 12px;
      width: auto;
      margin: 0;
      justify-content: space-between;
      padding: 6px;
      background: var(--ds-glass);
      -webkit-backdrop-filter: var(--ds-blur);
      backdrop-filter: var(--ds-blur);
      box-shadow: var(--ds-shadow);
    }
    :host([narrow]) .tabs button {
      flex: 1 1 0;
      justify-content: center;
      min-width: 0;
      min-height: 48px;
      padding: 0 8px;
      font-size: 0.85rem;
      gap: 6px;
    }
    /* Schmal zeigt nur der gewählte Reiter seinen Namen, die anderen nur das Symbol */
    :host([narrow]) .tabs button:not(.on) span {
      display: none;
    }
    :host([narrow]) .tabs button.on {
      flex: 2.2 1 0;
    }
    :host([narrow]) .content {
      padding-bottom: 96px;
    }
    .note {
      display: flex;
      gap: 10px;
      align-items: flex-start;
      padding: 12px 14px;
      margin-bottom: 16px;
      border-radius: var(--mvp-radius);
      background: color-mix(in srgb, var(--mvp-accent) 10%, var(--mvp-card));
      line-height: 1.4;
    }
    .note ha-icon {
      color: var(--ds-gold-text, var(--mvp-accent));
    }
    .empty {
      text-align: center;
      padding: 48px 16px;
      color: var(--secondary-text-color);
    }
    .empty ha-icon {
      --mdc-icon-size: 48px;
    }
    .summary {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px 10px;
      margin-bottom: 8px;
    }
    .badge {
      padding: 4px 12px;
      border-radius: 14px;
      font-weight: 600;
      font-size: 0.9rem;
    }
    .badge.due {
      background: color-mix(in srgb, var(--mvp-due) 16%, var(--mvp-card));
      color: var(--mvp-due);
    }
    .badge.soon {
      background: color-mix(in srgb, var(--mvp-soon) 18%, var(--mvp-card));
      color: color-mix(in srgb, var(--mvp-soon) 75%, var(--primary-text-color));
    }
    .badge.ok {
      background: color-mix(in srgb, var(--mvp-ok) 16%, var(--mvp-card));
      color: var(--mvp-ok);
    }
    .basis {
      color: var(--secondary-text-color);
      font-size: 0.9rem;
      flex: 1 1 260px;
    }
    h2.section {
      font-size: 1.15rem;
      font-weight: 600;
      margin: 24px 0 12px;
      color: var(--ds-text);
      letter-spacing: -0.01em;
    }
    .station-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
      gap: 10px;
    }
    .station-item {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 8px;
      padding: 10px;
      border-radius: var(--mvp-radius);
      border: var(--mvp-border);
      background: var(--mvp-card);
      --hi: var(--mvp-accent);
    }
    .station-item.warn {
      --hi: var(--mvp-soon);
      border-color: var(--mvp-soon);
    }
    .station-name {
      font-weight: 500;
    }
    .station-value {
      color: var(--secondary-text-color);
      font-size: 0.9rem;
    }
    .station-item.warn .station-value {
      color: color-mix(in srgb, var(--mvp-soon) 75%, var(--primary-text-color));
      font-weight: 600;
    }
    .parts-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(330px, 1fr));
      gap: 12px;
    }
    .part {
      display: flex;
      gap: 14px;
      padding: 14px;
      border-radius: var(--mvp-radius);
      border: var(--mvp-border);
      background: var(--mvp-card);
      box-shadow: var(--ha-card-box-shadow, none);
      --hi: var(--mvp-accent);
    }
    .part.soon {
      --hi: var(--mvp-soon);
    }
    .part.due {
      --hi: var(--mvp-due);
      border-color: color-mix(in srgb, var(--mvp-due) 60%, transparent);
    }
    .pic {
      flex: none;
      width: 96px;
      height: 96px;
      padding: 6px;
      box-sizing: border-box;
      border-radius: 12px;
      background: color-mix(in srgb, var(--primary-text-color) 4%, var(--mvp-card));
    }
    .pic.small {
      width: 64px;
      height: 64px;
      padding: 4px;
    }
    .pic-col {
      flex: none;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
    }
    .illustration {
      width: 100%;
      height: 100%;
      display: block;
    }
    .illustration .body {
      fill: var(--mvp-fill);
      stroke: var(--mvp-line);
      stroke-width: 1.5;
    }
    .illustration .front {
      fill: var(--mvp-line);
    }
    .illustration .piece {
      fill: color-mix(in srgb, var(--primary-text-color) 14%, var(--mvp-card));
      stroke: var(--mvp-line);
      stroke-width: 1.2;
      opacity: 0.75;
    }
    .illustration .piece .inner {
      fill: var(--mvp-fill);
    }
    .illustration .piece.hi {
      fill: color-mix(in srgb, var(--hi) 55%, var(--mvp-card));
      stroke: var(--hi);
      stroke-width: 2;
      opacity: 1;
    }
    .illustration .ring {
      fill: none;
      stroke: var(--hi);
      stroke-width: 2;
      stroke-dasharray: 5 4;
      opacity: 0.7;
    }
    .part-info {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .part-info h3 {
      margin: 0;
      font-size: 1.05rem;
      font-weight: 600;
      line-height: 1.3;
      overflow-wrap: anywhere;
      hyphens: auto;
    }
    .care {
      font-size: 0.75rem;
      font-weight: 600;
      padding: 2px 8px;
      border-radius: 10px;
      background: var(--mvp-fill);
      color: var(--secondary-text-color);
    }
    .part-value {
      display: flex;
      align-items: baseline;
      flex-wrap: wrap;
      gap: 4px 10px;
    }
    .percent {
      font-size: 1.4rem;
      font-weight: 600;
      color: var(--hi);
    }
    .part.ok .percent {
      color: var(--primary-text-color);
    }
    .tag {
      font-size: 0.8rem;
      font-weight: 600;
      color: var(--hi);
    }
    .hours {
      color: var(--secondary-text-color);
      font-size: 0.9rem;
    }
    .meter {
      height: 6px;
      border-radius: 3px;
      background: var(--mvp-fill);
      overflow: hidden;
    }
    .meter > div {
      height: 100%;
      border-radius: 3px;
      background: var(--hi);
    }
    .meta {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 0.9rem;
      color: var(--secondary-text-color);
    }
    .meta ha-icon {
      --mdc-icon-size: 16px;
    }
    .tip {
      margin: 2px 0 0;
      font-size: 0.85rem;
      line-height: 1.4;
      color: var(--secondary-text-color);
    }
    .reset {
      align-self: flex-start;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      margin-top: 2px;
      padding: 6px 12px 6px 10px;
      border-radius: 18px;
      border: 1px solid var(--divider-color, #e0e0e0);
      font-weight: 500;
      font-size: 0.9rem;
    }
    .reset ha-icon {
      --mdc-icon-size: 18px;
    }
    .reset.confirm {
      background: var(--mvp-accent);
      border-color: var(--mvp-accent);
      color: var(--text-primary-color, #fff);
    }
    .foot {
      margin-top: 16px;
      font-size: 0.85rem;
      color: var(--secondary-text-color);
    }
    .foot p {
      margin: 4px 0;
    }
    .lead {
      margin: 0 0 12px;
      color: var(--secondary-text-color);
    }
    .settings-grid {
      columns: 2 340px;
      column-gap: 12px;
    }
    .group {
      break-inside: avoid;
      display: block;
      margin-bottom: 12px;
      padding: 4px 16px 8px;
      border-radius: var(--mvp-radius);
      border: var(--mvp-border);
      background: var(--mvp-card);
      box-shadow: var(--ha-card-box-shadow, none);
    }
    .group h2 {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 1.05rem;
      font-weight: 600;
      margin: 12px 0 4px;
    }
    .group h2 ha-icon {
      color: var(--ds-gold-text, var(--mvp-accent));
    }
    .row {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 10px 0;
      border-top: 1px solid var(--divider-color, #e0e0e0);
    }
    .group h2 + .row {
      border-top: none;
    }
    .row.wide {
      flex-wrap: wrap;
    }
    .row.wide .control {
      flex: 1 1 100%;
      max-width: none;
    }
    .row.period {
      flex-wrap: wrap;
    }
    .row.period .label {
      flex: 1 0 auto;
    }
    .row.period .control {
      max-width: none;
      margin-left: auto;
    }
    .label {
      flex: 1;
      min-width: 0;
    }
    .name {
      font-weight: 500;
    }
    .help {
      font-size: 0.85rem;
      color: var(--secondary-text-color);
      line-height: 1.35;
      margin-top: 2px;
    }
    .help.warn {
      color: var(--mvp-soon);
    }
    .control {
      flex: none;
      max-width: 60%;
    }
    .group-note {
      margin: 4px 0 8px;
      font-size: 0.85rem;
      color: var(--secondary-text-color);
      line-height: 1.4;
    }
    .switch {
      position: relative;
      width: 44px;
      height: 26px;
      border-radius: 13px;
      background: color-mix(in srgb, var(--primary-text-color) 25%, var(--mvp-card));
      transition: background 0.15s;
    }
    .switch span {
      position: absolute;
      top: 3px;
      left: 3px;
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background: #fff;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
      transition: transform 0.15s;
    }
    .switch.on {
      background: var(--mvp-accent);
    }
    .switch.on span {
      transform: translateX(18px);
    }
    .segmented {
      display: inline-flex;
      flex-wrap: wrap;
      justify-content: flex-end;
      gap: 2px;
      padding: 2px;
      border-radius: 18px;
      background: var(--mvp-fill);
    }
    .segmented button {
      padding: 6px 12px;
      border-radius: 16px;
      font-size: 0.9rem;
    }
    .segmented button.on {
      background: var(--mvp-accent);
      color: var(--text-primary-color, #fff);
      font-weight: 500;
    }
    select,
    input[type="time"],
    input[type="text"] {
      font: inherit;
      color: inherit;
      padding: 6px 10px;
      border-radius: 8px;
      border: 1px solid var(--divider-color, #ccc);
      background: var(--mvp-card);
      max-width: 100%;
    }
    select {
      min-width: 140px;
    }
    .times {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .slider {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .slider input {
      flex: 1;
      accent-color: var(--mvp-accent);
    }
    .slider-value {
      min-width: 64px;
      text-align: right;
      font-variant-numeric: tabular-nums;
      font-weight: 500;
    }
    .surface {
      border-radius: var(--mvp-radius);
      border: var(--mvp-border);
      background: var(--mvp-card);
      overflow: hidden;
    }
    .surface.steuerung {
      padding-bottom: 16px;
    }
    .stats-box {
      padding: 4px 16px 16px;
      margin-bottom: 16px;
    }
    .stats-box .chart {
      max-width: 640px;
    }
    .station-actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px 16px;
      margin: 12px 0 4px;
    }
    .station-base {
      display: flex;
      flex-direction: column;
      gap: 4px;
      min-width: 180px;
      color: var(--secondary-text-color);
    }
    .station-base b {
      color: var(--primary-text-color);
      font-weight: 500;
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
      min-height: 40px;
      padding: 0 14px;
      border-radius: 999px;
      border: var(--mvp-border);
      background: var(--mvp-card);
      font-weight: 500;
    }
    .archive p {
      margin: 8px 0;
    }
    .version {
      margin-top: 24px;
      text-align: center;
      font-size: 0.8rem;
      color: var(--secondary-text-color);
      opacity: 0.7;
    }
  `,
  ];
}
