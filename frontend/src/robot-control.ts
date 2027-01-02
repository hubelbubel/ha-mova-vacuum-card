/**
 * Steuerung eines Roboters: Karte der Wohnung mit Räumen, Zonen und Punkt, Reinigungsart,
 * CleanGenius, Saugkraft, Wasser, Durchgänge, Start/Pause/Stopp/Station, Fortschritt, Fehler,
 * Favoriten und Planen (mit ihren Dialogen).
 *
 * Ein Baustein für Karte und Seitenleiste: `mode` „voll“ (Karte, eine Spalte), „kompakt“ (ohne
 * Karte und Einstellungen) oder „seite“ (Seitenleiste; breit: Karte links, Steuerung rechts).
 */
import { LitElement, css, html, nothing, svg, type PropertyValues } from "lit";
import { property, query, state } from "lit/decorators.js";
import { live } from "lit/directives/live.js";
import {
  MAX_ZONES,
  RUNNING,
  clampRepeats,
  gotoAction,
  normZone,
  primaryAction,
  segmentList,
  serviceFor,
  roomsByName,
  toggleRoom,
  type Primary,
  type Target,
  type Zone,
} from "./actions";
import { GROUPS, REQUIRED, resolve, routeOptions, type Group, type Key, type Robot } from "./entities";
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
import { optionLabel, roomText, stateLabel, t, type UiKey } from "./i18n";
import {
  MAP_DARK,
  MAP_LIGHT,
  affineFrom,
  apply,
  mergeTrack,
  mix,
  parseColour,
  trackFrom,
  trackLines,
  type Affine,
  type CalibrationPoint,
  type Palette,
  type Rgb,
  type Track,
  type TrackLine,
  type TrackReply,
} from "./map";
import { trackLegend, trackShapes, trackStyles } from "./track-view";
import { MapPainter } from "./map-painter";
import { duration, runs, totalMinutes, type Run } from "./stats";
import { settingOption } from "./settings-catalog";
import { WETNESS_PRESETS, wetnessZone } from "./wetness";
import { when } from "./stats-view";
import { panelPath } from "./panel-route";
import { heroHeader } from "./header";
import { baseStyles, headerStyles } from "./styles";
import type { Pose, Room } from "./types";
import { hasTidyMap, mapCamera, setTidyWanted, tidyWanted } from "./tidy-map";
import { VERSION } from "./version";

const DONE: Rgb = [67, 160, 71];

const MODE_ICONS: Record<string, string> = {
  sweeping: "mdi:robot-vacuum",
  mopping: "mdi:water",
  sweeping_and_mopping: "mdi:robot-vacuum-variant",
  mopping_after_sweeping: "mdi:debug-step-over",
};

type TargetKind = Target["kind"];
type DialogKind = "plan" | "favorite" | "save_favorite";
export type ControlMode = "voll" | "kompakt" | "seite";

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

/** Fahrweg der letzten fertigen Reinigung. */
interface LastTrack {
  start: number;
  track: Track;
}
/** So oft und in diesem Abstand nach dem letzten Fahrweg fragen; das Add-on braucht nach der Fahrt einen Moment. */
const LAST_TRIES = 3;
const LAST_RETRY_MS = 20_000;

export class MovaControl extends LitElement {
  @property({ attribute: false }) hass?: Hass;
  /** Sauger-Entität des Add-ons, etwa vacuum.mova_e40_ultra. */
  @property() vacuum = "";
  @property({ reflect: true }) mode: ControlMode = "voll";
  @state() private _selected: number[] = [];
  @state() private _repeats = 1;
  @state() private _mapVersion = 0;
  @state() private _target: TargetKind = "rooms";
  /** Aufgeräumte Karte zeigen (Option `map_clean` von MOVA Hub). */
  @state() private _tidy = tidyWanted();
  @state() private _zones: Zone[] = [];
  @state() private _point?: { x: number; y: number };
  @state() private _dialog?: DialogKind;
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
  /** Fahrweg der laufenden Reinigung (aus `mova_cockpit/fahrweg`). */
  @state() private _track?: Track;
  private _trackPose = "";
  private _trackBusy = false;
  private _trackLoaded = 0;
  /** Ohne Integration MOVA Cockpit für diesen Sauger gibt es keinen Fahrweg. */
  private _trackMissing = false;
  /** Letzte Reinigung: ihr Weg steht auf der Karte, solange keine läuft. */
  @state() private _last?: LastTrack;
  private _lastHistory?: unknown;
  private _lastRun?: Run;
  private _lastStart?: number;
  private _lastTries = 0;
  private _lastAsked = 0;
  /** Aufgeklappt: „Mehr“ (CleanGenius; undefined: offen, wenn es an ist), Mopp-Wäsche, Hilfe. */
  @state() private _moreOpen?: boolean;
  @state() private _washOpen = false;
  @state() private _helpOpen = false;
  /** Gezogene Regler, bis der Roboter den Wert bestätigt. */
  @state() private _draft: Partial<Record<Key, number>> = {};
  private _trackPathKey = "";
  private _trackPathLines: TrackLine[] = [];

