/**
 * Abschnitt „Räume“ im Reiter Einstellungen der Seitenleiste: raumweise Einstellungen an/aus, je Raum
 * Art, Saugkraft, Wasser und Durchgänge, dazu die Reihenfolge. Zustand und Aufrufe hält das Panel.
 */
import { css, html, nothing } from "lit";
import type { Hass } from "./hass";
import { roomText } from "./i18n";
import { pt } from "./panel-i18n";
import {
  ROOM_FIELDS,
  reasonText,
  roomSummary,
  sortedRooms,
  usesWater,
  valueLabel,
  type Room,
  type RoomField,
  type RoomsReply,
} from "./rooms";

export interface RoomsHost {
  hass: Hass;
  reply?: RoomsReply;
  /** Schalter „Raumweise Einstellungen“ des Add-ons, falls vorhanden. */
  customId?: string;
  open?: number;
  busy: boolean;
  error?: string;
  toggleCustom(on: boolean): void;
  openRoom(id: number | undefined): void;
  setValue(id: number, field: RoomField, value: number): void;
  move(id: number, delta: -1 | 1): void;
  resetOrder(): void;
}

function customRow(h: RoomsHost) {
  const entity = h.customId ? h.hass.states[h.customId] : undefined;
  if (!entity) return nothing;
  const on = entity.state === "on";
  const off = entity.state === "unavailable";
  return html`<div class="row" data-entity=${h.customId!}>
    <div class="label">
      <div class="name">${pt(h.hass, "rooms_custom")}</div>
      <div class="help">${pt(h.hass, "rooms_custom_help")}</div>
    </div>
    <div class="control">
      <button
        class="switch ${on ? "on" : ""}"
        role="switch"
        aria-checked=${on}
        aria-label=${pt(h.hass, "rooms_custom")}
        ?disabled=${off}
        @click=${() => h.toggleCustom(!on)}
      >
        <span></span>
      </button>
    </div>
  </div>`;
}

function editor(h: RoomsHost, room: Room, editable: boolean) {
  const fields = ROOM_FIELDS.filter(([f]) => f !== "wasser" || usesWater(room)).filter(
    ([f]) => f !== "saugkraft" || room.art !== 1,
  );
  return html`<div class="room-edit">
    ${fields.map(
      ([field, values]) => html`<div class="room-field" data-key=${field}>
        <span class="room-field-name">${pt(h.hass, `room_${field}`)}</span>
        <div class="segmented">
          ${values.map((v) => {
            const on = room[field] === v;
            return html`<button
              class=${on ? "on" : ""}
              aria-pressed=${on}
              ?disabled=${!editable || h.busy}
              @click=${() => (on ? undefined : h.setValue(room.id, field, v))}
            >
              ${valueLabel(h.hass, field, v, true)}
            </button>`;
          })}
        </div>
      </div>`,
    )}
  </div>`;
}

function roomRow(h: RoomsHost, room: Room, index: number, count: number, editable: boolean) {
  const open = h.open === room.id;
  return html`<div class="room ${open ? "open" : ""}" data-room=${room.id}>
    <div class="room-head">
      <span class="order-badge">${room.reihenfolge ?? "–"}</span>
      <button
        class="room-main"
        aria-expanded=${open}
        aria-label=${pt(h.hass, "room_edit", { room: roomText(h.hass, room.name) })}
        @click=${() => h.openRoom(open ? undefined : room.id)}
      >
        <span class="name">${roomText(h.hass, room.name)}</span>
        <span class="help">${roomSummary(h.hass, room)}</span>
      </button>
      <button
        class="icon-btn"
        data-move="up"
        aria-label=${pt(h.hass, "room_up")}
        title=${pt(h.hass, "room_up")}
        ?disabled=${index === 0 || h.busy}
        @click=${() => h.move(room.id, -1)}
      >
        <ha-icon icon="mdi:chevron-up"></ha-icon>
      </button>
      <button
        class="icon-btn"
        data-move="down"
        aria-label=${pt(h.hass, "room_down")}
        title=${pt(h.hass, "room_down")}
        ?disabled=${index === count - 1 || h.busy}
        @click=${() => h.move(room.id, 1)}
      >
        <ha-icon icon="mdi:chevron-down"></ha-icon>
      </button>
    </div>
    ${open ? editor(h, room, editable) : nothing}
  </div>`;
}

