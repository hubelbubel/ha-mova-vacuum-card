/**
 * Karte eines Roboters zum Ansehen und Bearbeiten (Seitenleiste, Reiter „Karte“).
 *
 * Alles kommt über die Integration (`mova_cockpit/karte_lesen`, `karte_aendern`) vom Add-on und braucht dessen
 * Fork ab 0.4.0. Gezeichnet wird als SVG in Roboter-Millimetern, die Rechnungen stehen in `map-edit.ts`. Beim
 * Bearbeiten geht nichts an den Roboter, bevor „Speichern“ gedrückt ist. Danach lädt der Roboter seine Karte neu
 * hoch; bis dahin nimmt das Add-on keine weitere Änderung an (409), deshalb wird der Reihe nach gewartet.
 */
import { LitElement, css, html, nothing, svg, type PropertyValues, type TemplateResult } from "lit";
import { property, query } from "lit/decorators.js";
import type { Hass } from "./hass";
import { lang } from "./i18n";
import { DOMAIN } from "./jobs";
import {
  ALL_KINDS,
  EDIT_NAMES,
  FURNITURE,
  KINDS,
  ROOM_TYPES,
  TURN,
  busy,
  canAdd,
  changes,
  corners,
  distance,
  drawing,
  fit,
  hit,
  itemsOf,
  moved,
  newItem,
  ok,
  refusal,
  requests,
  resized,
  roomAt,
  roomName,
  sizeText,
  toMap,
  toScreen,
  turned,
  unpack,
  zoom,
  type Drawing,
  type Item,
  type Kind,
  type MapData,
  type MapRoom,
  type Pt,
  type Res,
  type View,
} from "./map-edit";
import { ROOM_FIELDS, errorText, usesWater, valueLabel, type Room, type RoomField } from "./rooms";

type Mode = "ansehen" | "bearbeiten" | "raeume";
type Path = { map_id: number | null; length: number; segments: { type: string; points: Pt[]; line: string }[] };
type Drag =
  | { type: "pan"; view: View; start: Pt; far: boolean }
  | { type: "pinch"; view: View; gap: number; mid: Pt }
  | { type: "item"; item: Item; before: Item[]; start: Pt; far: boolean }
  | { type: "handle"; item: Item; n: number; before: Item[]; start: Pt; far: boolean }
  | { type: "cut"; n: number; start: Pt; far: boolean };
interface Sheet {
  title: string;
  body: () => unknown;
}

const POLL = 5000;
/** ms: so lange darf der Roboter brauchen, bis er seine geänderte Karte neu geschickt hat. */
const UPLOAD_WAIT = 120000;
const STEP = 2500;
/** Bildschirmpunkte: Reichweite des Fingers an einem Griff, neben einem Teil, und Wackeln beim Tippen. */
const HANDLE = 26;
const NEAR = 16;
const TAP = 6;
export const ADDON_URL = "https://github.com/hubelbubel/ha-mova-local";
const FLOORS: readonly (readonly [string, string, string])[] = [
  ["0", "Keine Angabe", "Not set"],
  ["1:0", "Holz, quer", "Wood, across"],
  ["1:90", "Holz, längs", "Wood, along"],
  ["2", "Fliesen", "Tiles"],
];
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
let uid = 0;

export class MovaMapEditor extends LitElement {
  @property({ attribute: false }) hass?: Hass;
  @property() vacuum = "";
  @property({ type: Boolean, reflect: true }) narrow = false;
  @query("svg.stage") private _stage?: SVGSVGElement;
  @query("dialog") private _dialog?: HTMLDialogElement;
  @query(".panel") private _panelEl?: HTMLElement;

  private _mode: Mode = "ansehen";
  private _m?: MapData;
  private _grid?: Uint8Array;
  private _draw?: Drawing;
  /** Warum keine Karte da ist: Fehlercode der Integration, „keine_karte“ oder ein Text des Add-ons. */
  private _none?: string;
  private _items: Item[] = [];
  private _past: Item[][] = [];
  private _future: Item[][] = [];
  private _sel?: string;
  private _room?: number;
  private _roomData?: { rooms: any[]; customized_cleaning?: boolean | null; map?: boolean };
  private _merge?: number[];
  private _split?: { room: number; line: [Pt, Pt] };
  private _path?: Path;
  private _history?: { n: number; time: number | null }[];
  private _from: "live" | number = "live";
  private _saving?: string;
  private _view?: View;
  private _least = 0;
  private _touched = false;
  private _sheet?: Sheet;
  private _drag?: Drag;
  private _touches = new Map<number, Pt>();
  /** Steigt beim Wechsel des Roboters: Antworten für den vorigen gelten nicht mehr. */
  private _round = 0;
  private _timer?: number;

  // Leben des Elements

  connectedCallback(): void {
    super.connectedCallback();
    window.addEventListener("resize", this._resize);
    window.addEventListener("beforeunload", this._unload);
    this.addEventListener("wheel", this._wheel, { passive: false });
    this._poll();
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    window.removeEventListener("resize", this._resize);
    window.removeEventListener("beforeunload", this._unload);
    this.removeEventListener("wheel", this._wheel);
    clearTimeout(this._timer);
    this._round++;
    this._saving = undefined;
  }

  protected willUpdate(changed: PropertyValues): void {
    if (changed.has("hass")) this.toggleAttribute("hell", this.hass?.themes?.darkMode === false);
    if (changed.has("vacuum")) this._reset();
  }

  protected updated(): void {
    const top = this.getBoundingClientRect().top + window.scrollY;
    const height = `${Math.max(440, Math.round(window.innerHeight - top - (this.narrow ? 92 : 28)))}px`;
    if (this.style.height !== height) {
      this.style.height = height;
      if (!this._touched) requestAnimationFrame(this._resize);
    }
    if (this._sheet && this._dialog && !this._dialog.open) this._dialog.showModal();
    else if (!this._sheet && this._dialog?.open) this._dialog.close();
    if (this._m && !this._view) {
      this._fit();
      this.requestUpdate();
    }
  }

  private _reset(): void {
    this._round++;
    this._m = this._grid = this._draw = this._none = undefined;
    this._items = [];
    this._past = [];
    this._future = [];
    this._sel = this._room = this._roomData = this._merge = this._split = undefined;
    this._path = this._history = this._saving = this._view = this._sheet = this._drag = undefined;
    this._from = "live";
    this._touched = false;
    this._touches.clear();
    void this._refresh();
  }

  /** Ungespeicherte Änderungen oder eine laufende Übertragung? */
  get dirty(): boolean {
    return !!this._saving || (!!this._m && changes(this._m, this._items) > 0);
  }

  /** Fragt nach, bevor ungespeicherte Änderungen verloren gehen. */
  leave(fn: () => void): void {
    if (this._saving) this._toast(this._l("Bitte warten, bis gespeichert ist.", "Please wait until it is saved."));
    else if (!this.dirty) fn();
    else
      this._ask(
        this._l("Änderungen verwerfen?", "Discard changes?"),
        this._l("Die Änderungen auf der Karte sind noch nicht gespeichert.", "The changes on the map are not saved yet."),
        this._l("Verwerfen", "Discard"),
        () => {
          this._items = this._m ? itemsOf(this._m) : [];
          this._past = [];
          this._future = [];
          this._sel = undefined;
          fn();
        },
      );
  }

  private _unload = (e: BeforeUnloadEvent): void => {
    if (this.dirty) e.preventDefault();
  };

  private _poll(): void {
    clearTimeout(this._timer);
    this._timer = window.setTimeout(async () => {
      if (!document.hidden && !this._saving && !this._drag && this.hass) await this._refresh();
      if (this.isConnected) this._poll();
    }, POLL);
  }

  // Texte und Meldungen

  private get _de(): boolean {
    return lang(this.hass) === "de";
  }

  private _l(de: string, en: string): string {
    return this._de ? de : en;
  }

  private _p(pair: readonly [string, string]): string {
    return pair[this._de ? 0 : 1];
  }