  /** Anderer Roboter: Auswahl, Zonen und Punkt gelten nicht mehr. */
  protected willUpdate(changed: PropertyValues): void {
    if (changed.has("vacuum") && changed.get("vacuum") !== undefined) {
      this._selected = [];
      this._zones = [];
      this._point = undefined;
      this._dialog = undefined;
    }
    if (changed.has("vacuum")) {
      this._robotKey = "";
      this._track = undefined;
      this._trackPose = "";
      this._trackMissing = false;
      this._moreOpen = undefined;
      this._draft = {};
      this._last = undefined;
      this._lastHistory = undefined;
      this._lastStart = undefined;
    }
    if (changed.has("hass")) this._watchTrack();
  }

  /** Läuft eine Reinigung, den Fahrweg nachladen, sobald sich die Position ändert. */
  private _watchTrack(): void {
    const hass = this.hass;
    if (!hass || !this.vacuum || this.mode === "kompakt") return;
    if (!this._taskRunning()) {
      this._track = undefined;
      this._trackPose = "";
      this._watchLast(hass);
      return;
    }
    if (this._trackMissing || !hass.callWS) return;
    const mapId = this._resolved(hass).ids.map;
    const pose = JSON.stringify(mapId ? hass.states[mapId]?.attributes.vacuum_position : null);
    if (pose === this._trackPose || this._trackBusy) return;
    // Die genaue Spur kommt immer ganz: seltener holen, dazwischen reicht der Strich bis zum Roboter.
    if (this._track?.parts && Date.now() - this._trackLoaded < 6000) return;
    this._trackLoaded = Date.now();
    this._trackPose = pose;
    void this._loadTrack();
  }

  /** Den Weg der letzten Reinigung im Verlauf laden; fehlt er noch, später noch zweimal fragen. */
  private _watchLast(hass: Hass): void {
    if (!hass.callWS) return;
    const id = this._resolved(hass).ids.cleaning_history;
    const history = id ? hass.states[id]?.attributes : undefined;
    if (history !== this._lastHistory) {
      this._lastHistory = history;
      this._lastRun = runs(history as Record<string, unknown> | undefined).pop();
      const start = this._lastRun?.start;
      if (start !== this._lastStart) {
        this._lastStart = start;
        this._last = undefined;
        this._lastTries = 0;
        this._lastAsked = 0;
      }
    }
    if (this._lastStart === undefined || this._last || this._lastTries >= LAST_TRIES) return;
    if (Date.now() - this._lastAsked < LAST_RETRY_MS) return;
    this._lastAsked = Date.now();
    this._lastTries++;
    void this._loadLast(hass, this.vacuum, this._lastStart);
  }

  private async _loadLast(hass: Hass, vacuum: string, start: number): Promise<void> {
    try {
      const reply = await hass.callWS!<TrackReply>({ type: `${DOMAIN}/fahrweg`, sauger: vacuum, start, auftrag: true });
      const track = mergeTrack(undefined, reply, 0);
      if (track && vacuum === this.vacuum && start === this._lastStart)
        this._last = { start: reply.seit ?? start, track };
    } catch {
      // Kein Weg: Die Karte bleibt ohne Linie.
    }
  }

