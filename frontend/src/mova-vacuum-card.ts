/**
 * MOVA Vacuum Card: Dashboard-Karte für Roboter am Add-on MOVA Local.
 *
 * Kopfzeile mit Status, Akku, Wartung und Station; Karte mit antippbaren Räumen, Zonen und Zielpunkt;
 * Modus, CleanGenius, Saugkraft, Wasser, Durchgänge, Start/Pause/Stopp/Station, Fortschritt und
 * Fehlermeldung. Wartung und Station als Dialog (`dialogs.ts`). Statistik folgt (siehe PLAN.md).
 */
import { LitElement, css, html, nothing, svg, type PropertyValues } from "lit";
import { property, query, state } from "lit/decorators.js";
import {
  MAX_ZONES,
  RUNNING,
  clampRepeats,
  gotoAction,
  normZone,
  primaryAction,
  segmentList,
  serviceFor,
  toggleRoom,
  type Primary,
  type Target,
  type Zone,
} from "./actions";
import { dialogStyles, maintenanceDialog, stationDialog, statsDialog, type DialogHost } from "./dialogs";
import { MovaVacuumCardEditor } from "./editor";
import { GROUPS, REQUIRED, candidates, resolve, type Group, type Key, type Robot } from "./entities";
import { favoriteDialog, jobStyles, planDialog, saveDialog } from "./job-dialogs";
import {
  DOMAIN,
  currentSettings,
  defaultPlanTime,
  jobFrom,
  jobTarget,
  localInput,
  parseLocal,
  plannerFor,
  suggestName,
  whenLabel,
  type Favorite,
  type Job,
  type Planner,
} from "./jobs";
import { UNAVAILABLE, numberOf, stateOf, type Hass } from "./hass";
import { optionLabel, stateLabel, t, toneOf, type UiKey } from "./i18n";
import { parts, stationNeedsCare, worst } from "./maintenance";
import { affineFrom, apply, mix, parseColour, type Affine, type CalibrationPoint, type Palette, type Rgb } from "./map";
import { MapPainter } from "./map-painter";
import type { CardConfig, Pose, Room } from "./types";
import { VERSION } from "./version";

const LIGHT = {
  rooms: ["#dfe7f2", "#e3eedf", "#f0e6da", "#e8e0f0"],
  wall: "#9aa3ad",
  floor: "#eceff2",
};
const DARK = {
  rooms: ["#3a4555", "#3a4a3e", "#4c4236", "#463e50"],
  wall: "#6b737d",
  floor: "#2d3238",
};
const DONE: Rgb = [67, 160, 71];

const MODE_ICONS: Record<string, string> = {
  sweeping: "mdi:robot-vacuum",
  mopping: "mdi:water",
  sweeping_and_mopping: "mdi:robot-vacuum-variant",
  mopping_after_sweeping: "mdi:debug-step-over",
};

type TargetKind = Target["kind"];
type DialogKind = "maintenance" | "station" | "statistics" | "plan" | "favorite" | "save_favorite";

const TARGET_ICONS: Record<TargetKind, string> = {
  rooms: "mdi:floor-plan",
  zones: "mdi:selection-drag",
  point: "mdi:map-marker-radius-outline",
};

/** Seitenlänge einer angetippten (nicht aufgezogenen) Zone in mm. */
const TAP_ZONE_MM = 1500;

interface Drag {
  mode: "new" | "move" | "resize";
  index: number;
  start: { x: number; y: number };
  orig: Zone;
  moved: boolean;
}

interface MapInfo {
  rooms: Room[];
  toImage: Affine;
  toMm: Affine;
  src: string;
  key: string;
  attrs: Record<string, any>;
}

export class MovaVacuumCard extends LitElement {
  @property({ attribute: false }) hass?: Hass;
  @state() private _config?: CardConfig;
  @state() private _selected: number[] = [];
  @state() private _repeats = 1;
  @state() private _mapVersion = 0;
  @state() private _target: TargetKind = "rooms";
  @state() private _zones: Zone[] = [];
  @state() private _point?: { x: number; y: number };
  @state() private _dialog?: DialogKind;
  @state() private _selectedRun?: number;
  @state() private _confirmReset?: string;
  /** Auftrag bzw. Favorit im Dialog „Planen“, „Favorit“ oder „Favorit speichern“. */
  @state() private _job?: Job;
  @state() private _favorite?: Favorite;
  @state() private _planValue = "";
  @state() private _favName = "";
  @state() private _confirmDelete = false;
  /** Geplanter Lauf, dessen Löschen bestätigt werden soll. */
  @state() private _confirmPlan?: string;
  @query("canvas") private _canvas?: HTMLCanvasElement;
  @query("dialog") private _dialogEl?: HTMLDialogElement;
  private _drag?: Drag;
  private _mapId?: string;

