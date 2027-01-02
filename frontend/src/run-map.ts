/**
 * Karte einer vergangenen Reinigung mit ihrem Fahrweg (Statistik, „Letzte Reinigungen“).
 *
 * Der Weg kommt über `mova_cockpit/fahrweg` mit `start`: die genaue Spur des Roboters, wenn das Add-on sie
 * herausgibt, sonst die während der Reinigung gesammelten Positionen. Gezeichnet wird er über das aktuelle Kartenbild; gehört er
 * zu einer anderen Karte (Etage), steht nur ein Hinweis da.
 */
import { LitElement, css, html, nothing, svg, type PropertyValues } from "lit";
import { property, query, state } from "lit/decorators.js";
import { mapCamera, tidyWanted } from "./tidy-map";
import { DOMAIN } from "./jobs";
import { resolve } from "./entities";
import { UNAVAILABLE, type Hass } from "./hass";
import { t } from "./i18n";
import {
  MAP_DARK,
  MAP_LIGHT,
  affineFrom,
  apply,
  mergeTrack,
  parseColour,
  trackEnds,
  trackLines,
  type CalibrationPoint,
  type Palette,
  type Track,
  type TrackReply,
} from "./map";
import { trackLegend, trackShapes, trackStyles } from "./track-view";
import { MapPainter } from "./map-painter";
import type { Room } from "./types";

export class MovaRunMap extends LitElement {
  @property({ attribute: false }) hass?: Hass;
  @property() vacuum = "";
  /** Start der Reinigung (Sekunden seit 1970) wie im Archiv. */
  @property({ type: Number }) start = 0;
  /** undefined: lädt; null: kein Weg gespeichert. */
  @state() private _track?: Track | null;
  @state() private _version = 0;
  @query("canvas") private _canvas?: HTMLCanvasElement;
  private _painter = new MapPainter();
  private _loadedFor = "";
  private _paintedKey = "";

  protected willUpdate(changed: PropertyValues): void {
    const key = `${this.vacuum}|${this.start}`;
    if ((changed.has("vacuum") || changed.has("start") || changed.has("hass")) && key !== this._loadedFor && this.hass) {
      this._loadedFor = key;
      this._track = undefined;
      void this._load(key);
    }
  }

  private async _load(key: string): Promise<void> {
    let track: Track | null = null;
    try {
      const reply = await this.hass!.callWS!<TrackReply>({ type: `${DOMAIN}/fahrweg`, sauger: this.vacuum, start: this.start });
      track = mergeTrack(undefined, reply, 0) ?? null;
    } catch {
      track = null;
    }
    if (key !== this._loadedFor) return;
    this._track = track;
    // Die Spur kann eben erst vom Add-on gekommen sein: Dann kennt das Archiv jetzt auch die Art.
    if (track) this.dispatchEvent(new CustomEvent("mova-track", { detail: { start: this.start }, bubbles: true, composed: true }));
  }

  private _camera() {
    const hass = this.hass;
    if (!hass) return undefined;
    const id = mapCamera(hass, resolve(hass, this.vacuum), tidyWanted());
    const camera = id ? hass.states[id] : undefined;
    const picture = camera?.attributes.entity_picture as string | undefined;
    if (!camera || !picture || UNAVAILABLE.has(camera.state)) return undefined;
    const attrs = camera.attributes;
    const toImage = affineFrom(attrs.calibration_points as CalibrationPoint[] | undefined);
    if (!toImage) return undefined;
    const rooms = Object.values((attrs.rooms ?? {}) as Record<string, Room>);
    const version = `${attrs.map_id ?? ""}|${attrs.updated_at ?? ""}`;
    const src = `${picture}${picture.includes("?") ? "&" : "?"}v=${encodeURIComponent(version)}`;
    const key = `${id}|${version}|${JSON.stringify(rooms.map((r) => [r.room_id, r.x, r.y]))}`;
    return { attrs, toImage, rooms, src, key, mapId: String(attrs.map_id ?? "") };
  }

  protected render() {
    const hass = this.hass;
    if (!hass) return nothing;
    const track = this._track;
    if (track === undefined) return html`<p class="note">${t(hass, "track_loading")}</p>`;
    if (track === null || !trackEnds(track)) return html`<p class="note">${t(hass, "track_none")}</p>`;
    const cam = this._camera();
    if (!cam) return html`<p class="note">${t(hass, "no_map")}</p>`;
    if (track.map !== null && track.map !== cam.mapId) return html`<p class="note">${t(hass, "track_other_map")}</p>`;
    this._painter.load(cam.src, cam.key, cam.rooms, cam.toImage, () => {
      this._paintedKey = "";
      this._version++;
    });
    const p = this._painter;
    if (!p.ready) return html`<p class="note">${t(hass, "track_loading")}</p>`;
    const scale = Math.max(p.width, p.height) / 360;
    const [first, last] = trackEnds(track)!.map((p) => apply(cam.toImage, p));
    const lines = trackLines(track, cam.toImage);
    return html`<div class="map" style="aspect-ratio: ${p.width} / ${p.height}">
        <canvas></canvas>
        <svg class="overlay" viewBox="0 0 ${p.width} ${p.height}" preserveAspectRatio="xMidYMid meet">
          ${svg`${trackShapes(lines, cam.toImage, 1.4 * scale)}
            <circle class="start" cx=${first.x} cy=${first.y} r=${4 * scale}></circle>
            <circle class="end" cx=${last.x} cy=${last.y} r=${4 * scale}></circle>`}
        </svg>
      </div>
      ${trackLegend(hass, lines)}
      <p class="note">${t(hass, track.parts ? "track_exact" : "track_note")}</p>`;
  }

  protected updated(): void {
    const canvas = this._canvas;
    const cam = this._camera();
    if (!canvas || !cam || !this._painter.ready) return;
    const dark = Boolean(this.hass?.themes?.darkMode);
    const key = `${this._version}|${dark}|${cam.key}`;
    if (key === this._paintedKey && canvas.width === this._painter.width) return;
    this._paintedKey = key;
    const theme = dark ? MAP_DARK : MAP_LIGHT;
    const colours = cam.rooms.map((r, i) => parseColour(theme.rooms[(r.color_index ?? i) % 4], [200, 200, 200]));
    const palette: Palette = {
      wall: parseColour(theme.wall, [150, 150, 150]),
      floor: parseColour(theme.floor, [230, 230, 230]),
      room: (i) => colours[i] ?? colours[0] ?? [200, 200, 200],
    };
    this._painter.draw(canvas, palette);
  }

  static styles = [trackStyles, css`
    :host {
      display: block;
    }
    .map {
      position: relative;
      max-height: 360px;
      border-radius: 12px;
      background: var(--mvc-surface, var(--secondary-background-color));
      overflow: hidden;
    }
    canvas,
    .overlay {
      position: absolute;
      inset: 6px;
      width: calc(100% - 12px);
      height: calc(100% - 12px);
      object-fit: contain;
    }
    .track-legend {
      margin: 8px 2px 0;
    }
    .start {
      fill: var(--success-color, #43a047);
      stroke: #fff;
      stroke-width: 1.5px;
    }
    .end {
      fill: var(--mvc-accent, var(--primary-color));
      stroke: #fff;
      stroke-width: 1.5px;
    }
    .note {
      margin: 6px 2px 0;
      font-size: 0.8rem;
      color: var(--secondary-text-color);
    }
  `];
}