  private async _loadTrack(): Promise<void> {
    const hass = this.hass;
    if (!hass?.callWS) return;
    const vacuum = this.vacuum;
    const ask = (ab: number) => hass.callWS!<TrackReply>({ type: `${DOMAIN}/fahrweg`, sauger: vacuum, ab });
    this._trackBusy = true;
    try {
      const from = trackFrom(this._track);
      let track = mergeTrack(this._track, await ask(from), from);
      if (!track && from > 0) track = mergeTrack(undefined, await ask(0), 0);
      if (vacuum === this.vacuum && this._taskRunning()) this._track = track;
    } catch {
      if (vacuum === this.vacuum) this._trackMissing = true;
    } finally {
      this._trackBusy = false;
    }
  }

  /** Der gezeigte Fahrweg: der laufende, sonst der letzte; undefined, wenn er zu einer anderen Karte gehört. */
  private _shownTrack(map: MapInfo): Track | undefined {
    const track = this._taskRunning() ? this._track : this._last?.track;
    return track && (track.map === null || track.map === String(map.attrs.map_id ?? "")) ? track : undefined;
  }

  /** Fahrweg in Bildpixeln, bei einer laufenden Reinigung bis zur aktuellen Position. */
  private _trackLines(map: MapInfo, pose: Pose | null | undefined): TrackLine[] {
    const track = this._shownTrack(map);
    if (!track) return [];
    const running = this._taskRunning();
    if (!running) pose = undefined;
    const key = `${running ? "" : this._last?.start}|${map.key}|${track.version}|${track.points.length}|${track.parts ? this._trackLoaded : ""}|${pose?.x},${pose?.y}`;
    if (key !== this._trackPathKey) {
      this._trackPathKey = key;
      this._trackPathLines = trackLines(track, map.toImage, pose);
    }
    return this._trackPathLines;
  }