  private _when(seconds: number): string {
    return new Date(seconds * 1000).toLocaleString(this._de ? "de-DE" : "en-GB", {
      weekday: "short",
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  private _toast(message: string): void {
    this.dispatchEvent(new CustomEvent("hass-notification", { detail: { message }, bubbles: true, composed: true }));
  }

  // Laden

  private async _ws(msg: Record<string, unknown>): Promise<Res> {
    try {
      return await this.hass!.callWS!<Res>({ ...msg, sauger: this.vacuum });
    } catch (err) {
      return { status: 0, daten: { code: (err as { code?: string })?.code ?? "keine_verbindung" } };
    }
  }

  private _get(was: string, mehr: Record<string, unknown> = {}): Promise<Res> {
    return this._ws({ type: `${DOMAIN}/karte_lesen`, was, ...mehr });
  }

  private _post(was: string, daten: Record<string, unknown>): Promise<Res> {
    return this._ws({ type: `${DOMAIN}/karte_aendern`, was, daten });
  }

  private async _loadMap(force: boolean): Promise<void> {
    const mine = this._round;
    const res = await this._get("karte");
    if (mine !== this._round) return;
    if (!ok(res)) {
      if (!this._m) this._none = res.daten?.code ?? refusal(res, this._de);
      return;
    }
    const m = res.daten as MapData;
    if (!m.map) {
      this._m = this._draw = undefined;
      this._none = "keine_karte";
      return;
    }
    const old = this._m;
    const sameMap = !!old && old.map_id === m.map_id;
    if (old && sameMap && m.version === old.version && !force) {
      this._m = { ...old, robot: m.robot, destructive_enabled: m.destructive_enabled };
      return;
    }
    const g = await this._get("raster");
    // Hat sich die Karte dazwischen geändert, liest die nächste Runde sie.
    if (mine !== this._round || !ok(g) || g.daten.version !== m.version) return;
    const keep = !force && sameMap && changes(old!, this._items) > 0;
    // Die eigenen, ungespeicherten Änderungen beziehen sich auf die alten Teile.
    if (keep && JSON.stringify(itemsOf(m)) !== JSON.stringify(itemsOf(old!))) return;
    this._m = m;
    this._none = undefined;
    this._grid = unpack(g.daten.cells, m.width * m.height);
    this._draw = drawing(m, this._grid);
    if (!keep) {
      this._items = itemsOf(m);
      this._past = [];
      this._future = [];
      if (!this._items.some((i) => i.uid === this._sel)) this._sel = undefined;
    }
    if (!this._view || !sameMap || !this._touched) this._fit();
  }

  private async _loadPath(): Promise<void> {
    const mine = this._round;
    const from = this._from;
    const res = await this._get("spur", from === "live" ? {} : { verlauf: from });
    if (mine !== this._round || from !== this._from) return;
    const d = ok(res) && res.daten.available ? res.daten : undefined;
    this._path = d && {
      map_id: d.map_id,
      length: d.length,
      segments: d.segments.map((s: { type: string; points: Pt[] }) => ({
        ...s,
        line: s.points.map((p) => `${p[0]},${-p[1]}`).join(" "),
      })),
    };
  }

  private async _loadRooms(): Promise<void> {
    const mine = this._round;
    const res = await this._get("raeume");
    if (mine === this._round && ok(res)) this._roomData = res.daten;
  }

  private async _loadHistory(): Promise<void> {
    const mine = this._round;
    const res = await this._get("verlauf");
    if (mine === this._round) this._history = ok(res) ? (res.daten.history_maps ?? []).filter((h: any) => h.path) : [];
  }

  private async _refresh(force = false): Promise<void> {
    if (!this.hass?.callWS || !this.vacuum) return;
    const mine = this._round;
    await this._loadMap(force);
    if (mine !== this._round) return;
    if (this._m) {
      const still = ["docked", "idle"].includes(this.hass.states[this.vacuum]?.state ?? "");
      await Promise.all([
        this._path && still && !force ? undefined : this._loadPath(),
        this._roomData && !force ? undefined : this._loadRooms(),
        this._history ? undefined : this._loadHistory(),
      ]);
    }
    if (mine === this._round) this.requestUpdate();
  }

  // Ausschnitt

  private _size(): Pt {
    const r = this._stage?.getBoundingClientRect();
    return [r?.width || 390, r?.height || 600];
  }

  /** Das Bedienfeld liegt neben der Karte, nicht darauf (wie in den Stilen). */
  private get _beside(): boolean {
    const [w, h] = this._size();
    return w >= 760 && w >= h;
  }

  private _fit(): void {
    if (!this._draw?.box || !this._stage) {
      this._view = undefined;
      return;
    }
    const [w, h] = this._size();
    const turn = this._m!.rotation && this._m!.rotation in TURN ? this._m!.rotation : 0;
    this._view = fit(this._draw.box, w, h, this._beside ? [70, 390, 24, 70] : [64, 16, Math.min(230, h * 0.4), 16], turn);
    this._least = this._view.k * 0.5;
    this._touched = false;
  }

  private _resize = (): void => {
    if (!this._touched) this._fit();
    this.requestUpdate();
  };

  private _zoomBy(f: number, at?: Pt): void {
    if (!this._view) return;
    const [w, h] = this._size();
    this._view = zoom(this._view, f, at ?? [w / 2, h / 2], this._least, 1);
    this._touched = true;
    this.requestUpdate();
  }

  private _wheel = (e: WheelEvent): void => {
    if (!this._view || !this._stage || !e.composedPath().includes(this._stage)) return;
    e.preventDefault();
    this._zoomBy(Math.exp(-e.deltaY / 400), this._local(e));
  };

  /** Schiebt die Karte hoch, wenn das Bedienfeld diesen Punkt verdeckt. */
  private async _reveal(point: Pt): Promise<void> {
    this.requestUpdate();
    await this.updateComplete;
    if (!this._view) return;
    const y = toScreen(this._view, point)[1];
    const free = this._size()[1] - (this._beside ? 20 : (this._panelEl?.offsetHeight ?? 0) + 40);
    if (y <= free) return;
    this._view = { ...this._view, y: this._view.y + free - y };
    this._touched = true;
    this.requestUpdate();
  }

  // Finger und Maus

  private _local(e: MouseEvent): Pt {
    const r = this._stage!.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  }

  private get _selected(): Item | undefined {
    return this._items.find((i) => i.uid === this._sel);
  }

  private _grab(p: Pt): Drag {
    const v = this._view!;
    const near = (q: Pt) => Math.hypot(q[0] - p[0], q[1] - p[1]) <= HANDLE;
    const base = { start: p, far: false };
    if (this._split) {
      const n = this._split.line.map((q) => toScreen(v, q)).findIndex(near);
      if (n >= 0) return { type: "cut", n, ...base };
    }
    const s = this._mode === "bearbeiten" && !this._saving ? this._selected : undefined;
    if (s?.box) {
      if (s.sized) {
        const n = corners(s).map((q) => toScreen(v, q)).findIndex(near);
        if (n >= 0) return { type: "handle", n, item: s, before: this._items, ...base };
      }
      if (!s.fixed && distance(s, toMap(v, p)) <= NEAR / v.k) return { type: "item", item: s, before: this._items, ...base };
    }
    return { type: "pan", view: v, ...base };
  }

  private _down = (e: PointerEvent): void => {
    if (!this._view || !this._stage) return;
    this._stage.setPointerCapture(e.pointerId);
    this._touches.set(e.pointerId, this._local(e));
    if (this._touches.size === 1) {
      this._drag = this._grab(this._local(e));
    } else if (this._touches.size === 2) {
      // Ein zweiter Finger heißt vergrößern, nicht verschieben.
      if (this._drag && "before" in this._drag) this._items = this._drag.before;
      const [a, b] = [...this._touches.values()];
      this._drag = {
        type: "pinch",
        view: this._view,
        gap: Math.hypot(a[0] - b[0], a[1] - b[1]) || 1,
        mid: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2],
      };
      this.requestUpdate();
    }
  };

  private _move = (e: PointerEvent): void => {
    const d = this._drag;
    if (!this._touches.has(e.pointerId) || !d || !this._view) return;
    const p = this._local(e);
    this._touches.set(e.pointerId, p);
    if (d.type === "pinch") {
      if (this._touches.size < 2) return;
      const [a, b] = [...this._touches.values()];
      const v = zoom(d.view, Math.hypot(a[0] - b[0], a[1] - b[1]) / d.gap, d.mid, this._least, 1);
      this._view = { ...v, x: v.x + (a[0] + b[0]) / 2 - d.mid[0], y: v.y + (a[1] + b[1]) / 2 - d.mid[1] };
      this._touched = true;
      this.requestUpdate();
      return;
    }
    const dx = p[0] - d.start[0];
    const dy = p[1] - d.start[1];
    if (!d.far && Math.hypot(dx, dy) < TAP) return;
    d.far = true;
    if (d.type === "pan") {
      this._view = { ...d.view, x: d.view.x + dx, y: d.view.y + dy };
      this._touched = true;
    } else if (d.type === "cut") {
      if (this._split) this._split.line[d.n] = toMap(this._view, p).map(Math.round) as Pt;
    } else {
      const a = toMap(this._view, d.start);
      const b = toMap(this._view, p);
      const now = d.type === "item" ? moved(d.item, b[0] - a[0], b[1] - a[1]) : resized(d.item, d.n, b);
      this._items = this._items.map((i) => (i.uid === now.uid ? now : i));
    }
    this.requestUpdate();
  };

  private _up = (e: PointerEvent): void => {
    const d = this._drag;
    if (!this._touches.delete(e.pointerId) || !d) return;
    if (d.type === "pinch") {
      if (!this._touches.size) this._drag = undefined;
      return;
    }
    this._drag = undefined;
    if (e.type === "pointercancel") {
      if ("before" in d) this._items = d.before;
      this.requestUpdate();
    } else if (!d.far) {
      this._tap(d.start);
    } else if ("before" in d) {
      const now = this._items;
      this._items = d.before;
      this._commit(now);
    }
  };

  private _tap(p: Pt): void {
    if (!this._m || !this._view) return;
    const at = toMap(this._view, p);
    if (this._mode === "bearbeiten" && !this._saving) {
      const i = hit(this._items, at, NEAR / this._view.k);
      this._sel = i?.uid;
      if (i?.box) void this._reveal([(i.box[0] + i.box[2]) / 2, i.box[1]]);
    } else if (this._mode === "raeume" && !this._split && !this._saving) {
      const id = roomAt(this._m, this._grid!, at);
      if (!this._merge) this._pickRoom(id ?? undefined);
      else if (id !== null) this._merge = this._merge.includes(id) ? this._merge.filter((r) => r !== id) : [...this._merge, id];
    }
    this.requestUpdate();
  }

  private _keys = (e: KeyboardEvent): void => {
    if (this._mode !== "bearbeiten" || this._saving) return;
    const s = this._selected;
    const far = e.shiftKey ? 100 : 10;
    const go = { ArrowLeft: [-far, 0], ArrowRight: [far, 0], ArrowUp: [0, far], ArrowDown: [0, -far] }[e.key];
    if ((e.key === "Delete" || e.key === "Backspace") && s && !s.fixed) this._remove(s);
    else if (go && s?.box && !s.fixed) this._replace(moved(s, go[0], go[1]));
    else if (e.key === "z" && (e.ctrlKey || e.metaKey)) this._step(e.shiftKey);
    else if (e.key === "Escape" && s) {
      this._sel = undefined;
      this.requestUpdate();
    } else return;
    e.preventDefault();
    e.stopPropagation();
  };

  // Bearbeiten (nichts geht hinaus vor „Speichern“)

  private _commit(items: Item[]): void {
    this._past.push(this._items);
    this._future = [];
    this._items = items;
    if (!this._selected) this._sel = undefined;
    this.requestUpdate();
  }

  private _replace(item: Item): void {
    this._commit(this._items.map((i) => (i.uid === item.uid ? item : i)));
  }

  private _step(forward: boolean): void {
    const [from, to] = forward ? [this._future, this._past] : [this._past, this._future];
    if (!from.length) return;
    to.push(this._items);
    this._items = from.pop()!;
    if (!this._selected) this._sel = undefined;
    this.requestUpdate();
  }

  private _add(kind: Kind, type?: number): void {
    const max = KINDS[kind].max;
    if (this._items.filter((i) => i.kind === kind).length >= max) {
      this._toast(this._l(`Mehr als ${max} davon nimmt der Roboter nicht an.`, `The robot takes no more than ${max} of these.`));
      return;
    }
    const [w, h] = this._size();
    const middle = toMap(this._view!, this._beside ? [(w - 380) / 2, h / 2] : [w / 2, Math.max(120, (h - 200) / 2)]);
    const aside = (uid % 5) * 150; // Mehrere neue verdecken einander nicht.
    const item = newItem(kind, `new${++uid}`, [middle[0] + aside, middle[1] - aside], type);
    this._sheet = undefined;
    this._sel = item.uid;
    this._commit([...this._items, item]);
  }

  private _remove(s: Item): void {
    this._commit(this._items.filter((i) => i !== s));
  }

  private _copy(s: Item): void {
    const own = s.kind === "furniture";
    const twin: Item = { ...moved(s, 300, -300), uid: `new${++uid}`, raw: null, from: null, id: null, angle: own ? s.angle : 0, sized: !own };
    this._sel = twin.uid;
    this._commit([...this._items, twin]);
  }

  // Senden

  private _say(text?: string): void {
    this._saving = text;
    this.requestUpdate();
  }

  /** Eine Änderung nach der anderen; true, wenn alle angenommen sind. */
  private async _send(list: { was: string; daten: Record<string, unknown> }[]): Promise<boolean> {
    const mine = this._round;
    let version: unknown = null;
    for (let n = 0; n < list.length; n++) {
      const end = Date.now() + UPLOAD_WAIT;
      const count = list.length > 1 ? ` ${n + 1}/${list.length}` : "";
      for (;;) {
        this._say(`${this._l("Speichert", "Saving")}${count} …`);
        const m = await this._get("karte");
        if (mine !== this._round) return false;
        if (ok(m)) version = m.daten.version;
        const res = await this._post(list[n].was, list[n].daten);
        if (mine !== this._round) return false;
        if (ok(res)) break;
        if (busy(res) && Date.now() < end) {
          await wait(STEP);
          if (mine !== this._round) return false;
          continue;
        }
        this._say();
        this._toast(this._refused(res));
        if (n) await this._refresh(true); // Die davor sind gespeichert.
        return false;
      }
    }
    this._say(this._l("Der Roboter übernimmt die Änderung …", "The robot is applying the change …"));
    const seen = await this._newVersion(version, UPLOAD_WAIT / 2);
    if (mine !== this._round) return false;
    this._say();
    await this._refresh(true);
    this._toast(
      seen
        ? this._l("Gespeichert.", "Saved.")
        : this._l("Gesendet. Der Roboter hat die Karte aber noch nicht neu geschickt.", "Sent, but the robot has not sent its map again yet."),
    );
    return true;
  }

  private async _newVersion(version: unknown, ms: number): Promise<boolean> {
    const mine = this._round;
    for (const end = Date.now() + ms; Date.now() < end && mine === this._round; ) {
      await wait(STEP / 2);
      const m = await this._get("karte");
      if (ok(m) && m.daten.version !== version) return true;
    }
    return false;
  }

  private _refused(res: Res): string {
    if (res.daten?.code === "unauthorized") return this._l("Das dürfen nur Administratoren.", "Only administrators may do this.");
    return refusal(res, this._de);
  }

  private async _save(): Promise<void> {
    this._sel = undefined;
    await this._send(requests(this._m!, this._items).map((r) => ({ was: r.route, daten: r.body })));
  }

  private _edit(was: string, daten: Record<string, unknown>): Promise<boolean> {
    this._sheet = undefined;
    return this._send([{ was, daten: { map_id: this._m!.map_id, ...daten } }]);
  }

  /** Umbau der Karte: Das Add-on will zuerst ein frisches Bild vom Roboter und sichert die Karte vorher selbst. */
  private async _rebuild(was: string, daten: Record<string, unknown>): Promise<void> {
    const mine = this._round;
    this._sheet = undefined;
    const { live_frame_id: frame, version, map_id } = this._m!;
    this._say(this._l("Holt eine frische Karte vom Roboter …", "Getting a fresh map from the robot …"));
    if (ok(await this._post("anfordern", {}))) {
      for (let i = 0; i < 10 && mine === this._round; i++) {
        const m = await this._get("karte");
        if (ok(m) && m.daten.live_frame_id != null && m.daten.live_frame_id !== frame) break;
        await wait(1000);
      }
    }
    if (mine !== this._round) return;
    this._say(this._l("Sichert die Karte und ändert sie …", "Backing up the map and changing it …"));
    const res = await this._post(was, { map_id, ...daten });
    if (ok(res)) await this._newVersion(version, 40000);
    if (mine !== this._round) return;
    this._merge = this._split = this._room = undefined;
    this._say();
    await this._refresh(true);
    this._toast(ok(res) ? this._l("Fertig.", "Done.") : this._refused(res));
  }

  // Zeichnen

  private _shape(i: Item) {
    const b = i.box!;
    const cls = `item ${i.kind}${i.uid === this._sel ? " sel" : ""}${i.fixed ? " fixed" : ""}`;
    if (KINDS[i.kind].shape === "line") return svg`<line class=${cls} x1=${b[0]} y1=${-b[1]} x2=${b[2]} y2=${-b[3]}></line>`;
    const [w, h, x, y] = [b[2] - b[0], b[3] - b[1], b[0], -b[3]];
    if (i.round) return svg`<ellipse class=${cls} cx=${x + w / 2} cy=${y + h / 2} rx=${w / 2} ry=${h / 2}></ellipse>`;
    const turn = i.kind !== "furniture" && i.angle % 180 ? `rotate(${-i.angle} ${x + w / 2} ${y + h / 2})` : "";
    return svg`<rect class=${cls} x=${x} y=${y} width=${w} height=${h} rx=${Math.min(60, w / 5, h / 5)} transform=${turn}></rect>`;
  }

  private _world() {
    const m = this._m!;
    const d = this._draw!;
    const top = this._selected;
    const order = (i: Item) => ["carpet", "furniture"].indexOf(i.kind);
    const sorted = this._items.filter((i) => i.box && i !== top).sort((a, b) => order(b) - order(a));
    const path = this._mode === "ansehen" && this._path && !this._otherMap ? this._path.segments : [];
    return svg`<path class="base" d=${d.base}></path>
      ${Object.entries(d.rooms).map(([key, shape]) => {
        const id = Number(key);
        const r = m.rooms.find((x) => x.id === id);
        const on = this._mode === "raeume" && (this._merge ? this._merge.includes(id) : this._room === id);
        return svg`<path class=${`room c${(r?.color ?? 0) % 4}${r?.hidden ? " hidden-room" : ""}${on ? " on" : ""}`} data-room=${id} d=${shape}></path>`;
      })}
      ${path.map((s) => svg`${s.type !== "sweep" ? svg`<polyline class="wet" points=${s.line}></polyline>` : nothing}
        <polyline class=${`way ${s.type}`} points=${s.line}></polyline>`)}
      <g class=${this._mode === "bearbeiten" ? "" : "quiet"}>${sorted.map((i) => this._shape(i))}${top?.box ? this._shape(top) : nothing}</g>`;
  }

  /** Was auf dem Bildschirm seine Größe behält: Namen, Station, Roboter, Griffe. */
  private _over() {
    const m = this._m!;
    const v = this._view!;
    const at = (p: Pt) => toScreen(v, p);
    const handle = ([x, y]: Pt) => svg`<circle class="handle" cx=${x} cy=${y} r="9"></circle>`;
    const dock = m.charger && at([m.charger.x, m.charger.y]);
    const bot = m.robot && this._mode === "ansehen" ? at([m.robot.x, m.robot.y]) : undefined;
    const s = this._mode === "bearbeiten" ? this._selected : undefined;
    const cut = this._split?.line.map(at);
    return svg`${m.rooms.map((r) => {
        if (r.x === null || r.y === null || r.hidden) return nothing;
        if (r.x0 !== null && Math.min(r.x1! - r.x0, r.y1! - r.y0!) * v.k < 26) return nothing;
        const [x, y] = at([r.x, r.y]);
        return svg`<text class=${`name${this._mode === "bearbeiten" ? " soft" : ""}`} x=${x} y=${y + 4}>${roomName(r, this._de)}</text>`;
      })}
      ${dock
        ? svg`<g class="dock" transform=${`translate(${dock[0]} ${dock[1]})`}><rect x="-9" y="-9" width="18" height="18" rx="5"></rect>
            <path d="M1.5 -6 -4 1h3.5L-1.5 6 4 -1H.5z"></path></g>`
        : nothing}
      ${bot
        ? svg`<g class="bot" transform=${`translate(${bot[0]} ${bot[1]}) rotate(${v.turn - (m.robot!.a ?? 0)})`}><circle r="11"></circle>
            <circle class="eye" r="4"></circle><path d="M7 -4 10 0 7 4"></path></g>`
        : nothing}
      ${s?.box && s.sized ? corners(s).map((c) => handle(at(c))) : nothing}
      ${cut ? svg`<line class="cut" x1=${cut[0][0]} y1=${cut[0][1]} x2=${cut[1][0]} y2=${cut[1][1]}></line>${cut.map(handle)}` : nothing}`;
  }

  private get _otherMap(): boolean {
    // Der Roboter vergibt beim Ändern einer Karte neue Nummern: Eine unbekannte Nummer sagt nichts.
    const id = this._path?.map_id;
    return this._from !== "live" && id !== this._m!.map_id && !!this._m!.maps?.some((x) => x.map_id === id);
  }

  // Bausteine

  private _button(label: string, icon: string, run: () => void, cls = "", off = false) {
    return html`<button class="btn ${cls}" ?disabled=${off} @click=${run}><ha-icon icon=${icon}></ha-icon>${label}</button>`;
  }

  private _round_(label: string, icon: string, run: () => void, off = false) {
    return html`<button class="round" aria-label=${label} title=${label} ?disabled=${off} @click=${run}><ha-icon icon=${icon}></ha-icon></button>`;
  }

  private _choice<T>(label: string, options: readonly (readonly [T, string])[], value: T, pick: (v: T) => void, key = "") {
    return html`<div class="choice" role="group" aria-label=${label} data-key=${key}>
      ${options.map(([v, text]) => html`<button aria-pressed=${v === value} @click=${() => (v === value ? undefined : pick(v))}>${text}</button>`)}
    </div>`;
  }

  private _line(name: string, sub: string, icon: string, run: () => void) {
    return html`<button class="line" @click=${run}>
      <ha-icon icon=${icon}></ha-icon><span class="grow"><strong>${name}</strong><small>${sub}</small></span><ha-icon icon="mdi:chevron-right"></ha-icon>
    </button>`;
  }

  private _open(title: string, body: () => unknown): void {
    this._sheet = { title, body };
    this.requestUpdate();
  }

  private _close = (): void => {
    this._sheet = undefined;
    this.requestUpdate();
  };

  /** Rückfrage; mit `typed` muss dieser Name eingetippt werden. */
  private _ask(title: string, text: string, action: string, run: () => void, typed?: string): void {
    let ready = typed === undefined;
    this._open(
      title,
      () => html`<p class="sub">${text}</p>
        ${typed === undefined
          ? nothing
          : html`<label class="field"><span>${this._l("Zur Bestätigung eintippen:", "Type to confirm:")} <b>${typed}</b></span>
              <input data-confirm autocomplete="off" @input=${(e: Event) => {
                ready = (e.target as HTMLInputElement).value.trim().toLowerCase() === typed.toLowerCase();
                this.requestUpdate();
              }} /></label>`}
        <div class="row end">
          ${this._button(this._l("Abbrechen", "Cancel"), "mdi:close", this._close)}
          ${this._button(action, "mdi:check", () => {
            this._close();
            run();
          }, "gold", !ready)}
        </div>`,
    );
  }

  // Darstellung

  protected render() {
    if (!this.hass) return nothing;
    const v = this._view;
    const admin = this.hass.user?.is_admin !== false;
    const modes: [Mode, string][] = [
      ["ansehen", this._l("Ansehen", "View")],
      ["bearbeiten", this._l("Bearbeiten", "Edit")],
      ["raeume", this._l("Räume", "Rooms")],
    ];
    const [c, s] = v ? TURN[v.turn] : [1, 0];
    return html`
      <svg class="stage" tabindex="0" aria-label=${this._l("Karte", "Map")} @pointerdown=${this._down} @pointermove=${this._move}
        @pointerup=${this._up} @pointercancel=${this._up} @keydown=${this._keys}>
        ${this._m && this._draw && v
          ? svg`<g transform=${`matrix(${[c * v.k, s * v.k, -s * v.k, c * v.k, v.x, v.y].join(" ")})`}>${this._world()}</g><g>${this._over()}</g>`
          : nothing}
      </svg>
      ${this._m
        ? html`<div class="top">
              ${admin ? this._choice(this._l("Was tun?", "Mode"), modes, this._mode, (m) => this._setMode(m), "modus") : html`<span></span>`}
              ${admin ? this._round_(this._l("Karten und mehr", "Maps and more"), "mdi:dots-horizontal", () => this._menu()) : nothing}
            </div>
            <div class="tools">
              ${this._round_(this._l("Ganze Karte", "Whole map"), "mdi:fit-to-screen-outline", () => {
                this._fit();
                this.requestUpdate();
              })}
              <span class="mouse">
                ${this._round_(this._l("Größer", "Zoom in"), "mdi:plus", () => this._zoomBy(1.4))}
                ${this._round_(this._l("Kleiner", "Zoom out"), "mdi:minus", () => this._zoomBy(1 / 1.4))}
              </span>
            </div>
            <div class="panel">${this._saving ? html`<div class="wait" role="status"><span class="spin"></span>${this._saving}</div>` : this._panel()}</div>`
        : this._empty()}
      <dialog @close=${this._close} @click=${(e: Event) => (e.target === this._dialog ? this._close() : undefined)}>
        ${this._sheet
          ? html`<div class="sheet-head"><h2>${this._sheet.title}</h2>${this._round_(this._l("Schließen", "Close"), "mdi:close", this._close)}</div>
              <div class="sheet-body">${this._sheet.body()}</div>`
          : nothing}
      </dialog>
    `;
  }

  private _empty() {
    const why = this._none;
    if (!why) return html`<div class="empty"><span class="spin"></span></div>`;
    const texts: Record<string, [string, string]> = {
      altes_addon: [
        this._l("Dafür braucht es das neue Add-on", "This needs the new add-on"),
        this._l(
          "Karte bearbeiten und die genaue Fahrspur gibt es mit „MOVA Local (Fork)“ ab Version 0.4.0. Alles andere im Cockpit läuft auch mit dem bisherigen Add-on.",
          "Editing the map and the exact path need “MOVA Local (Fork)” 0.4.0 or later. Everything else works with the add-on you have.",
        ),
      ],
      unklar: [
        this._l("Roboter nicht zugeordnet", "Robot not matched"),
        this._l(
          "Das Add-on kennt keinen Roboter mit diesem Namen. Gib ihm im Add-on unter „Roboter“ denselben Namen wie dem Gerät in Home Assistant.",
          "The add-on has no robot of this name. Give it the same name there as the device has in Home Assistant.",
        ),
      ],
      unbekannt: [
        this._l("Roboter nicht eingerichtet", "Robot not set up"),
        this._l("Die Integration MOVA Cockpit kennt diesen Roboter noch nicht.", "The MOVA Cockpit integration does not know this robot yet."),
      ],
      keine_verbindung: [this._l("Keine Verbindung", "No connection"), this._l("Das Add-on MOVA Local antwortet nicht.", "The MOVA Local add-on does not answer.")],
      keine_karte: [
        this._l("Noch keine Karte", "No map yet"),
        this._l(
          "Der Roboter hat seine gespeicherte Karte noch nicht geschickt. Das macht er kurz nach dem Verbinden und nach jeder Reinigung.",
          "The robot has not sent its saved map yet. It does so shortly after connecting and after every clean.",
        ),
      ],
    };
    const [title, text] = texts[why] ?? [this._l("Karte nicht lesbar", "Map not readable"), why];
    return html`<div class="empty" data-grund=${why}>
      <ha-icon icon="mdi:floor-plan"></ha-icon><h2>${title}</h2><p>${text}</p>
      ${why === "altes_addon" ? html`<a class="btn gold" href=${ADDON_URL} target="_blank" rel="noreferrer">${this._l("Zum Add-on", "Open the add-on")}</a>` : nothing}
    </div>`;
  }

  private _setMode(mode: Mode): void {
    this._mode = mode;
    this._merge = this._split = this._sel = this._room = undefined;
    this.requestUpdate();
  }

  private _panel(): unknown {
    if (this._mode === "bearbeiten") return this._editPanel();
    return this._mode === "raeume" ? this._roomsPanel() : this._viewPanel();
  }

  private _viewPanel() {
    const past = this._history ?? [];
    const pick = (from: "live" | number) => {
      this._from = from;
      this._path = undefined;
      this.requestUpdate();
      void this._loadPath().then(() => this.requestUpdate());
    };
    const live = this._from === "live";
    const types = new Set(this._path?.segments.map((s) => s.type));
    const far = this._path
      ? this._l(`${Math.round(this._path.length)} m gefahren`, `${Math.round(this._path.length)} m driven`)
      : this._l("Keine Fahrspur", "No path");
    return html`<div><h2>${this._m!.name}</h2><p class="sub">${far}</p></div>
      ${past.length
        ? html`${this._choice(this._l("Fahrspur", "Path"), [[true, this._l("Letzte Fahrt", "Last run")], [false, this._l("Frühere Fahrten", "Earlier runs")]], live, (v) => pick(v ? "live" : past[0].n), "spur")}
            ${live
              ? nothing
              : html`<select aria-label=${this._l("Frühere Fahrt", "Earlier run")} @change=${(e: Event) => pick(Number((e.target as HTMLSelectElement).value))}>
                  ${past.map((h) => html`<option value=${h.n} ?selected=${h.n === this._from}>${h.time ? this._when(h.time) : `${this._l("Fahrt", "Run")} ${h.n + 1}`}</option>`)}
                </select>`}`
        : nothing}
      ${this._otherMap ? html`<p class="hint">${this._l("Diese Fahrt gehört zu einer anderen gespeicherten Karte.", "This run belongs to another saved map.")}</p>` : nothing}
      ${types.size
        ? html`<p class="legend">
            ${types.has("sweep") ? html`<span class="key">${this._l("Saugen", "Vacuuming")}</span>` : nothing}
            ${types.has("mop") ? html`<span class="key mop">${this._l("Wischen", "Mopping")}</span>` : nothing}
            ${types.has("sweep_and_mop") ? html`<span class="key both">${this._l("Saugen und Wischen", "Both")}</span>` : nothing}
          </p>`
        : nothing}`;
  }

  private _name(i: Item): string {
    return i.kind === "furniture" && i.type !== null && FURNITURE[i.type] ? this._p(FURNITURE[i.type][0]) : this._p(KINDS[i.kind].name);
  }

  private _editPanel() {
    const s = this._selected;
    const n = changes(this._m!, this._items);
    return html`${s
        ? html`<div class="head">
              <span class="badge ${s.kind}"><ha-icon icon=${KINDS[s.kind].icon}></ha-icon></span>
              <div class="grow"><h2>${this._name(s)}</h2><p class="sub">${sizeText(s, this._de)}</p></div>
              ${this._round_(this._l("Auswahl aufheben", "Deselect"), "mdi:close", () => {
                this._sel = undefined;
                this.requestUpdate();
              })}
            </div>
            ${s.kind === "carpet" && !s.fixed
              ? html`${this._choice(this._l("Flor", "Pile"), [[5, this._l("Langflor", "Long")], [6, this._l("Kurzflor", "Short")], [7, this._l("Anderer", "Other")]], s.type, (type) => this._replace({ ...s, type }))}
                ${this._choice(this._l("Form", "Shape"), [[false, this._l("Eckig", "Square")], [true, this._l("Rund", "Round")]], s.round, (round) => this._replace({ ...s, round }))}`
              : nothing}
            ${s.fixed
              ? html`<p class="hint">${this._l("Dieses Teil kann hier nur angezeigt werden.", "This item can only be shown here.")}</p>`
              : html`<div class="row">
                  ${s.kind === "furniture" ? this._button(this._l("Drehen", "Turn"), "mdi:rotate-left", () => this._replace(turned(s))) : nothing}
                  ${this._button(this._l("Kopieren", "Copy"), "mdi:content-copy", () => this._copy(s))}
                  ${this._button(this._l("Löschen", "Delete"), "mdi:delete-outline", () => this._remove(s), "danger")}
                </div>`}`
        : html`${this._button(this._l("Hinzufügen", "Add"), "mdi:plus", () => this._addSheet(), n ? "wide" : "gold wide")}
            ${n ? nothing : html`<p class="hint">${this._l("Antippen zum Auswählen, dann ziehen, an den Ecken vergrößern oder löschen.", "Tap to select, then drag, pull the corners or delete.")}</p>`}`}
      ${n || this._past.length || this._future.length
        ? html`<div class="savebar">
            ${this._round_(this._l("Rückgängig", "Undo"), "mdi:undo", () => this._step(false), !this._past.length)}
            ${this._round_(this._l("Wiederholen", "Redo"), "mdi:redo", () => this._step(true), !this._future.length)}
            <span class="grow sub">${n === 1 ? this._l("1 Änderung", "1 change") : this._l(`${n} Änderungen`, `${n} changes`)}</span>
            ${this._button(this._l("Speichern", "Save"), "mdi:check", () => void this._save(), "gold", !n)}
          </div>`
        : nothing}`;
  }

  private _addSheet(): void {
    const kinds = ALL_KINDS.filter((k) => canAdd(this._m!, k));
    const missing = ALL_KINDS.filter((k) => !kinds.includes(k));
    this._open(
      this._l("Was soll dazu?", "What to add?"),
      () => html`<div class="tiles">
          ${kinds.map(
            (k) => html`<button class="tile" data-kind=${k} @click=${() => (k === "furniture" ? this._furnitureSheet() : this._add(k))}>
              <span class="badge ${k}"><ha-icon icon=${KINDS[k].icon}></ha-icon></span>
              <span><strong>${this._p(KINDS[k].name)}</strong><small>${this._p(KINDS[k].hint)}</small></span>
            </button>`,
          )}
        </div>
        ${missing.length ? html`<p class="hint">${this._l("Von diesem Roboter nicht gemeldet:", "Not reported by this robot:")} ${missing.map((k) => this._p(KINDS[k].name)).join(", ")}</p>` : nothing}`,
    );
  }

  private _furnitureSheet(): void {
    const list = Object.entries(FURNITURE).sort((a, b) => this._p(a[1][0]).localeCompare(this._p(b[1][0])));
    this._open(
      this._l("Welches Möbel?", "Which furniture?"),
      () => html`<div class="tiles">
        ${list.map(
          ([type, [name, w, h]]) => html`<button class="tile" data-type=${type} @click=${() => this._add("furniture", Number(type))}>
            <span><strong>${this._p(name)}</strong><small>${w / 10} × ${h / 10} cm</small></span>
          </button>`,
        )}
      </div>`,
    );
  }

  // Räume

  private _pickRoom(id: number | undefined): void {
    this._room = id;
    const r = this._m!.rooms.find((x) => x.id === id);
    if (r && r.x !== null && r.y !== null) void this._reveal([r.x, r.y]);
    this.requestUpdate();
  }

  private _roomsPanel(): unknown {
    if (this._merge) return this._mergePanel();
    if (this._split) return this._splitPanel();
    const r = this._m!.rooms.find((x) => x.id === this._room);
    if (r) return this._roomPanel(r);
    const chip = (x: MapRoom, run: () => void, icon?: string) =>
      html`<button class="chip" data-room=${x.id} @click=${run}>${icon ? html`<ha-icon icon=${icon}></ha-icon>` : nothing}${roomName(x, this._de)}</button>`;
    const byName = [...this._m!.rooms].sort((a, b) => roomName(a, this._de).localeCompare(roomName(b, this._de)));
    const hidden = byName.filter((x) => x.hidden);
    return html`<div><h2>${this._l("Räume", "Rooms")}</h2><p class="sub">${this._l("Tippe einen Raum auf der Karte an.", "Tap a room on the map.")}</p></div>
      <div class="chips">${byName.filter((x) => !x.hidden).map((x) => chip(x, () => this._pickRoom(x.id)))}</div>
      ${hidden.length
        ? html`<div class="chips"><span class="hint">${this._l("Ausgeblendet:", "Hidden:")}</span>
            ${hidden.map((x) => chip(x, () => void this._edit("raum_verstecken", { room: x.id, hidden: false }), "mdi:eye-outline"))}</div>`
        : nothing}
      <div class="row">
        ${this._button(this._l("Räume verbinden", "Merge rooms"), "mdi:set-merge", () => {
          this._merge = [];
          this.requestUpdate();
        })}
        ${this._button(this._l("Reihenfolge", "Order"), "mdi:sort-numeric-ascending", () => this.dispatchEvent(new CustomEvent("raeume-einstellen", { bubbles: true, composed: true })))}
      </div>`;
  }

  private async _setValue(room: number, field: RoomField, value: number): Promise<void> {
    try {
      await this.hass!.callWS!({ type: `${DOMAIN}/raum_einstellen`, sauger: this.vacuum, raum: room, [field]: value });
    } catch (err) {
      const e = err as { code?: string; message?: string };
      this._toast(errorText(this.hass, e?.code, e?.message ?? String(err)));
    }
    await this._loadRooms();
    this.requestUpdate();
  }

  private _roomPanel(r: MapRoom) {
    const raw = this._roomData?.rooms.find((x) => x.id === r.id);
    const off = this._roomData?.customized_cleaning === false;
    const room = { art: raw?.mode ?? null, saugkraft: raw?.suction ?? null, wasser: raw?.water_level ?? null, durchgaenge: raw?.times ?? null } as Room;
    const fields = ROOM_FIELDS.filter(([f]) => room[f] !== null || f === "wasser").filter(
      ([f]) => (f !== "wasser" || usesWater(room)) && (f !== "saugkraft" || room.art !== 1),
    );
    const names: Record<RoomField, string> = {
      art: this._l("Reinigung", "Cleaning"),
      saugkraft: this._l("Saugkraft", "Suction"),
      wasser: this._l("Wasser", "Water"),
      durchgaenge: this._l("Durchgänge", "Passes"),
    };
    const area = r.x0 === null ? this._l("Ohne Fläche", "No area") : sizeText({ kind: "no_go", box: [r.x0, r.y0!, r.x1!, r.y1!] }, this._de);
    return html`<div class="head">
        <div class="grow"><h2>${roomName(r, this._de)}</h2><p class="sub">${area}</p></div>
        ${this._round_(this._l("Auswahl aufheben", "Deselect"), "mdi:close", () => this._pickRoom(undefined))}
      </div>
      ${raw && !off && room.saugkraft !== null
        ? html`<div class="settings">
            ${fields.map(
              ([f, values]) => html`<span>${names[f]}</span>${this._choice(names[f], values.map((v) => [v, valueLabel(this.hass, f, v, true)] as const), room[f], (v) => void this._setValue(r.id, f, v!), f)}`,
            )}
          </div>`
        : html`<p class="hint">${off
            ? this._l("Eigene Werte je Raum sind ausgeschaltet. Du schaltest sie unter „Einstellungen“ bei den Räumen ein.", "Settings per room are off. Turn them on under “Settings”, rooms.")
            : this._l("Saugkraft und Wasser je Raum erscheinen, sobald der Roboter seine aktuelle Karte geschickt hat.", "Suction and water per room appear once the robot has sent its current map.")}</p>`}
      <div class="row">
        ${this._button(this._l("Name und Art", "Name and type"), "mdi:pencil-outline", () => this._roomSheet(r))}
        ${this._button(this._l("Teilen", "Split"), "mdi:content-cut", () => this._startSplit(r))}
        ${this._button(this._l("Ausblenden", "Hide"), "mdi:eye-off-outline", () =>
          this._ask(
            this._l(`„${roomName(r)}“ ausblenden?`, `Hide “${roomName(r, false)}”?`),
            this._l("Der Raum wird dann nicht mehr angeboten und nicht gereinigt. Unter „Räume“ kannst du ihn wieder einblenden.", "The room is then no longer offered or cleaned. You can show it again under “Rooms”."),
            this._l("Ausblenden", "Hide"),
            () => {
              this._room = undefined;
              void this._edit("raum_verstecken", { room: r.id, hidden: true });
            },
          ),
        )}
      </div>`;
  }

  /** Ein Raum hat eine Art (dann benennt ihn der Roboter) oder einen eigenen Namen, nie beides. */
  private _roomSheet(r: MapRoom): void {
    const own = !ROOM_TYPES[r.type];
    const raw = this._roomData?.rooms.find((x) => x.id === r.id);
    const floorNow = raw?.material == null ? "" : raw.material === 1 ? `1:${raw.direction ?? 0}` : String(raw.material);
    let type = own ? "" : String(r.type);
    let name = own ? roomName(r, this._de) : "";
    let floor = floorNow;
    const save = async () => {
      this._close();
      if (floor && floor !== floorNow) {
        const [material, direction] = floor.split(":").map(Number);
        const res = await this._post("raum_boden", { room: r.id, material, ...(material === 1 ? { direction } : {}) });
        if (!ok(res)) this._toast(this._refused(res));
        await this._loadRooms();
        this.requestUpdate();
      }
      const wanted = name.trim();
      if (type === "" && wanted && (!own || wanted !== roomName(r, this._de))) await this._edit("raum_name", { room: r.id, name: wanted });
      else if (type !== "" && Number(type) !== r.type) await this._edit("raum_art", { room: r.id, type: Number(type) });
    };
    this._open(
      this._l("Raum bearbeiten", "Edit room"),
      () => html`<label class="field"><span>${this._l("Bezeichnung", "Label")}</span>
          <select data-feld="art" @change=${(e: Event) => {
            type = (e.target as HTMLSelectElement).value;
            this.requestUpdate();
          }}>
            <option value="" ?selected=${type === ""}>${this._l("Eigener Name", "Own name")}</option>
            ${Object.entries(ROOM_TYPES).map(([k, v]) => html`<option value=${k} ?selected=${type === k}>${this._p(v)}</option>`)}
          </select></label>
        ${type === ""
          ? html`<label class="field"><span>Name</span><input data-feld="name" maxlength="40" .value=${name} @input=${(e: Event) => (name = (e.target as HTMLInputElement).value)} /></label>`
          : nothing}
        <label class="field"><span>${this._l("Boden", "Floor")}</span>
          <select data-feld="boden" @change=${(e: Event) => (floor = (e.target as HTMLSelectElement).value)}>
            ${floorNow ? nothing : html`<option value="" selected>${this._l("Unbekannt", "Unknown")}</option>`}
            ${FLOORS.map(([k, de, en]) => html`<option value=${k} ?selected=${floor === k}>${this._l(de, en)}</option>`)}
          </select></label>
        <div class="row end">
          ${this._button(this._l("Abbrechen", "Cancel"), "mdi:close", this._close)}
          ${this._button(this._l("Speichern", "Save"), "mdi:check", () => void save(), "gold")}
        </div>`,
    );
  }

  /** Umbauten sind im Add-on ab Werk gesperrt. */
  private _locked() {
    if (this._m!.destructive_enabled) return nothing;
    return html`<p class="hint warn">${this._l(
      "Dafür muss in den Optionen des Add-ons „map_destructive“ eingeschaltet sein. Das schützt die Karte, denn dieser Schritt lässt sich nur über eine Sicherung zurücknehmen.",
      "This needs “map_destructive” in the add-on's options. It protects the map: this step can only be taken back from a backup.",
    )}</p>`;
  }

  private _mergePanel() {
    const rooms = this._merge!.map((id) => this._m!.rooms.find((r) => r.id === id)!).filter(Boolean);
    const names = rooms.map((r) => roomName(r, this._de));
    return html`<div><h2>${this._l("Räume verbinden", "Merge rooms")}</h2>
        <p class="sub">${names.length ? names.join(" + ") : this._l("Tippe benachbarte Räume an.", "Tap rooms next to each other.")}</p></div>
      ${this._locked()}
      <div class="row">
        ${this._button(this._l("Abbrechen", "Cancel"), "mdi:close", () => {
          this._merge = undefined;
          this.requestUpdate();
        })}
        ${this._button(this._l("Verbinden", "Merge"), "mdi:set-merge", () =>
          this._ask(
            this._l("Räume verbinden?", "Merge rooms?"),
            this._l(`${names.join(" und ")} werden zu einem Raum. Vorher wird die Karte gesichert.`, `${names.join(" and ")} become one room. The map is backed up first.`),
            this._l("Verbinden", "Merge"),
            () => void this._rebuild("verbinden", { rooms: rooms.map((r) => r.id), confirm: rooms[0].name }),
            names[0],
          ), "gold", rooms.length < 2 || !this._m!.destructive_enabled)}
      </div>`;
  }

  private _startSplit(r: MapRoom): void {
    if (r.x0 === null || r.y0 === null || r.x1 === null || r.y1 === null) return;
    const [x, y] = [(r.x0 + r.x1) / 2, (r.y0 + r.y1) / 2].map(Math.round);
    const flat = r.x1 - r.x0 < r.y1 - r.y0; // quer über die lange Seite
    this._split = { room: r.id, line: flat ? [[r.x0 - 100, y], [r.x1 + 100, y]] : [[x, r.y0 - 100], [x, r.y1 + 100]] };
    this.requestUpdate();
  }

  private _splitPanel() {
    const r = this._m!.rooms.find((x) => x.id === this._split!.room)!;
    const name = roomName(r, this._de);
    return html`<div><h2>${this._l(`„${name}“ teilen`, `Split “${name}”`)}</h2>
        <p class="sub">${this._l("Zieh die beiden Enden der Linie von Wand zu Wand.", "Drag both ends of the line from wall to wall.")}</p></div>
      ${this._locked()}
      <div class="row">
        ${this._button(this._l("Abbrechen", "Cancel"), "mdi:close", () => {
          this._split = undefined;
          this.requestUpdate();
        })}
        ${this._button(this._l("Teilen", "Split"), "mdi:content-cut", () =>
          this._ask(
            this._l(`„${name}“ teilen?`, `Split “${name}”?`),
            this._l("Der Raum wird an der Linie geteilt. Vorher wird die Karte gesichert.", "The room is split along the line. The map is backed up first."),
            this._l("Teilen", "Split"),
            () => void this._rebuild("teilen", { room: r.id, line: this._split!.line.flat(), confirm: r.name }),
            name,
          ), "gold", !this._m!.destructive_enabled)}
      </div>`;
  }

  // Gespeicherte Karten, Sicherungen, letzte Änderungen

  private _menu(): void {
    this._open(this._l("Karten und mehr", "Maps and more"), () => {
      const m = this._m!;
      return html`${m.maps?.length > 1
          ? html`<div class="chips">${m.maps.map(
              (x) => html`<button class="chip" aria-pressed=${x.selected} @click=${() => (x.selected ? undefined : this.leave(() => void this._select(x.map_id)))}>${x.name}</button>`,
            )}</div>`
          : nothing}
        <div class="lines">
          ${this._line(this._l("Karte umbenennen", "Rename map"), m.name, "mdi:pencil-outline", () => this._renameSheet())}
          ${this._line(this._l("Karte drehen", "Rotate map"), this._l("Um 90 Grad im Uhrzeigersinn", "By 90 degrees clockwise"), "mdi:rotate-right", () =>
            this.leave(() => {
              this._touched = false;
              void this._edit("karte_drehen", { rotation: ((m.rotation ?? 0) + 90) % 360 });
            }))}
          ${this._line(this._l("Sicherungen", "Backups"), this._l("Karte sichern und zurückholen", "Back up and restore the map"), "mdi:content-save-outline", () => void this._backups())}
          ${this._line(this._l("Letzte Änderungen", "Recent changes"), this._l("Gespeichertes zurücknehmen", "Take back what was saved"), "mdi:history", () => void this._edits())}
        </div>`;
    });
  }

  private async _select(map_id: number): Promise<void> {
    this._close();
    const res = await this._post("karte_waehlen", { map_id });
    this._toast(ok(res) ? this._l("Karte gewählt. Der Roboter schickt sie gleich.", "Map selected. The robot will send it shortly.") : this._refused(res));
  }

  private _renameSheet(): void {
    let name = this._m!.name;
    this._open(
      this._l("Karte umbenennen", "Rename map"),
      () => html`<label class="field"><span>Name</span><input data-feld="name" maxlength="40" .value=${name} @input=${(e: Event) => (name = (e.target as HTMLInputElement).value)} /></label>
        <div class="row end">
          ${this._button(this._l("Abbrechen", "Cancel"), "mdi:close", this._close)}
          ${this._button(this._l("Speichern", "Save"), "mdi:check", () => {
            if (name.trim()) this.leave(() => void this._edit("karte_name", { name: name.trim() }));
          }, "gold")}
        </div>`,
    );
  }

  /** „20261229T160000Z“ in Worten. */
  private _stamp(t: string): string {
    const d = Date.parse(t.replace(/^(\d{4})(\d\d)(\d\d)T(\d\d)(\d\d)(\d\d)Z$/, "$1-$2-$3T$4:$5:$6Z"));
    return Number.isNaN(d) ? t : this._when(d / 1000);
  }

  private _spin = () => html`<div class="wait"><span class="spin"></span></div>`;

  private async _backups(): Promise<void> {
    const title = this._l("Sicherungen", "Backups");
    this._open(title, this._spin);
    const res = await this._get("sicherungen");
    if (!this._sheet || !this._m) return;
    const list = ok(res) ? (res.daten.entries as any[]).filter((e) => e.kind === "archive" && e.map_id === this._m!.map_id) : [];
    this._open(
      title,
      () => html`<p class="hint">${this._l("Vor jedem Verbinden oder Teilen von Räumen sichert das Add-on die Karte von selbst.", "The add-on backs up the map by itself before rooms are merged or split.")}</p>
        ${this._button(this._l("Jetzt sichern", "Back up now"), "mdi:content-save-outline", () => void this._backup(), "gold wide")}
        ${this._locked()}
        <div class="lines">
          ${list.map(
            (e) => html`<div class="line"><span class="grow"><strong>${this._stamp(e.time)}</strong><small>${Math.round(e.size / 1024)} KB</small></span>
              ${this._button(this._l("Zurückholen", "Restore"), "mdi:backup-restore", () =>
                this._ask(
                  this._l("Karte zurückholen?", "Restore the map?"),
                  this._l(`Die Karte wird auf den Stand vom ${this._stamp(e.time)} gesetzt. Alles, was danach geändert wurde, geht verloren.`, `The map goes back to ${this._stamp(e.time)}. Everything changed since is lost.`),
                  this._l("Zurückholen", "Restore"),
                  () => void this._rebuild("zurueckholen", { name: e.name, confirm: this._m!.name }),
                  this._m!.name,
                ), "", !this._m!.destructive_enabled)}</div>`,
          )}
        </div>
        ${list.length ? nothing : html`<p class="hint">${this._l("Noch keine Sicherung dieser Karte.", "No backup of this map yet.")}</p>`}`,
    );
  }

  private async _backup(): Promise<void> {
    this._close();
    this._say(this._l("Der Roboter sichert die Karte …", "The robot is backing up the map …"));
    const res = await this._post("sichern", { map_id: this._m!.map_id });
    this._say();
    this._toast(ok(res) ? this._l("Karte gesichert.", "Map backed up.") : this._refused(res));
  }

  private async _edits(): Promise<void> {
    const title = this._l("Letzte Änderungen", "Recent changes");
    this._open(title, this._spin);
    const res = await this._get("aenderungen");
    if (!this._sheet) return;
    const all: any[] = ok(res) ? res.daten.edits : [];
    const next = all.find((e) => !e.undone && !e.sealed);
    this._open(
      title,
      () => html`<div class="lines">
          ${all.slice(0, 20).map(
            (e): TemplateResult => html`<div class="line ${e.undone ? "gone" : ""}">
              <span class="grow"><strong>${EDIT_NAMES[e.kind] ? this._p(EDIT_NAMES[e.kind]) : e.kind}</strong>
                <small>${this._when(e.t)}${e.undone ? this._l(", zurückgenommen", ", taken back") : e.sealed ? this._l(", vor einem Umbau der Karte", ", before the map was rebuilt") : ""}</small></span>
              ${e === next
                ? this._button(this._l("Zurücknehmen", "Take back"), "mdi:undo", () =>
                    this.leave(() => {
                      this._close();
                      void this._send([{ was: "zuruecknehmen", daten: { id: e.id } }]);
                    }))
                : nothing}
            </div>`,
          )}
        </div>
        ${all.length ? nothing : html`<p class="hint">${this._l("Hier stehen gespeicherte Änderungen. Die neueste lässt sich zurücknehmen.", "Saved changes appear here. The latest one can be taken back.")}</p>`}`,
    );
  }

  static styles = css`
    :host {
      display: block;
      position: relative;
      overflow: hidden;
      border-radius: var(--ds-radius-l);
      background: var(--ds-surface);
      border: 1px solid var(--ds-line);
      box-sizing: border-box;
      container-type: size;
      --wall: #8f897c;
      --floor: #302e2a;
      --c0: #43525f;
      --c1: #5e5139;
      --c2: #435a4b;
      --c3: #594a60;
      --way: #fff;
      --glas: rgba(42, 41, 37, 0.9);
    }
    :host([hell]) {
      --wall: #8a8474;
      --floor: #ded8ca;
      --c0: #c3d3df;
      --c1: #e8d7ae;
      --c2: #c4dbc9;
      --c3: #dccbe0;
      --way: #57534a;
      --glas: rgba(255, 253, 248, 0.93);
    }
    h2, p { margin: 0; }
    h2 { font-size: 1.05rem; font-weight: 650; overflow-wrap: anywhere; }
    button, input, select { font: inherit; color: inherit; }
    button { cursor: pointer; border: 0; background: none; padding: 0; -webkit-tap-highlight-color: transparent; }
    button:disabled { opacity: 0.4; cursor: default; }
    :focus-visible { outline: 2px solid var(--ds-gold); outline-offset: 2px; }
    svg.stage:focus-visible { outline-offset: -3px; }
    ha-icon { --mdc-icon-size: 20px; flex: none; }
    .grow { flex: 1; min-width: 0; }
    .stage {
      position: absolute; inset: 0; width: 100%; height: 100%; touch-action: none; cursor: grab;
      user-select: none; -webkit-user-select: none;
    }
    .stage:active { cursor: grabbing; }
    .stage path, .stage rect, .stage line, .stage ellipse { vector-effect: non-scaling-stroke; }
    .base { fill: var(--floor); stroke: var(--wall); stroke-width: 5; stroke-linejoin: round; fill-rule: evenodd; }
    .room { stroke: var(--wall); stroke-width: 2; stroke-linejoin: round; fill-rule: evenodd; }
    .c0 { fill: var(--c0); }
    .c1 { fill: var(--c1); }
    .c2 { fill: var(--c2); }
    .c3 { fill: var(--c3); }
    .room.on { fill: var(--ds-gold); fill-opacity: 0.55; stroke: var(--ds-gold); stroke-width: 3; }
    .hidden-room { fill: var(--floor); fill-opacity: 0.5; }
    .name {
      fill: var(--ds-text); font-size: 13px; font-weight: 600; text-anchor: middle; paint-order: stroke; stroke: var(--ds-bg);
      stroke-width: 3px; stroke-opacity: 0.45; stroke-linejoin: round; pointer-events: none;
    }
    .name.soft { opacity: 0.5; }
    .wet { fill: none; stroke: var(--ds-info); stroke-opacity: 0.22; stroke-width: 220; stroke-linecap: round; stroke-linejoin: round; }
    .way {
      fill: none; stroke: var(--way); stroke-opacity: 0.85; stroke-width: 1.4; stroke-linejoin: round; stroke-linecap: round;
      vector-effect: non-scaling-stroke;
    }
    .way.mop { stroke: var(--ds-info); }
    .way.sweep_and_mop { stroke: var(--ds-gold); }
    .dock rect { fill: var(--ds-surface); stroke: var(--ds-gold); stroke-width: 1.5; }
    .dock path { fill: var(--ds-gold); }
    .bot circle { fill: #fdfaf2; stroke: #2a2925; stroke-width: 1.5; }
    .bot .eye { fill: #2a2925; }
    .bot path { fill: none; stroke: var(--ds-gold); stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; }
    .item { stroke-width: 2; stroke-linejoin: round; stroke-linecap: round; }
    .item.no_go { fill: var(--ds-error); fill-opacity: 0.3; stroke: var(--ds-error); }
    .item.no_mop { fill: var(--ds-info); fill-opacity: 0.26; stroke: var(--ds-info); stroke-dasharray: 7 5; }
    .item.walls { stroke: var(--ds-error); stroke-width: 4; }
    .item.passable { stroke: var(--ds-ok); stroke-width: 5; stroke-dasharray: 2 7; }
    .item.impassable { stroke: var(--ds-warn); stroke-width: 5; }
    .item.ramps { fill: var(--ds-ok); fill-opacity: 0.2; stroke: var(--ds-ok); stroke-dasharray: 3 5; }
    .item.curtains { stroke: #c59bd6; stroke-width: 5; stroke-dasharray: 8 6; }
    .item.low_lying { fill: var(--ds-warn); fill-opacity: 0.18; stroke: var(--ds-warn); stroke-dasharray: 9 4 2 4; }
    .item.carpet { fill: #b98a63; fill-opacity: 0.4; stroke: #b98a63; stroke-dasharray: 2 4; }
    .item.furniture { fill: var(--ds-surface-3); fill-opacity: 0.92; stroke: var(--ds-text-3); stroke-width: 1.5; }
    .item.sel { stroke: var(--ds-gold); stroke-width: 3; stroke-dasharray: none; }
    .quiet .item { opacity: 0.6; }
    .handle { fill: var(--ds-gold); stroke: var(--ds-bg); stroke-width: 3; }
    .cut { stroke: var(--ds-gold); stroke-width: 3; stroke-dasharray: 9 6; }

    .top { position: absolute; left: 10px; right: 10px; top: 10px; display: flex; justify-content: space-between; align-items: center; gap: 8px; pointer-events: none; }
    .top > * { pointer-events: auto; }
    .top .choice, .top .round, .tools .round { background: var(--glas); box-shadow: var(--ds-shadow); }
    .top .choice button { padding: 0 14px; }
    .tools { position: absolute; right: 10px; top: 64px; }
    .tools, .mouse { display: flex; flex-direction: column; gap: 8px; }
    .round { width: 42px; height: 42px; border-radius: 50%; background: var(--ds-surface-3); display: grid; place-items: center; flex: none; }
    .panel {
      position: absolute; left: 10px; right: 10px; bottom: 10px; max-height: 50%; overflow-y: auto; box-sizing: border-box; padding: 14px;
      border-radius: 20px; background: var(--glas); -webkit-backdrop-filter: var(--ds-blur); backdrop-filter: var(--ds-blur);
      box-shadow: var(--ds-shadow); display: flex; flex-direction: column; gap: 12px;
    }
    .head { display: flex; align-items: center; gap: 12px; }
    .sub { color: var(--ds-text-2); font-size: 0.9rem; }
    .hint { color: var(--ds-text-2); font-size: 0.85rem; line-height: 1.4; }
    .hint.warn { color: var(--ds-warn); }
    .row { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
    .row.end { justify-content: flex-end; }
    .btn {
      display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 44px; padding: 0 16px; box-sizing: border-box;
      border-radius: var(--ds-pill); background: var(--ds-surface-3); font-weight: 600; text-decoration: none; color: inherit;
    }
    .btn ha-icon { --mdc-icon-size: 18px; }
    .btn.gold { background: var(--ds-gold); color: var(--ds-on-gold); }
    .btn.danger { color: var(--ds-error); }
    .btn.wide { width: 100%; }
    .choice { display: flex; gap: 4px; padding: 4px; border-radius: var(--ds-pill); background: var(--ds-surface-3); min-width: 0; }
    .choice button { flex: 1 1 auto; min-height: 36px; padding: 0 8px; border-radius: var(--ds-pill); color: var(--ds-text-2); font-weight: 600; font-size: 0.85rem; }
    .choice button[aria-pressed="true"] { background: var(--ds-gold); color: var(--ds-on-gold); }
    .savebar { display: flex; align-items: center; gap: 8px; }
    .savebar .sub { white-space: nowrap; font-size: 0.85rem; }
    .savebar .btn { padding: 0 14px; }
    .chips { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
    .chip { display: inline-flex; align-items: center; gap: 7px; min-height: 40px; padding: 0 15px; border-radius: var(--ds-pill); background: var(--ds-surface-3); font-weight: 550; }
    .chip[aria-pressed="true"] { background: var(--ds-gold-soft); color: var(--ds-gold-text); box-shadow: inset 0 0 0 1.5px var(--ds-gold); }
    .settings { display: grid; grid-template-columns: auto 1fr; align-items: center; gap: 8px 10px; font-size: 0.85rem; color: var(--ds-text-2); }
    .settings .choice button { padding: 0 4px; font-size: 0.8rem; }
    .legend { display: flex; flex-wrap: wrap; gap: 14px; font-size: 0.8rem; color: var(--ds-text-2); }
    .key::before { content: ""; display: inline-block; width: 18px; height: 3px; border-radius: 2px; background: var(--way); margin-right: 6px; vertical-align: middle; }
    .key.mop::before { background: var(--ds-info); }
    .key.both::before { background: var(--ds-gold); }
    .wait { display: flex; align-items: center; gap: 12px; min-height: 48px; }
    .spin { width: 24px; height: 24px; border-radius: 50%; border: 3px solid var(--ds-surface-3); border-top-color: var(--ds-gold); animation: spin 1s linear infinite; flex: none; }
    @keyframes spin { to { transform: rotate(360deg); } }
    @media (prefers-reduced-motion: reduce) { .spin { animation-duration: 4s; } }
    .badge { width: 42px; height: 42px; border-radius: 14px; display: grid; place-items: center; background: var(--ds-gold-soft); color: var(--ds-gold-text); flex: none; }
    .badge.no_go, .badge.walls { background: rgba(232, 115, 95, 0.18); color: var(--ds-error); }
    .badge.no_mop { background: rgba(139, 184, 220, 0.18); color: var(--ds-info); }
    .badge.passable, .badge.ramps { background: rgba(124, 197, 154, 0.18); color: var(--ds-ok); }
    .badge.impassable, .badge.low_lying { background: rgba(233, 169, 90, 0.18); color: var(--ds-warn); }
    .empty {
      position: absolute; inset: 0 24px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px;
      text-align: center; color: var(--ds-text-2);
    }
    .empty > ha-icon { --mdc-icon-size: 52px; color: var(--ds-gold); }
    .empty h2 { color: var(--ds-text); }
    .empty p { max-width: 38ch; line-height: 1.45; }

    dialog {
      border: 0; padding: 0; margin: auto auto 0; width: 100%; max-width: 100%; max-height: 86%; border-radius: 26px 26px 0 0;
      background: var(--ds-surface); color: var(--ds-text); box-shadow: var(--ds-shadow); overflow: hidden;
    }
    dialog[open] { display: flex; flex-direction: column; }
    dialog::backdrop { background: rgba(0, 0, 0, 0.55); }
    .sheet-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 16px 16px 8px 20px; }
    .sheet-body { overflow-y: auto; padding: 6px 20px 24px; display: flex; flex-direction: column; gap: 14px; }
    .field { display: flex; flex-direction: column; gap: 6px; font-size: 0.85rem; color: var(--ds-text-2); }
    .field b { color: var(--ds-text); }
    input, select {
      width: 100%; min-height: 46px; padding: 0 14px; border-radius: 14px; border: 1px solid var(--ds-line); background: var(--ds-surface-2);
      color: var(--ds-text); font-size: 16px; box-sizing: border-box; color-scheme: dark;
    }
    :host([hell]) input, :host([hell]) select { color-scheme: light; }
    .tiles { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
    .tile { display: flex; align-items: center; gap: 11px; padding: 12px; border-radius: 18px; background: var(--ds-surface-2); text-align: left; min-height: 60px; }
    strong { display: block; font-weight: 600; font-size: 0.92rem; overflow-wrap: anywhere; hyphens: auto; }
    small { display: block; color: var(--ds-text-2); font-size: 0.8rem; line-height: 1.3; }
    .lines { display: flex; flex-direction: column; }
    .line { display: flex; align-items: center; gap: 14px; min-height: 58px; padding: 8px 2px; text-align: left; border-top: 1px solid var(--ds-line); }
    .lines > .line:first-child { border-top: 0; }
    .line.gone { opacity: 0.55; }
    .line > ha-icon { color: var(--ds-text-2); }

    @media (hover: none) and (max-width: 759px) { .mouse { display: none; } } /* Dort geht es mit zwei Fingern. */
    @media (min-width: 760px) { dialog { margin: auto; max-width: 540px; border-radius: 26px; } }
    @container (min-width: 760px) { .panel { left: 50%; right: auto; transform: translateX(-50%); width: 520px; } }
    @container (min-width: 760px) and (min-aspect-ratio: 1/1) { .panel { left: auto; bottom: auto; right: 10px; top: 64px; transform: none; width: 350px; max-height: calc(100% - 80px); }
      .tools { right: auto; left: 10px; } }
  `;
}