export function roomsSection(h: RoomsHost) {
  const reply = h.reply;
  const head = html`<h2><ha-icon icon="mdi:floor-plan"></ha-icon>${pt(h.hass, "rooms")}</h2>`;
  if (!reply)
    return html`<section class="group rooms" data-group="raeume">
      ${head}${customRow(h)}
      <p class="group-note">${pt(h.hass, "rooms_loading")}</p>
    </section>`;
  if (!reply.verfuegbar)
    return html`<section class="group rooms" data-group="raeume">
      ${head}${customRow(h)}
      <p class="group-note">${reasonText(h.hass, reply)}</p>
    </section>`;
  const rooms = sortedRooms(reply.raeume ?? []);
  const editable = reply.raumweise !== false;
  return html`<section class="group rooms" data-group="raeume">
    ${head}${customRow(h)}
    ${editable ? nothing : html`<p class="group-note">${pt(h.hass, "rooms_off_note")}</p>`}
    ${h.error ? html`<p class="help warn" role="alert">${h.error}</p>` : nothing}
    ${reply.ausstehend?.length ? html`<p class="help pending">${pt(h.hass, "rooms_pending")}</p>` : nothing}
    <div class="room-list">${rooms.map((r, i) => roomRow(h, r, i, rooms.length, editable))}</div>
    <div class="rooms-foot">
      <p class="group-note">${pt(h.hass, "rooms_order_note")}</p>
      <button class="pill" data-action="order-reset" ?disabled=${h.busy} @click=${() => h.resetOrder()}>
        <ha-icon icon="mdi:sort-numeric-ascending"></ha-icon>${pt(h.hass, "rooms_order_reset")}
      </button>
    </div>
  </section>`;
}

export const roomsStyles = css`
  .room-list {
    display: flex;
    flex-direction: column;
  }
  .room {
    border-top: 1px solid var(--divider-color, #e0e0e0);
  }
  .room-head {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 0;
  }
  .order-badge {
    flex: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 26px;
    height: 26px;
    border-radius: 50%;
    background: color-mix(in srgb, var(--mvp-accent) 15%, var(--mvp-card));
    color: var(--ds-gold-text, var(--mvp-accent));
    font-weight: 600;
    font-size: 0.85rem;
    font-variant-numeric: tabular-nums;
  }
  .room-main {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    text-align: left;
    padding: 4px 0;
  }
  .room-main .help {
    margin-top: 1px;
  }
  .icon-btn {
    flex: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    border-radius: 50%;
    color: var(--secondary-text-color);
  }
  .icon-btn:not([disabled]):hover {
    background: var(--mvp-fill);
  }
  .icon-btn[disabled] {
    opacity: 0.3;
  }
  .room.open .room-head .name {
    color: var(--ds-gold-text, var(--mvp-accent));
  }
  .room-edit {
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 2px 0 14px 34px;
  }
  .room-field {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
  }
  .room-field-name {
    font-size: 0.85rem;
    color: var(--secondary-text-color);
  }
  .room-field .segmented {
    justify-content: flex-start;
  }
  .room-field .segmented button[disabled] {
    opacity: 0.6;
  }
  .help.pending {
    color: var(--ds-gold-text, var(--mvp-accent));
  }
  .rooms-foot {
    border-top: 1px solid var(--divider-color, #e0e0e0);
    padding-top: 4px;
  }
  .rooms-foot .pill {
    margin: 4px 0 8px;
  }
`;