  /** Entitäten nur neu suchen, wenn sich die Menge der Entitäten geändert hat. */
  private _resolved(hass: Hass): Robot {
    const key = `${this.vacuum}|${Object.keys(hass.states).length}|${Object.keys(hass.entities ?? {}).length}`;
    if (!this._robot || key !== this._robotKey) {
      this._robot = resolve(hass, this.vacuum);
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

  private _vacuum(service: string): void {
    void this._call("vacuum", service, { entity_id: this.vacuum });
  }

  private _primary(action: Primary): void {
    const call = serviceFor(this.vacuum, action);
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
    if (!hass || !this.vacuum) return nothing;
    const vacuum = hass.states[this.vacuum];
    if (!vacuum) return html`<div class="warning">${t(hass, "entity_missing", { entity: this.vacuum })}</div>`;
    const robot = this._resolved(hass);
    const planner = plannerFor(hass, this.vacuum);
    if (this.mode === "kompakt") {
      return html`${this._problem(hass)} ${this._progress(hass, vacuum.state)} ${this._favorites(hass, planner, undefined)}
        ${this._actions(hass, vacuum.state, planner, undefined)} ${this._plans(hass, planner)} ${this._dialogs(hass, planner)}`;
    }
    const map = this._mapInfo(hass, robot);
    const job = planner ? this._currentJob(map) : undefined;
    const head =
      this.mode === "seite"
        ? heroHeader(hass, robot, String(vacuum.attributes.friendly_name ?? robot.prefix))
        : nothing;
    return html`${head} ${this._problem(hass)}
      <div class="layout">
        <div class="col-map">${this._map(hass, map)} ${this._rooms(hass, map)}</div>
        <div class="col-side">
          ${this._favorites(hass, planner, job)} ${this._progress(hass, vacuum.state)} ${this._controls(hass)}
          ${this._actions(hass, vacuum.state, planner, job)} ${this._plans(hass, planner)}
        </div>
      </div>
      ${this._coverage(hass, robot)} ${this._dialogs(hass, planner)}`;
  }

  /** Dialoge für Favoriten und Planen. */
  private _dialogs(hass: Hass, planner: Planner | undefined) {
    return html`<dialog
      aria-labelledby="dlg-title"
      style="color-scheme: ${hass.themes?.darkMode ? "dark" : "light"}"
      @close=${() => (this._dialog = undefined)}
      @click=${this._backdrop}
    >
      ${this._jobDialog(hass, planner)}
    </dialog>`;
  }

  // Favoriten und geplante Läufe (gespeichert und ausgeführt von der Integration)

  /** Auftrag aus der aktuellen Auswahl und den Einstellungen des Roboters. */
  private _currentJob(map: MapInfo | undefined): Job | undefined {
    const names = new Map((map?.rooms ?? []).map((r) => [r.room_id, roomText(this.hass, r.custom_name || r.name)]));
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
    void this._call(DOMAIN, "plan_loeschen", { sauger: this.vacuum, plan: id });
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
    if (await this._call(DOMAIN, service, { sauger: this.vacuum, ...data })) this._dialog = undefined;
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
    const id = mapCamera(hass, robot, this._tidy);
    const camera = id ? hass.states[id] : undefined;
    const picture = camera?.attributes.entity_picture as string | undefined;
    if (!camera || !picture || UNAVAILABLE.has(camera.state)) return undefined;
    const attrs = camera.attributes;
    const toImage = affineFrom(attrs.calibration_points as CalibrationPoint[] | undefined);
    const toMm = affineFrom(attrs.calibration_points as CalibrationPoint[] | undefined, true);
    if (!toImage || !toMm) return undefined;
    const rooms = Object.values((attrs.rooms ?? {}) as Record<string, Room>);
    const version = `${attrs.map_id ?? ""}|${attrs.updated_at ?? ""}`;
    const src = `${picture}${picture.includes("?") ? "&" : "?"}v=${encodeURIComponent(version)}`;
    const key = `${id}|${version}|${JSON.stringify(rooms.map((r) => [r.room_id, r.x, r.y]))}`;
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
    ${p.ready ? trackLegend(hass, this._trackLines(map, map.attrs.vacuum_position as Pose | null | undefined)) : nothing}
    ${this._lastCaption(hass, map)} ${this._taskRunning() ? nothing : this._mapTools(hass)} ${this._tidyToggle(hass)}`;
  }

  /** Zu welcher Reinigung der Weg auf der Karte gehört, wenn gerade keine läuft. */
  private _lastCaption(hass: Hass, map: MapInfo) {
    if (this._taskRunning() || !this._last || !this._shownTrack(map)) return nothing;
    const minutes = this._lastRun ? totalMinutes(this._lastRun, this._last.start) : 0;
    const text = [when(hass, this._last.start), minutes ? duration(minutes) : ""].filter(Boolean).join(" · ");
    return html`<div class="last-run">${t(hass, "track_last")}: ${text}</div>`;
  }

  /** Umschalter „Aufgeräumte Karte“, nur wenn das Add-on sie liefert. */
  private _tidyToggle(hass: Hass) {
    if (!this._robot || !hasTidyMap(hass, this._robot)) return nothing;
    return html`<div class="rooms">
      <button
        class="chip tidy ${this._tidy ? "active" : ""}"
        data-action="tidy-map"
        aria-pressed=${this._tidy}
        @click=${() => {
          this._tidy = !this._tidy;
          setTidyWanted(this._tidy);
        }}
      >
        <ha-icon icon=${this._tidy ? "mdi:check" : "mdi:auto-fix"}></ha-icon>${t(hass, "map_tidy")}
      </button>
    </div>`;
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
    const s = this.hass?.states[this.vacuum]?.state ?? "";
    return RUNNING.has(s) || s === "paused" || s === "returning";
  }

  private _overlay(map: MapInfo) {
    const { width: w, height: h } = this._painter;
    const scale = Math.max(w, h) / 360;
    const { selected } = this._highlighted(map);
    const pose = map.attrs.vacuum_position as Pose | null | undefined;
    const charger = map.attrs.charger_position as Pose | null | undefined;
    const editing = !this._taskRunning() && this._target === "zones";
    const track = this._trackLines(map, pose);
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
      ${trackShapes(track, map.toImage, 1.6 * scale, this._taskRunning() ? "" : "last")}
      ${map.rooms.map((room) => {
        const p = apply(map.toImage, { x: room.x, y: room.y });
        const order = selected.indexOf(room.room_id);
        const name = roomText(this.hass, room.custom_name || room.name);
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
    if (dialog && this._dialog && !dialog.open) {
      dialog.showModal();
      // Sonst bekommt der Knopf „Schließen“ den Fokus und damit einen goldenen Ring.
      dialog.querySelector("h2")?.focus();
    }
    else if (dialog && !this._dialog && dialog.open) dialog.close();
  }

  private _palette(map: MapInfo): { palette: Palette; key: string } {
    const dark = Boolean(this.hass?.themes?.darkMode);
    const theme = dark ? MAP_DARK : MAP_LIGHT;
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
      ${roomsByName(map.rooms, (name) => roomText(this.hass, name)).map((room) => {
        const on = selected.includes(room.room_id);
        const isDone = done.includes(room.room_id);
        return html`<button
          class="chip room-chip ${on ? "on" : ""} ${isDone ? "done" : ""}"
          data-room=${room.room_id}
          ?disabled=${running}
          @click=${() => (this._selected = toggleRoom(this._selected, room.room_id))}
        >
          ${isDone ? html`<ha-icon icon="mdi:check"></ha-icon>` : nothing}${roomText(this.hass, room.custom_name || room.name)}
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
            <span>${room ? t(hass, "now_in", { room: roomText(hass, room) }) : ""}</span>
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
    opts: { extra?: { value: string; label: string; on: boolean }; onPick?: (v: string) => void; options?: string[]; help?: boolean } = {},
  ) {
    const id = this._id(key);
    const entity = id ? hass.states[id] : undefined;
    if (!entity) return nothing;
    const options = opts.options ?? (entity.attributes.options as string[] | undefined) ?? [];
    const locked = UNAVAILABLE.has(entity.state);
    const extraOn = opts.extra?.on ?? false;
    const pick = opts.onPick ?? ((v: string) => this._select(key, v));
    return html`<div class="row">
      <div class="row-title">
        ${t(hass, title)}
        ${opts.help
          ? html`<button
              class="help"
              title=${t(hass, "help")}
              aria-label=${t(hass, "help")}
              aria-expanded=${this._helpOpen}
              @click=${() => (this._helpOpen = !this._helpOpen)}
            >
              <ha-icon icon="mdi:information-outline"></ha-icon>
            </button>`
          : nothing}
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
              ${settingOption(hass, key, o)}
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

  /** Zu den Raumeinstellungen in der Seitenleiste (Reiter Einstellungen). */
  private _openRooms = (): void => {
    history.pushState(null, "", panelPath(this.vacuum, "einstellungen"));
    window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
  };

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
      ${customOn
        ? html`<div class="note">
            <ha-icon icon="mdi:floor-plan"></ha-icon><span>${t(hass, "customized_active")}</span>
            <button class="note-link" data-action="room-settings" @click=${this._openRooms}>${t(hass, "room_settings")}</button>
          </div>`
        : geniusOn
        ? html`<div class="note"><ha-icon icon="mdi:creation"></ha-icon>${t(hass, "cleangenius_active")}</div>`
        : html`${this._segmented(hass, "suction", "suction_level", {
            extra: maxId ? { value: "max", label: t(hass, "max"), on: maxOn } : undefined,
            onPick: (v) => this._suction(v),
          })}
          ${sweepingOnly ? nothing : this._water(hass)}
          ${this._id("cleaning_route")
            ? this._segmented(hass, "route", "cleaning_route", { options: routeOptions(hass, this.vacuum, this._id("cleaning_route")!, mode?.state) })
            : sweepingOnly
            ? nothing
            : this._segmented(hass, "mopping_type", "mopping_type")}`}
      ${sweepingOnly && !geniusOn && !customOn ? nothing : this._mopWash(hass)}
      ${customOn ? nothing : this._more(hass, geniusOn)}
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

  /** Regler mit Entwurf: Beim Ziehen zählt der eigene Wert, bis der Roboter ihn bestätigt. */
  private _slider(hass: Hass, key: Key, label: string, text: (v: number) => string) {
    const id = this._id(key);
    const entity = id ? hass.states[id] : undefined;
    const current = numberOf(hass, id);
    if (!id || !entity || current === undefined) return nothing;
    const a = entity.attributes;
    const value = this._draft[key] ?? current;
    return html`<input
      type="range"
      data-key=${key}
      aria-label=${label}
      aria-valuetext=${text(value)}
      min=${Number(a.min ?? 0)}
      max=${Number(a.max ?? 100)}
      step=${Number(a.step ?? 1)}
      .value=${live(String(value))}
      @input=${(e: Event) => (this._draft = { ...this._draft, [key]: Number((e.target as HTMLInputElement).value) })}
      @change=${(e: Event) => void this._setNumber(key, Number((e.target as HTMLInputElement).value))}
    />`;
  }

  private async _setNumber(key: Key, value: number): Promise<void> {
    const id = this._id(key);
    if (!id) return;
    this._draft = { ...this._draft, [key]: value };
    const ok = await this._call("number", "set_value", { entity_id: id, value });
    // Der Roboter bestätigt nach etwa einer Sekunde; danach gilt wieder, was er meldet.
    window.setTimeout(
      () => {
        if (this._draft[key] === value) this._draft = { ...this._draft, [key]: undefined };
      },
      ok ? 4000 : 0,
    );
  }

  /** Wassermenge: Regler 1 bis 32 mit den Bereichen der App; ohne Feinstufe (oder gesperrt) die drei Stufen. */
  private _water(hass: Hass) {
    const current = numberOf(hass, this._id("wetness_level"));
    if (current === undefined) return this._segmented(hass, "water", "mop_pad_humidity");
    const value = this._draft.wetness_level ?? current;
    const zone = wetnessZone(value);
    return html`<div class="row">
      <div class="row-title">${t(hass, "water")}<span class="row-value">${value}</span></div>
      <div class="range">${this._slider(hass, "wetness_level", t(hass, "water"), (v) => `${optionLabel(hass, wetnessZone(v))}, ${v}`)}</div>
      <div class="zones">
        ${WETNESS_PRESETS.map(
          ([z, preset]) => html`<button
            class=${z === zone ? "on" : ""}
            aria-pressed=${z === zone}
            data-zone=${z}
            @click=${() => void this._setNumber("wetness_level", preset)}
          >
            ${optionLabel(hass, z)}
          </button>`,
        )}
      </div>
    </div>`;
  }

  /** Wann der Roboter beim Wischen die Mopps wäscht: nach Fläche, Zeit, Raum oder von selbst. */
  private _mopWash(hass: Hass) {
    const frequency = this._state("self_clean_frequency");
    if (frequency === undefined || UNAVAILABLE.has(frequency)) return nothing;
    const off = this._state("self_clean_enabled") === "off";
    const key: Key | undefined = frequency === "by_area" ? "self_clean_area" : frequency === "by_time" ? "self_clean_time" : undefined;
    const unit = key === "self_clean_time" ? "min" : "m²";
    const text = (v: number) => t(hass, "mop_wash_every", { value: `${v} ${unit}` });
    const current = key ? (this._draft[key] ?? numberOf(hass, this._id(key))) : undefined;
    const value = off ? t(hass, "mop_wash_off") : current !== undefined ? text(current) : settingOption(hass, "self_clean_frequency", frequency);
    return html`<div class="fold" data-fold="wash">
      <button class="fold-head" aria-expanded=${this._washOpen} @click=${() => (this._washOpen = !this._washOpen)}>
        <span>${t(hass, "mop_wash")}</span><span class="fold-value">${value}</span>
        <ha-icon icon=${this._washOpen ? "mdi:chevron-up" : "mdi:chevron-down"}></ha-icon>
      </button>
      ${this._washOpen
        ? html`<div class="fold-body">
            <div class="help-text">${t(hass, off ? "mop_wash_off_help" : "mop_wash_help")}</div>
            ${off
              ? nothing
              : html`${this._segmented(hass, "mop_wash_when", "self_clean_frequency")}
                  ${key && current !== undefined
                    ? html`<div class="range">
                        ${this._slider(hass, key, t(hass, "mop_wash"), text)}<span class="range-value">${current} ${unit}</span>
                      </div>`
                    : nothing}`}
          </div>`
        : nothing}
    </div>`;
  }

  /** „Mehr“: CleanGenius mit Ablauf und Erklärung. Offen, solange es an ist. */
  private _more(hass: Hass, geniusOn: boolean) {
    const genius = this._state("cleangenius");
    if (genius === undefined) return nothing;
    const open = this._moreOpen ?? geniusOn;
    return html`<div class="fold" data-fold="more">
      <button class="fold-head" aria-expanded=${open} @click=${() => (this._moreOpen = !open)}>
        <span>${t(hass, "more")}</span>
        <span class="fold-value">${geniusOn && !UNAVAILABLE.has(genius) ? `${t(hass, "cleangenius")}: ${optionLabel(hass, genius)}` : ""}</span>
        <ha-icon icon=${open ? "mdi:chevron-up" : "mdi:chevron-down"}></ha-icon>
      </button>
      ${open
        ? html`<div class="fold-body">
            ${this._segmented(hass, "cleangenius", "cleangenius", { help: true })}
            ${this._helpOpen ? html`<div class="help-text" id="genius-help">${t(hass, "cleangenius_help")}</div>` : nothing}
            ${geniusOn ? this._segmented(hass, "cleangenius_mode", "cleangenius_mode") : nothing}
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
      <div class="version">MOVA Cockpit ${VERSION}</div>
    </details>`;
  }

  static styles = [
    baseStyles,
    trackStyles,
    headerStyles,
    jobStyles,
    css`
    :host {
      display: block;
      container-type: inline-size;
    }
    @container (min-width: 720px) {
      :host([mode="seite"]) .layout {
        display: grid;
        grid-template-columns: minmax(0, 3fr) minmax(320px, 2fr);
        gap: 8px;
        align-items: start;
      }
      :host([mode="seite"]) .col-side {
        padding-top: 8px;
      }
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
      color: var(--ds-gold-text, var(--mvc-accent));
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
    .track-legend {
      margin: 0 18px 6px;
    }
    .last-run {
      margin: 0 18px 8px;
      font-size: 0.8rem;
      color: var(--secondary-text-color);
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
    /* Nur Anzeige, keine Auswahl: deshalb nicht gefüllt wie die Räume. */
    .chip.tidy ha-icon {
      --mdc-icon-size: 18px;
    }
    .chip.tidy.active {
      border-color: var(--mvc-accent);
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
      color: var(--ds-gold-text, var(--mvc-accent));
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
    /* „Tiefenreinigung“ braucht mehr Platz als die anderen Stufen. */
    .segmented[data-key="cleaning_route"] button {
      flex: 1 1 auto;
    }
    .segmented button.on {
      background: var(--card-background-color, #fff);
      color: var(--ds-gold-text, var(--mvc-accent));
      font-weight: 600;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.18);
      opacity: 1;
    }
    .row-value {
      margin-left: auto;
      color: var(--ds-gold-text, var(--mvc-accent));
      font-weight: 600;
      font-variant-numeric: tabular-nums;
    }
    .range {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .range input {
      flex: 1;
      min-width: 0;
      height: 32px;
      margin: 0;
      accent-color: var(--mvc-accent);
      touch-action: pan-y;
    }
    .range-value {
      min-width: 52px;
      text-align: right;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
    }
    .zones {
      display: flex;
      justify-content: space-between;
    }
    .zones button {
      padding: 6px 2px;
      font-size: 0.85rem;
      color: var(--secondary-text-color);
    }
    .zones button.on {
      color: var(--ds-gold-text, var(--mvc-accent));
      font-weight: 600;
    }
    .fold-head {
      display: flex;
      align-items: center;
      gap: 8px;
      width: 100%;
      min-height: 44px;
      padding: 0 12px;
      border-radius: 10px;
      background: var(--mvc-surface);
      font-size: 0.85rem;
      font-weight: 500;
      text-align: left;
    }
    .fold-value {
      margin-left: auto;
      color: var(--ds-gold-text, var(--mvc-accent));
    }
    .fold-body {
      display: flex;
      flex-direction: column;
      gap: 10px;
      padding: 10px 0 0;
    }
    .help-text {
      font-size: 0.85rem;
      line-height: 1.45;
      color: var(--secondary-text-color);
    }
    button.help {
      display: inline-flex;
      align-self: center;
      margin: -12px -8px;
      padding: 12px 8px;
      --mdc-icon-size: 18px;
      color: var(--ds-gold-text, var(--mvc-accent));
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
      color: var(--ds-gold-text, var(--mvc-accent));
    }
    .note span {
      flex: 1;
    }
    .note-link {
      flex: none;
      color: var(--ds-gold-text, var(--mvc-accent));
      font-weight: 500;
      padding: 4px 0;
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
      color: var(--ds-gold-text, var(--mvc-accent));
      font-weight: 600;
    }
    .warning {
      padding: 12px 16px;
      color: var(--error-color, #db4437);
    }
  `,
  ];
}