  private _robot?: Robot;
  private _robotKey = "";
  private _painter = new MapPainter();
  private _paintedKey = "";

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
    if (config.entity !== this._config?.entity) {
      this._selected = [];
      this._zones = [];
      this._point = undefined;
    }
    this._config = config;
    this._robotKey = "";
  }

  getCardSize(): number {
    return 12;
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

  private _id(key: Key): string | undefined {
    return this._robot?.ids[key];
  }

  private _state(key: Key): string | undefined {
    return this.hass ? stateOf(this.hass, this._id(key)) : undefined;
  }

  // Dienste

  private async _call(domain: string, service: string, data: Record<string, unknown>): Promise<boolean> {
    try {
      await this.hass!.callService(domain, service, data);
      return true;
    } catch (err) {
      const error = (err as { message?: string })?.message ?? String(err);
      this.dispatchEvent(
        new CustomEvent("hass-notification", {
          detail: { message: t(this.hass, "failed", { error }) },
          bubbles: true,
          composed: true,
        }),
      );
      return false;
    }
  }

  private _select(key: Key, option: string): void {
    const id = this._id(key);
    if (id) void this._call("select", "select_option", { entity_id: id, option });
  }

  private _press(key: Key): void {
    const id = this._id(key);
    if (id) void this._call("button", "press", { entity_id: id });
  }

  private _pressId(entityId: string): void {
    void this._call("button", "press", { entity_id: entityId });
  }

  private _vacuum(service: string): void {
    void this._call("vacuum", service, { entity_id: this._config!.entity });
  }

  private _primary(action: Primary): void {
    const call = serviceFor(this._config!.entity, action);
    if (call) void this._call(call.domain, call.service, call.data);
  }

  private _suction(option: string): void {
    const max = this._id("max_suction_power");
    if (option === "max") {
      if (max) void this._call("switch", "turn_on", { entity_id: max });
      return;
    }
    if (max && this._state("max_suction_power") === "on") void this._call("switch", "turn_off", { entity_id: max });
    this._select("suction_level", option);
  }

  // Darstellung

  protected render() {
    const hass = this.hass;
    const config = this._config;
    if (!hass || !config) return nothing;
    const vacuum = hass.states[config.entity];
    if (!vacuum) {
      return html`<ha-card><div class="warning">${t(hass, "entity_missing", { entity: config.entity })}</div></ha-card>`;
    }
    const robot = this._resolved(hass);
    const map = this._mapInfo(hass, robot);
    const planner = plannerFor(hass, config.entity);
    const job = planner ? this._currentJob(map) : undefined;
    return html`<ha-card>
      ${this._header(hass, robot)} ${this._problem(hass)} ${this._map(hass, map)} ${this._rooms(hass, map)}
      ${this._favorites(hass, planner, job)} ${this._progress(hass, vacuum.state)} ${this._controls(hass)}
      ${this._actions(hass, vacuum.state, planner, job)} ${this._plans(hass, planner)}
      ${this._coverage(hass, robot)} ${this._dialogs(hass, robot, planner)}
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
          <span class="state-text">${stateLabel(hass, detail ?? vacuum.state)}</span>
          ${battery === undefined
            ? nothing
            : html`<span class="battery" title=${t(hass, "battery")}>
                <ha-icon .icon=${icon}></ha-icon>${battery} %
              </span>`}
        </div>
      </div>
      ${this._headerTools(hass, robot)}
    </div>`;
  }

  /** Wartung und Station; ein Punkt zeigt, dass etwas fällig ist. */
  private _headerTools(hass: Hass, robot: Robot) {
    const items = parts(hass, robot);
    const level = worst(items);
    const station = robot.ids.self_wash_base_status || robot.ids.dust_bag_status || robot.ids.clean_water_tank_status;
    const care = station ? stationNeedsCare(hass, robot) : false;
    return html`<div class="tools">
      ${items.length
        ? html`<button
            class="tool"
            data-dialog="maintenance"
            title=${t(hass, "maintenance")}
            aria-label=${t(hass, "maintenance")}
            @click=${() => this._open("maintenance")}
          >
            <ha-icon icon="mdi:wrench-outline"></ha-icon>
            ${level !== "ok" ? html`<span class="badge ${level}"></span>` : nothing}
          </button>`
        : nothing}
      ${station
        ? html`<button
            class="tool"
            data-dialog="station"
            title=${t(hass, "station")}
            aria-label=${t(hass, "station")}
            @click=${() => this._open("station")}
          >
            <ha-icon icon="mdi:washing-machine"></ha-icon>
            ${care ? html`<span class="badge soon"></span>` : nothing}
          </button>`
        : nothing}
      ${robot.ids.cleaning_count || robot.ids.cleaning_history
        ? html`<button
            class="tool"
            data-dialog="statistics"
            title=${t(hass, "statistics")}
            aria-label=${t(hass, "statistics")}
            @click=${() => this._open("statistics")}
          >
            <ha-icon icon="mdi:chart-bar"></ha-icon>
          </button>`
        : nothing}
    </div>`;
  }

  private _open(dialog: DialogKind): void {
    this._confirmReset = undefined;
    this._selectedRun = undefined;
    this._dialog = dialog;
  }

  private _dialogs(hass: Hass, robot: Robot, planner: Planner | undefined) {
    const host: DialogHost = {
      hass,
      robot,
      close: () => (this._dialog = undefined),
      press: (id) => this._pressId(id),
      select: (id, option) => void this._call("select", "select_option", { entity_id: id, option }),
      toggle: (id, on) => void this._call("switch", on ? "turn_on" : "turn_off", { entity_id: id }),
      confirm: this._confirmReset,
      setConfirm: (part) => (this._confirmReset = part),
      openDevice: () => this._openDevice(),
      openPanel: (tab) => this._navigate(`/mova-vacuum?sauger=${encodeURIComponent(this._config!.entity)}&tab=${tab}`),
      selectedRun: this._selectedRun,
      selectRun: (i) => (this._selectedRun = i),
    };
    return html`<dialog @close=${() => (this._dialog = undefined)} @click=${this._backdrop}>
      ${this._dialog === "maintenance" ? maintenanceDialog(host) : nothing}
      ${this._dialog === "station" ? stationDialog(host) : nothing}
      ${this._dialog === "statistics" ? statsDialog(host) : nothing}
      ${this._jobDialog(hass, planner)}
    </dialog>`;
  }

  // Favoriten und geplante Läufe (gespeichert und ausgeführt von der Integration)

  /** Auftrag aus der aktuellen Auswahl und den Einstellungen des Roboters. */
  private _currentJob(map: MapInfo | undefined): Job | undefined {
    const names = new Map((map?.rooms ?? []).map((r) => [r.room_id, r.custom_name || r.name]));
    const repeats = this._target === "rooms" && !this._selected.length ? 1 : this._repeats;
    return jobFrom(this._currentTarget(), repeats, (id) => names.get(id), currentSettings((k) => this._state(k)));
  }

  private _favorites(hass: Hass, planner: Planner | undefined, job: Job | undefined) {
    if (!planner || this._taskRunning()) return nothing;
    if (!planner.favorites.length && !job) return nothing;
    return html`<div class="rooms favorites" aria-label=${t(hass, "favorites")}>
      ${planner.favorites.map(
        (f) => html`<button class="chip fav-chip" data-favorite=${f.id} title=${jobTarget(hass, f)} @click=${() => this._openFavorite(f)}>
          <ha-icon icon="mdi:star"></ha-icon>${f.name}
        </button>`,
      )}
      ${job
        ? html`<button class="chip add-fav" data-action="add-favorite" @click=${() => this._openSave(job)}>
            <ha-icon icon="mdi:star-plus-outline"></ha-icon>${t(hass, "favorite_add")}
          </button>`
        : nothing}
    </div>`;
  }

  private _plans(hass: Hass, planner: Planner | undefined) {
    if (!planner?.plans.length) return nothing;
    const now = new Date();
    return html`<div class="plans">
      ${planner.plans.map((p) => {
        const confirming = this._confirmPlan === p.id;
        return html`<div class="plan" data-plan=${p.id}>
          <ha-icon icon="mdi:calendar-clock"></ha-icon>
          <span class="plan-when">${whenLabel(hass, new Date(p.zeit), now)}</span>
          <span class="plan-what">${p.name ?? jobTarget(hass, p)}</span>
          <button
            class=${confirming ? "text danger" : "icon small"}
            title=${t(hass, "plan_delete")}
            aria-label=${t(hass, "plan_delete")}
            @click=${() => this._deletePlan(p.id)}
          >
            ${confirming ? t(hass, "plan_delete_confirm") : html`<ha-icon icon="mdi:close"></ha-icon>`}
          </button>
        </div>`;
      })}
    </div>`;
  }

  private _deletePlan(id: string): void {
    if (this._confirmPlan !== id) {
      this._confirmPlan = id;
      return;
    }
    this._confirmPlan = undefined;
    void this._call(DOMAIN, "plan_loeschen", { sauger: this._config!.entity, plan: id });
  }

  private _openPlan(job: Job, favorite?: Favorite): void {
    this._job = job;
    this._favorite = favorite;
    this._planValue = localInput(defaultPlanTime(new Date()));
    this._dialog = "plan";
  }

  private _openFavorite(favorite: Favorite): void {
    this._favorite = favorite;
    this._confirmDelete = false;
    this._dialog = "favorite";
  }

  private _openSave(job: Job): void {
    this._job = job;
    this._favName = suggestName(this.hass, job);
    this._dialog = "save_favorite";
  }

  private async _service(service: string, data: Record<string, unknown>): Promise<void> {
    if (await this._call(DOMAIN, service, { sauger: this._config!.entity, ...data })) this._dialog = undefined;
  }

  private _jobDialog(hass: Hass, planner: Planner | undefined) {
    const close = () => (this._dialog = undefined);
    if (this._dialog === "plan" && this._job) {
      return planDialog({
        hass,
        now: new Date(),
        job: this._job,
        favorite: this._favorite,
        value: this._planValue,
        setValue: (v) => (this._planValue = v),
        submit: () => {
          const when = parseLocal(this._planValue);
          if (!when) return;
          const what = this._favorite ? { favorit: this._favorite.id } : { ...this._job };
          void this._service("planen", { zeitpunkt: when.toISOString(), ...what });
        },
        close,
      });
    }
    if (this._dialog === "favorite" && this._favorite) {
      const favorite = this._favorite;
      return favoriteDialog({
        hass,
        favorite,
        busy: this._taskRunning(),
        confirmDelete: this._confirmDelete,
        start: () => void this._service("starten", { favorit: favorite.id }),
        plan: () => this._openPlan(favorite, favorite),
        remove: () => {
          if (this._confirmDelete) void this._service("favorit_loeschen", { favorit: favorite.id });
          else this._confirmDelete = true;
        },
        close,
      });
    }
    if (this._dialog === "save_favorite" && this._job) {
      const job = this._job;
      return saveDialog({
        hass,
        job,
        name: this._favName,
        existing: (planner?.favorites ?? []).map((f) => f.name),
        setName: (v) => (this._favName = v),
        save: () => void this._service("favorit_speichern", { name: this._favName.trim(), ...job }),
        close,
      });
    }
    return nothing;
  }

  /** Klick neben den Dialog (auf den Hintergrund) schließt ihn. */
  private _backdrop(ev: MouseEvent): void {
    const dialog = ev.currentTarget as HTMLDialogElement;
    const box = dialog.getBoundingClientRect();
    const inside =
      ev.clientX >= box.left && ev.clientX <= box.right && ev.clientY >= box.top && ev.clientY <= box.bottom;
    if (!inside && ev.target === dialog) this._dialog = undefined;
  }

  private _openDevice(): void {
    const device = this.hass?.entities?.[this._config!.entity]?.device_id;
    if (device) this._navigate(`/config/devices/device/${device}`);
  }

  private _navigate(path: string): void {
    this._dialog = undefined;
    history.pushState(null, "", path);
    window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
  }

  /** Fehler des Roboters oder Warnung der Station, mit „Bestätigen“. */
  private _problem(hass: Hass) {
    const error = this._state("error");
    const problemId = this._id("problem");
    const problem = problemId ? hass.states[problemId] : undefined;
    const hasError = error !== undefined && error !== "no_error" && error !== "none";
    if (!hasError && problem?.state !== "on") return nothing;
    const code = (problem?.attributes.code ?? problem?.attributes.type) as string | undefined;
    const text = hasError ? stateLabel(hass, error) : code ? stateLabel(hass, code) : t(hass, "problem");
    const clear = this._id("clear_warning");
    return html`<div class="problem" role="alert">
      <ha-icon icon="mdi:alert-circle"></ha-icon>
      <span>${text}</span>
      ${clear && stateOf(hass, clear) !== undefined
        ? html`<button class="text" @click=${() => this._press("clear_warning")}>${t(hass, "clear_warning")}</button>`
        : nothing}
    </div>`;
  }

  private _mapInfo(hass: Hass, robot: Robot): MapInfo | undefined {
    const camera = robot.ids.map ? hass.states[robot.ids.map] : undefined;
    const picture = camera?.attributes.entity_picture as string | undefined;
    if (!camera || !picture || UNAVAILABLE.has(camera.state)) return undefined;
    const attrs = camera.attributes;
    const toImage = affineFrom(attrs.calibration_points as CalibrationPoint[] | undefined);
    const toMm = affineFrom(attrs.calibration_points as CalibrationPoint[] | undefined, true);
    if (!toImage || !toMm) return undefined;
    const rooms = Object.values((attrs.rooms ?? {}) as Record<string, Room>);
    const version = `${attrs.map_id ?? ""}|${attrs.updated_at ?? ""}`;
    const src = `${picture}${picture.includes("?") ? "&" : "?"}v=${encodeURIComponent(version)}`;
    const key = `${robot.ids.map}|${version}|${JSON.stringify(rooms.map((r) => [r.room_id, r.x, r.y]))}`;
    return { rooms, toImage, toMm, src, key, attrs };
  }

  private _map(hass: Hass, map: MapInfo | undefined) {
    if (!map) return html`<div class="map empty">${t(hass, "no_map")}</div>`;
    this._followMap(map);
    this._painter.load(map.src, map.key, map.rooms, map.toImage, () => {
      this._paintedKey = "";
      this._mapVersion++;
    });
    const p = this._painter;
    const ratio = p.ready ? `${p.width} / ${p.height}` : "4 / 3";
    return html`<div class="map" style="aspect-ratio: ${ratio}">
      <canvas></canvas>
      ${p.ready ? this._overlay(map) : nothing}
    </div>
    ${this._taskRunning() ? nothing : this._mapTools(hass)}`;
  }

  /**
   * Wechselt der Roboter die Karte (andere Etage, MOVA Local folgt seit 0.3.13 der aktuellen),
   * gelten gewählte Räume, Zonen und Punkt nicht mehr.
   */
  private _followMap(map: MapInfo): void {
    const id = String(map.attrs.map_id ?? "");
    if (this._mapId !== undefined && id !== this._mapId) {
      this._selected = [];
      this._zones = [];
      this._point = undefined;
    }
    this._mapId = id;
  }

  /** Umschalter Räume / Zone / Punkt unter der Karte. */
  private _mapTools(hass: Hass) {
    const kinds: TargetKind[] = ["rooms", "zones", "point"];
    return html`<div class="segmented targets" role="radiogroup">
      ${kinds.map(
        (k) => html`<button
          role="radio"
          data-target=${k}
          aria-checked=${this._target === k}
          class=${this._target === k ? "on" : ""}
          title=${t(hass, `target_${k}` as UiKey)}
          aria-label=${t(hass, `target_${k}` as UiKey)}
          @click=${() => (this._target = k)}
        >
          <ha-icon icon=${TARGET_ICONS[k]}></ha-icon><span>${t(hass, `target_${k}` as UiKey)}</span>
        </button>`,
      )}
    </div>`;
  }

  private _currentTarget(): Target {
    if (this._target === "zones") return { kind: "zones", zones: this._zones };
    if (this._target === "point") return { kind: "point", point: this._point };
    return { kind: "rooms", rooms: this._selected };
  }

  /** Gewählte Räume: in einer Aufgabe die offenen Segmente des Roboters, sonst die Auswahl. */
  private _highlighted(map: MapInfo | undefined): { selected: number[]; done: number[] } {
    const running = this._taskRunning();
    if (running && map) {
      return { selected: segmentList(map.attrs.pending_segments), done: segmentList(map.attrs.completed_segments) };
    }
    return { selected: this._target === "rooms" ? this._selected : [], done: [] };
  }

  private _taskRunning(): boolean {
    const s = this.hass?.states[this._config!.entity]?.state ?? "";
    return RUNNING.has(s) || s === "paused" || s === "returning";
  }

  private _overlay(map: MapInfo) {
    const { width: w, height: h } = this._painter;
    const scale = Math.max(w, h) / 360;
    const { selected } = this._highlighted(map);
    const pose = map.attrs.vacuum_position as Pose | null | undefined;
    const charger = map.attrs.charger_position as Pose | null | undefined;
    const editing = !this._taskRunning() && this._target === "zones";
    return html`<svg
      class="overlay ${editing ? "drawing" : ""}"
      viewBox="0 0 ${w} ${h}"
      preserveAspectRatio="xMidYMid meet"
      @click=${(ev: MouseEvent) => this._mapClick(ev, map)}
      @pointerdown=${(ev: PointerEvent) => this._pointerDown(ev, map)}
      @pointermove=${(ev: PointerEvent) => this._pointerMove(ev, map)}
      @pointerup=${(ev: PointerEvent) => this._pointerUp(ev)}
      @pointercancel=${(ev: PointerEvent) => this._pointerUp(ev)}
    >
      ${map.rooms.map((room) => {
        const p = apply(map.toImage, { x: room.x, y: room.y });
        const order = selected.indexOf(room.room_id);
        const name = room.custom_name || room.name;
        return svg`<g class="label ${order >= 0 ? "chosen" : ""}">
          <text x=${p.x} y=${p.y} font-size=${10 * scale}>${name}</text>
          ${
            order >= 0 && !this._taskRunning() && selected.length > 1
              ? svg`<circle cx=${p.x} cy=${p.y - 13 * scale} r=${7 * scale}></circle>
                  <text class="badge" x=${p.x} y=${p.y - 13 * scale} font-size=${9 * scale}>${order + 1}</text>`
              : nothing
          }
        </g>`;
      })}
      ${charger ? this._charger(map.toImage, charger, scale) : nothing}
      ${this._target === "zones" && !this._taskRunning() ? this._zoneShapes(map, scale) : nothing}
      ${this._target === "point" && this._point && !this._taskRunning() ? this._pointMarker(map, scale) : nothing}
      ${pose ? this._robotMarker(map.toImage, pose, scale) : nothing}
    </svg>`;
  }

  /** Zone in Bildpixeln (das Bild ist gespiegelt, daher min/max). */
  private _zoneRect(map: MapInfo, z: Zone) {
    const a = apply(map.toImage, { x: z[0], y: z[1] });
    const b = apply(map.toImage, { x: z[2], y: z[3] });
    return { x: Math.min(a.x, b.x), y: Math.min(a.y, b.y), w: Math.abs(b.x - a.x), h: Math.abs(b.y - a.y) };
  }

  private _zoneShapes(map: MapInfo, scale: number) {
    const r = 7 * scale;
    return this._zones.map((z, i) => {
      const box = this._zoneRect(map, z);
      return svg`<g class="zone">
        <rect x=${box.x} y=${box.y} width=${box.w} height=${box.h} data-zone=${i}></rect>
        <circle class="handle" cx=${box.x + box.w} cy=${box.y + box.h} r=${r} data-resize=${i}></circle>
        <g class="delete" data-delete=${i}>
          <circle cx=${box.x + box.w} cy=${box.y} r=${r} data-delete=${i}></circle>
          <path d="M ${box.x + box.w - r * 0.4} ${box.y - r * 0.4} L ${box.x + box.w + r * 0.4} ${box.y + r * 0.4} M ${box.x + box.w + r * 0.4} ${box.y - r * 0.4} L ${box.x + box.w - r * 0.4} ${box.y + r * 0.4}"></path>
        </g>
        <text class="zone-label" x=${box.x + 4 * scale} y=${box.y + 8 * scale} font-size=${9 * scale}>${i + 1}</text>
      </g>`;
    });
  }

  private _pointMarker(map: MapInfo, scale: number) {
    const p = apply(map.toImage, this._point!);
    const s = scale;
    return svg`<g class="target">
      <circle class="ring" cx=${p.x} cy=${p.y} r=${14 * s}></circle>
      <path d="M ${p.x} ${p.y} l ${-6 * s} ${-14 * s} a ${6.5 * s} ${6.5 * s} 0 1 1 ${12 * s} 0 z"></path>
      <circle class="dot" cx=${p.x} cy=${p.y - 15 * s} r=${2.4 * s}></circle>
    </g>`;
  }

  /** Bildpunkt und mm-Punkt eines Zeigerereignisses. */
  private _eventPoint(ev: MouseEvent, map: MapInfo) {
    const svgEl = ev.currentTarget as SVGSVGElement;
    const ctm = svgEl.getScreenCTM();
    if (!ctm) return undefined;
    const px = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(ctm.inverse());
    return { px: { x: px.x, y: px.y }, mm: apply(map.toMm, { x: px.x, y: px.y }) };
  }

  private _pointerDown(ev: PointerEvent, map: MapInfo): void {
    if (this._taskRunning() || this._target !== "zones" || ev.button > 0) return;
    const at = this._eventPoint(ev, map);
    if (!at) return;
    const el = ev.target as Element;
    const del = el.closest("[data-delete]")?.getAttribute("data-delete");
    if (del != null) {
      this._zones = this._zones.filter((_, i) => i !== Number(del));
      ev.preventDefault();
      return;
    }
    const resize = el.getAttribute("data-resize");
    const move = el.getAttribute("data-zone");
    let drag: Drag;
    if (resize != null) {
      const i = Number(resize);
      drag = { mode: "resize", index: i, start: at.mm, orig: this._zones[i], moved: false };
    } else if (move != null) {
      const i = Number(move);
      drag = { mode: "move", index: i, start: at.mm, orig: this._zones[i], moved: false };
    } else {
      if (this._zones.length >= MAX_ZONES) return;
      const z: Zone = [at.mm.x, at.mm.y, at.mm.x, at.mm.y];
      this._zones = [...this._zones, z];
      drag = { mode: "new", index: this._zones.length - 1, start: at.mm, orig: z, moved: false };
    }
    this._drag = drag;
    (ev.currentTarget as Element).setPointerCapture(ev.pointerId);
    ev.preventDefault();
  }

  private _pointerMove(ev: PointerEvent, map: MapInfo): void {
    const drag = this._drag;
    if (!drag) return;
    const at = this._eventPoint(ev, map);
    if (!at) return;
    const dx = at.mm.x - drag.start.x;
    const dy = at.mm.y - drag.start.y;
    if (Math.hypot(dx, dy) > 150) drag.moved = true;
    const o = drag.orig;
    let z: Zone;
    if (drag.mode === "move") z = [o[0] + dx, o[1] + dy, o[2] + dx, o[3] + dy];
    else if (drag.mode === "new") z = [o[0], o[1], at.mm.x, at.mm.y];
    else {
      // Die Ecke unten rechts im Bild; welche Koordinate das in mm ist, hängt von der Spiegelung ab.
      const corner = this._zoneRect(map, o);
      const fixed = apply(map.toMm, { x: corner.x, y: corner.y });
      z = [fixed.x, fixed.y, at.mm.x, at.mm.y];
    }
    this._zones = this._zones.map((old, i) => (i === drag.index ? z : old));
  }

  private _pointerUp(ev: PointerEvent): void {
    const drag = this._drag;
    if (!drag) return;
    this._drag = undefined;
    (ev.currentTarget as Element).releasePointerCapture?.(ev.pointerId);
    let z = this._zones[drag.index];
    if (!z) return;
    if (drag.mode === "new" && !drag.moved) {
      // Antippen: eine Zone fester Größe um den Punkt.
      const half = TAP_ZONE_MM / 2;
      z = [drag.start.x - half, drag.start.y - half, drag.start.x + half, drag.start.y + half];
    }
    this._zones = this._zones.map((old, i) => (i === drag.index ? normZone(z) : old));
  }

  private _charger(toImage: Affine, pose: Pose, scale: number) {
    const p = apply(toImage, pose);
    const s = 7 * scale;
    return svg`<g class="charger">
      <rect x=${p.x - s} y=${p.y - s} width=${2 * s} height=${2 * s} rx=${2.5 * scale}></rect>
      <path d="M ${p.x + 1.2 * scale} ${p.y - 4.5 * scale} L ${p.x - 2.5 * scale} ${p.y + 0.8 * scale} L ${p.x} ${p.y + 0.8 * scale} L ${p.x - 1.2 * scale} ${p.y + 4.5 * scale} L ${p.x + 2.5 * scale} ${p.y - 0.8 * scale} L ${p.x} ${p.y - 0.8 * scale} Z"></path>
    </g>`;
  }

  private _robotMarker(toImage: Affine, pose: Pose, scale: number) {
    const p = apply(toImage, pose);
    const r = 8 * scale;
    let heading = nothing as unknown;
    if (typeof pose.a === "number") {
      // Richtung in mm in die Bildebene abbilden (das Bild ist gespiegelt).
      const rad = (pose.a * Math.PI) / 180;
      const dx = toImage.a * Math.cos(rad) + toImage.b * Math.sin(rad);
      const dy = toImage.d * Math.cos(rad) + toImage.e * Math.sin(rad);
      const len = Math.hypot(dx, dy) || 1;
      const ux = dx / len;
      const uy = dy / len;
      heading = svg`<circle class="eye" cx=${p.x + ux * r * 0.45} cy=${p.y + uy * r * 0.45} r=${r * 0.3}></circle>`;
    }
    return svg`<g class="robot">
      <circle class="halo" cx=${p.x} cy=${p.y} r=${r * 1.9}></circle>
      <circle cx=${p.x} cy=${p.y} r=${r}></circle>
      ${heading}
    </g>`;
  }

  private _mapClick(ev: MouseEvent, map: MapInfo): void {
    if (this._taskRunning() || this._target === "zones") return;
    const at = this._eventPoint(ev, map);
    if (!at) return;
    if (this._target === "point") {
      if (this._painter.roomAt(at.px.x, at.px.y) >= 0) this._point = at.mm;
      return;
    }
    const index = this._painter.roomAt(at.px.x, at.px.y);
    if (index < 0 || !map.rooms[index]) return;
    this._selected = toggleRoom(this._selected, map.rooms[index].room_id);
  }

  protected updated(changed: PropertyValues): void {
    super.updated(changed);
    this._paint();
    const dialog = this._dialogEl;
    if (dialog && this._dialog && !dialog.open) dialog.showModal();
    else if (dialog && !this._dialog && dialog.open) dialog.close();
  }

  private _palette(map: MapInfo): { palette: Palette; key: string } {
    const dark = Boolean(this.hass?.themes?.darkMode);
    const theme = dark ? DARK : LIGHT;
    const accentText = getComputedStyle(this).getPropertyValue("--primary-color");
    const accent = parseColour(accentText, [3, 169, 244]);
    const { selected, done } = this._highlighted(map);
    const base = map.rooms.map((r, i) => parseColour(theme.rooms[(r.color_index ?? i) % 4], [200, 200, 200]));
    const colours = map.rooms.map((r, i) => {
      if (done.includes(r.room_id)) return mix(base[i], DONE, dark ? 0.45 : 0.4);
      const share = this._taskRunning() ? 0.3 : 0.45;
      if (selected.includes(r.room_id)) return mix(base[i], accent, dark ? share + 0.1 : share);
      return base[i];
    });
    const palette: Palette = {
      wall: parseColour(theme.wall, [150, 150, 150]),
      floor: parseColour(theme.floor, [230, 230, 230]),
      room: (i) => colours[i] ?? base[0],
    };
    return { palette, key: `${dark}|${accentText}|${colours.flat().join(",")}` };
  }

  private _paint(): void {
    const canvas = this._canvas;
    const robot = this._robot;
    if (!canvas || !this.hass || !robot || !this._painter.ready) return;
    const map = this._mapInfo(this.hass, robot);
    if (!map) return;
    const { palette, key } = this._palette(map);
    const full = `${this._mapVersion}|${key}`;
    if (full === this._paintedKey && canvas.width === this._painter.width) return;
    this._paintedKey = full;
    this._painter.draw(canvas, palette);
  }

  /** Auswahl „Ganze Wohnung“ / Räume als Chips. */
  private _rooms(hass: Hass, map: MapInfo | undefined) {
    if (!map || !map.rooms.length) return nothing;
    const running = this._taskRunning();
    if (!running && this._target === "zones") {
      return html`<div class="rooms">
        <span class="hint-line"><ha-icon icon="mdi:gesture-tap"></ha-icon>${t(hass, "zone_hint")}</span>
        ${this._zones.length
          ? html`<button class="chip clear-zones" @click=${() => (this._zones = [])}>
              <ha-icon icon="mdi:delete-outline"></ha-icon>${t(hass, "zones_clear")}
            </button>`
          : nothing}
      </div>`;
    }
    if (!running && this._target === "point") {
      return html`<div class="rooms">
        <span class="hint-line"><ha-icon icon="mdi:gesture-tap"></ha-icon>${t(hass, "point_hint")}</span>
      </div>`;
    }
    const { selected, done } = this._highlighted(map);
    return html`<div class="rooms">
      <button
        class="chip ${!running && !selected.length ? "on" : ""}"
        ?disabled=${running}
        @click=${() => (this._selected = [])}
      >
        <ha-icon icon="mdi:home-outline"></ha-icon>${t(hass, "scope_all")}
      </button>
      ${map.rooms.map((room) => {
        const on = selected.includes(room.room_id);
        const isDone = done.includes(room.room_id);
        return html`<button
          class="chip room-chip ${on ? "on" : ""} ${isDone ? "done" : ""}"
          data-room=${room.room_id}
          ?disabled=${running}
          @click=${() => (this._selected = toggleRoom(this._selected, room.room_id))}
        >
          ${isDone ? html`<ha-icon icon="mdi:check"></ha-icon>` : nothing}${room.custom_name || room.name}
        </button>`;
      })}
    </div>`;
  }

  private _progress(hass: Hass, vacuumState: string) {
    if (!this._taskRunning()) return nothing;
    const progress = numberOf(hass, this._id("cleaning_progress"));
    const area = numberOf(hass, this._id("cleaned_area"));
    const time = numberOf(hass, this._id("cleaning_time"));
    const room = this._state("current_room");
    const skip = this._id("skip_current_area");
    return html`<div class="progress">
      <div class="progress-line">
        <span class="value">${progress ?? 0} %</span>
        <span class="facts">
          ${area !== undefined ? html`<span><ha-icon icon="mdi:texture-box"></ha-icon>${area} m²</span>` : nothing}
          ${time !== undefined ? html`<span><ha-icon icon="mdi:timer-outline"></ha-icon>${time} min</span>` : nothing}
        </span>
      </div>
      <div class="bar"><div style="width: ${Math.min(100, Math.max(0, progress ?? 0))}%"></div></div>
      ${room || (skip && stateOf(hass, skip) !== undefined && vacuumState === "cleaning")
        ? html`<div class="progress-line small">
            <span>${room ? t(hass, "now_in", { room }) : ""}</span>
            ${skip && stateOf(hass, skip) !== undefined && vacuumState === "cleaning"
              ? html`<button class="text" @click=${() => this._press("skip_current_area")}>
                  <ha-icon icon="mdi:skip-next"></ha-icon>${t(hass, "skip")}
                </button>`
              : nothing}
          </div>`
        : nothing}
    </div>`;
  }

  /** Segmentierte Auswahl für eine Auswahl-Entität. */
  private _segmented(
    hass: Hass,
    title: UiKey,
    key: Key,
    opts: { extra?: { value: string; label: string; on: boolean }; onPick?: (v: string) => void } = {},
  ) {
    const id = this._id(key);
    const entity = id ? hass.states[id] : undefined;
    if (!entity) return nothing;
    const options = (entity.attributes.options as string[] | undefined) ?? [];
    const locked = UNAVAILABLE.has(entity.state);
    const extraOn = opts.extra?.on ?? false;
    const pick = opts.onPick ?? ((v: string) => this._select(key, v));
    return html`<div class="row">
      <div class="row-title">
        ${t(hass, title)}
        ${locked && this._taskRunning() ? html`<span class="hint">${t(hass, "locked")}</span>` : nothing}
      </div>
      <div class="segmented ${locked ? "locked" : ""}" role="radiogroup" data-key=${key}>
        ${options.map(
          (o) =>
            html`<button
              role="radio"
              aria-checked=${!extraOn && entity.state === o}
              class=${!extraOn && entity.state === o ? "on" : ""}
              ?disabled=${locked}
              @click=${() => pick(o)}
            >
              ${optionLabel(hass, o)}
            </button>`,
        )}
        ${opts.extra
          ? html`<button
              role="radio"
              aria-checked=${extraOn}
              class=${extraOn ? "on" : ""}
              ?disabled=${locked}
              @click=${() => pick(opts.extra!.value)}
            >
              ${opts.extra.label}
            </button>`
          : nothing}
      </div>
    </div>`;
  }

  private _controls(hass: Hass) {
    const modeId = this._id("cleaning_mode");
    const mode = modeId ? hass.states[modeId] : undefined;
    const genius = this._state("cleangenius");
    const geniusOn = genius !== undefined && genius !== "off";
    const customOn = this._state("customized_cleaning") === "on";
    const modeLocked = !mode || UNAVAILABLE.has(mode.state);
    const sweepingOnly = mode?.state === "sweeping";
    const maxId = this._id("max_suction_power");
    const maxOn = this._state("max_suction_power") === "on";
    return html`<div class="controls">
      ${mode
        ? html`<div class="modes" role="radiogroup" data-key="cleaning_mode">
            ${((mode.attributes.options as string[] | undefined) ?? []).map(
              (o) => html`<button
                role="radio"
                aria-checked=${mode.state === o}
                class="mode ${mode.state === o ? "on" : ""}"
                ?disabled=${modeLocked}
                @click=${() => this._select("cleaning_mode", o)}
              >
                <ha-icon icon=${MODE_ICONS[o] ?? "mdi:broom"}></ha-icon>
                <span>${optionLabel(hass, o)}</span>
              </button>`,
            )}
          </div>`
        : nothing}
      ${customOn ? nothing : this._segmented(hass, "cleangenius", "cleangenius")}
      ${customOn
        ? html`<div class="note"><ha-icon icon="mdi:floor-plan"></ha-icon>${t(hass, "customized_active")}</div>`
        : geniusOn
        ? html`<div class="note"><ha-icon icon="mdi:creation"></ha-icon>${t(hass, "cleangenius_active")}</div>`
        : html`${this._segmented(hass, "suction", "suction_level", {
            extra: maxId ? { value: "max", label: t(hass, "max"), on: maxOn } : undefined,
            onPick: (v) => this._suction(v),
          })}
          ${sweepingOnly ? nothing : this._segmented(hass, "water", "mop_pad_humidity")}`}
      ${this._showRepeats()
        ? html`<div class="row">
            <div class="row-title">${t(hass, "repeats")}</div>
            <div class="segmented" role="radiogroup" data-key="repeats">
              ${[1, 2, 3].map(
                (n) => html`<button
                  role="radio"
                  aria-checked=${this._repeats === n}
                  class=${this._repeats === n ? "on" : ""}
                  @click=${() => (this._repeats = clampRepeats(n))}
                >
                  ×${n}
                </button>`,
              )}
            </div>
          </div>`
        : nothing}
    </div>`;
  }

  private _showRepeats(): boolean {
    if (this._taskRunning()) return false;
    if (this._target === "rooms") return this._selected.length > 0;
    return true;
  }

  private _label(hass: Hass, action: Primary): string {
    switch (action.kind) {
      case "pause":
        return t(hass, "pause");
      case "resume":
        return t(hass, "resume");
      case "clean_all":
        return t(hass, "clean_all");
      case "clean_rooms":
        return action.segments.length === 1
          ? t(hass, "clean_room")
          : t(hass, "clean_rooms", { count: action.segments.length });
      case "clean_zones":
        return action.zones.length === 1 ? t(hass, "clean_zone") : t(hass, "clean_zones", { count: action.zones.length });
      case "clean_spot":
        return t(hass, "clean_spot");
      case "goto":
        return t(hass, "goto");
      case "none":
        return t(hass, action.need === "zone" ? "need_zone" : "need_point");
    }
  }

  private _actions(hass: Hass, vacuumState: string, planner: Planner | undefined, job: Job | undefined) {
    const action = primaryAction(vacuumState, this._currentTarget(), this._repeats);
    const icon = action.kind === "pause" ? "mdi:pause" : "mdi:play";
    const busy = this._taskRunning();
    const docked = vacuumState === "docked";
    const goto = !busy && this._target === "point" && this._point ? gotoAction(this._point) : undefined;
    return html`<div class="actions">
      <button class="primary" ?disabled=${action.kind === "none"} @click=${() => this._primary(action)}>
        <ha-icon icon=${icon}></ha-icon><span>${this._label(hass, action)}</span>
      </button>
      ${planner && job && action.kind.startsWith("clean_")
        ? html`<button
            class="icon plan-button"
            data-action="plan"
            title=${t(hass, "plan")}
            aria-label=${t(hass, "plan")}
            @click=${() => this._openPlan(job)}
          >
            <ha-icon icon="mdi:calendar-clock"></ha-icon>
          </button>`
        : nothing}
      ${goto
        ? html`<button class="secondary" @click=${() => this._primary(goto)}>
            <ha-icon icon="mdi:map-marker-path"></ha-icon><span>${t(hass, "goto")}</span>
          </button>`
        : nothing}
      ${busy
        ? html`<button class="icon" title=${t(hass, "stop")} aria-label=${t(hass, "stop")} @click=${() => this._vacuum("stop")}>
            <ha-icon icon="mdi:stop"></ha-icon>
          </button>`
        : nothing}
      <button
        class="icon"
        title=${t(hass, "dock")}
        aria-label=${t(hass, "dock")}
        ?disabled=${docked}
        @click=${() => this._vacuum("return_to_base")}
      >
        <ha-icon icon="mdi:home-import-outline"></ha-icon>
      </button>
      ${goto
        ? nothing
        : html`<button class="icon" title=${t(hass, "locate")} aria-label=${t(hass, "locate")} @click=${() => this._vacuum("locate")}>
            <ha-icon icon="mdi:map-marker-question-outline"></ha-icon>
          </button>`}
    </div>`;
  }

  /** Nur wenn wichtige Entitäten fehlen: zeigt, welche gefunden wurden. */
  private _coverage(hass: Hass, robot: Robot) {
    const requiredMissing = REQUIRED.filter((k) => robot.missing.includes(k));
    if (!requiredMissing.length) return nothing;
    const total = Object.values(GROUPS).reduce((n, g) => n + Object.keys(g).length, 0);
    const found = total - robot.missing.length;
    return html`<details class="coverage">
      <summary>
        <ha-icon icon="mdi:alert-circle-outline"></ha-icon>
        ${t(hass, "entities_found", { found, total })}
      </summary>
      <div class="warning">${t(hass, "required_missing")}</div>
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

  static styles = [
    dialogStyles,
    jobStyles,
    css`
    :host {
      --mvc-accent: var(--primary-color, #03a9f4);
      --mvc-radius: var(--ha-card-border-radius, 16px);
      --mvc-surface: var(--secondary-background-color, rgba(127, 127, 127, 0.1));
      --mvc-on-accent: var(--text-primary-color, #fff);
    }
    ha-card {
      overflow: hidden;
      padding-bottom: 16px;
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
    button:focus-visible {
      outline: 2px solid var(--mvc-accent);
      outline-offset: 2px;
    }
    ha-icon {
      --mdc-icon-size: 18px;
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
    .state-text {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .battery {
      display: inline-flex;
      align-items: center;
      gap: 2px;
      margin-left: 4px;
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }
    .battery ha-icon {
      --mdc-icon-size: 18px;
      color: var(--success-color, #43a047);
    }
    .problem {
      display: flex;
      align-items: center;
      gap: 8px;
      margin: 4px 16px 8px;
      padding: 8px 8px 8px 12px;
      border-radius: 12px;
      background: color-mix(in srgb, var(--error-color, #db4437) 14%, transparent);
      color: var(--error-color, #db4437);
      font-weight: 500;
    }
    .problem span {
      flex: 1;
    }
    .problem ha-icon {
      --mdc-icon-size: 20px;
    }
    button.text {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 6px 10px;
      border-radius: 999px;
      font-weight: 600;
      color: var(--mvc-accent);
    }
    .problem button.text {
      color: inherit;
      background: color-mix(in srgb, currentColor 12%, transparent);
    }
    .map {
      position: relative;
      margin: 4px 16px 8px;
      max-height: 440px;
      border-radius: calc(var(--mvc-radius) - 4px);
      background: var(--mvc-surface);
      overflow: hidden;
    }
    .map.empty {
      display: flex;
      align-items: center;
      justify-content: center;
      aspect-ratio: 4 / 3;
      padding: 24px;
      text-align: center;
      color: var(--secondary-text-color);
      font-size: 0.9rem;
    }
    .map canvas,
    .overlay {
      position: absolute;
      inset: 8px;
      width: calc(100% - 16px);
      height: calc(100% - 16px);
      object-fit: contain;
    }
    .overlay {
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    }
    .overlay text {
      fill: var(--primary-text-color);
      text-anchor: middle;
      dominant-baseline: central;
      font-weight: 600;
      paint-order: stroke;
      stroke: color-mix(in srgb, var(--card-background-color, #fff) 75%, transparent);
      stroke-width: 3px;
      stroke-linejoin: round;
      pointer-events: none;
    }
    .overlay .chosen text {
      font-weight: 700;
    }
    .overlay circle {
      pointer-events: none;
    }
    .overlay .label circle {
      fill: var(--mvc-accent);
    }
    .overlay text.badge {
      fill: var(--mvc-on-accent);
      stroke: none;
    }
    .overlay .robot circle {
      fill: var(--mvc-accent);
      stroke: #fff;
      stroke-width: 2.5px;
    }
    .overlay .robot circle.halo {
      fill: color-mix(in srgb, var(--mvc-accent) 22%, transparent);
      stroke: none;
    }
    .overlay .robot circle.eye {
      fill: #fff;
      stroke: none;
    }
    .overlay .charger rect {
      fill: var(--success-color, #43a047);
      stroke: #fff;
      stroke-width: 2px;
    }
    .overlay .charger path {
      fill: #fff;
    }
    .rooms {
      display: flex;
      gap: 6px;
      padding: 0 16px 4px;
      overflow-x: auto;
      scrollbar-width: none;
    }
    .rooms::-webkit-scrollbar {
      display: none;
    }
    .chip {
      flex: none;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 6px 12px;
      border-radius: 999px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
      font-size: 0.875rem;
      white-space: nowrap;
    }
    .chip.on {
      background: var(--mvc-accent);
      border-color: var(--mvc-accent);
      color: var(--mvc-on-accent);
      opacity: 1;
    }
    .favorites {
      padding-top: 6px;
    }
    .fav-chip ha-icon {
      --mdc-icon-size: 18px;
      color: var(--warning-color, #ffa000);
    }
    .chip.add-fav {
      border-style: dashed;
      color: var(--secondary-text-color);
    }
    .chip.add-fav ha-icon {
      --mdc-icon-size: 18px;
    }
    .plans {
      display: flex;
      flex-direction: column;
      gap: 6px;
      margin: 10px 16px 0;
    }
    .plan {
      display: flex;
      align-items: center;
      gap: 8px;
      min-height: 40px;
      padding: 0 4px 0 12px;
      border-radius: 12px;
      background: color-mix(in srgb, var(--mvc-accent) 10%, transparent);
      font-size: 0.9rem;
    }
    .plan > ha-icon {
      --mdc-icon-size: 20px;
      color: var(--mvc-accent);
    }
    .plan-when {
      font-weight: 600;
      white-space: nowrap;
    }
    .plan-what {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      color: var(--secondary-text-color);
    }
    .chip.done {
      border-color: var(--success-color, #43a047);
      color: var(--success-color, #43a047);
      opacity: 1;
    }
    .progress {
      margin: 8px 16px 0;
      padding: 10px 12px;
      border-radius: 12px;
      background: var(--mvc-surface);
    }
    .progress-line {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
    .progress-line.small {
      margin-top: 6px;
      font-size: 0.85rem;
      color: var(--secondary-text-color);
    }
    .progress .value {
      font-size: 1.2rem;
      font-weight: 600;
    }
    .facts {
      display: flex;
      gap: 12px;
      color: var(--secondary-text-color);
      font-size: 0.9rem;
    }
    .facts span {
      display: inline-flex;
      align-items: center;
      gap: 3px;
    }
    .bar {
      height: 6px;
      margin-top: 6px;
      border-radius: 3px;
      background: color-mix(in srgb, var(--mvc-accent) 18%, transparent);
      overflow: hidden;
    }
    .bar div {
      height: 100%;
      border-radius: 3px;
      background: var(--mvc-accent);
      transition: width 0.6s ease;
    }
    .controls {
      display: flex;
      flex-direction: column;
      gap: 12px;
      padding: 12px 16px 4px;
    }
    .modes {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(72px, 1fr));
      gap: 6px;
    }
    .mode {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
      padding: 10px 4px 8px;
      border-radius: 12px;
      background: var(--mvc-surface);
      font-size: 0.78rem;
      line-height: 1.15;
      text-align: center;
    }
    .mode ha-icon {
      --mdc-icon-size: 22px;
    }
    .mode.on {
      background: var(--mvc-accent);
      color: var(--mvc-on-accent);
      opacity: 1;
    }
    .row-title {
      display: flex;
      align-items: baseline;
      gap: 8px;
      font-size: 0.8rem;
      font-weight: 500;
      color: var(--secondary-text-color);
      margin-bottom: 4px;
    }
    .hint {
      font-weight: 400;
      font-size: 0.75rem;
    }
    .segmented {
      display: flex;
      padding: 3px;
      gap: 2px;
      border-radius: 10px;
      background: var(--mvc-surface);
    }
    .segmented button {
      flex: 1;
      min-width: 0;
      padding: 7px 4px;
      border-radius: 8px;
      font-size: 0.85rem;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .segmented button.on {
      background: var(--card-background-color, #fff);
      color: var(--mvc-accent);
      font-weight: 600;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.18);
      opacity: 1;
    }
    .segmented.locked button.on {
      color: inherit;
    }
    .note {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 12px;
      border-radius: 10px;
      background: color-mix(in srgb, var(--mvc-accent) 12%, transparent);
      font-size: 0.85rem;
    }
    .note ha-icon {
      color: var(--mvc-accent);
    }
    .actions {
      display: flex;
      gap: 8px;
      padding: 12px 16px 0;
    }
    button.primary {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      min-height: 44px;
      padding: 0 16px;
      border-radius: 999px;
      background: var(--mvc-accent);
      color: var(--mvc-on-accent);
      font-weight: 600;
      font-size: 0.95rem;
    }
    button.primary ha-icon {
      --mdc-icon-size: 20px;
    }
    button.icon {
      flex: none;
      width: 44px;
      height: 44px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 50%;
      background: var(--mvc-surface);
    }
    button.icon ha-icon {
      --mdc-icon-size: 22px;
    }
    .coverage {
      margin: 12px 16px 0;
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
    .tools {
      display: flex;
      gap: 4px;
    }
    button.tool {
      position: relative;
      width: 40px;
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 50%;
      background: var(--mvc-surface);
    }
    button.tool ha-icon {
      --mdc-icon-size: 20px;
    }
    button.tool .badge {
      position: absolute;
      top: 4px;
      right: 4px;
      width: 10px;
      height: 10px;
      border-radius: 50%;
      border: 2px solid var(--card-background-color, #fff);
      background: var(--warning-color, #ffa000);
    }
    button.tool .badge.due {
      background: var(--error-color, #db4437);
    }
    .segmented.targets {
      margin: 0 16px 8px;
    }
    .segmented.targets button {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
    }
    .segmented.targets ha-icon {
      --mdc-icon-size: 18px;
    }
    .overlay.drawing {
      touch-action: none;
      cursor: crosshair;
    }
    .overlay .zone rect {
      fill: color-mix(in srgb, var(--mvc-accent) 22%, transparent);
      stroke: var(--mvc-accent);
      stroke-width: 2px;
      stroke-dasharray: 6 4;
      cursor: move;
    }
    .overlay .zone circle {
      pointer-events: all;
      fill: var(--mvc-accent);
      stroke: #fff;
      stroke-width: 2px;
      cursor: nwse-resize;
    }
    .overlay .zone .delete circle {
      fill: var(--error-color, #db4437);
      cursor: pointer;
    }
    .overlay .zone .delete path {
      stroke: #fff;
      stroke-width: 2px;
      stroke-linecap: round;
      pointer-events: none;
    }
    .overlay text.zone-label {
      text-anchor: start;
      fill: var(--mvc-accent);
    }
    .overlay .target path {
      fill: var(--error-color, #db4437);
      stroke: #fff;
      stroke-width: 1.5px;
    }
    .overlay .target circle.dot {
      fill: #fff;
    }
    .overlay .target circle.ring {
      fill: color-mix(in srgb, var(--error-color, #db4437) 18%, transparent);
      stroke: var(--error-color, #db4437);
      stroke-width: 1.5px;
      stroke-dasharray: 4 3;
    }
    .hint-line {
      flex: 1;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      min-height: 34px;
      font-size: 0.875rem;
      color: var(--secondary-text-color);
      white-space: normal;
    }
    button.secondary {
      flex: none;
      display: flex;
      align-items: center;
      gap: 6px;
      min-height: 44px;
      padding: 0 14px;
      border-radius: 999px;
      background: color-mix(in srgb, var(--mvc-accent) 14%, transparent);
      color: var(--mvc-accent);
      font-weight: 600;
    }
    .warning {
      padding: 12px 16px;
      color: var(--error-color, #db4437);
    }
  `,
  ];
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
    description: "Steuerung, Karte, Wartung und Station für MOVA-Roboter – auf Basis des Add-ons MOVA Local von JustAnotherPU",
    preview: false,
    documentationURL: "https://github.com/hubelbubel/ha-mova-vacuum-card",
  } as { type: string });
  console.info(`%c MOVA Vacuum Card ${VERSION} `, "background:#2a78d6;color:#fff;border-radius:4px");
}
