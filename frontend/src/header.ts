/** Kopf mit Name, Status und Akku; dazu, ob Station oder Verbrauchsteile Pflege brauchen. */
import { html, nothing, type TemplateResult } from "lit";
import type { Robot } from "./entities";
import { numberOf, stateOf, type Hass } from "./hass";
import { stateLabel, t, toneOf } from "./i18n";
import { parts, stationNeedsCare, worst, type Level } from "./maintenance";

export function statusHeader(hass: Hass, robot: Robot, name: string, tools: TemplateResult | typeof nothing = nothing) {
  const vacuum = hass.states[robot.vacuum];
  const detail = stateOf(hass, robot.ids.state);
  const battery = numberOf(hass, robot.ids.battery_level);
  const charging = detail === "charging" || detail === "smart_charging";
  const icon =
    battery === undefined
      ? "mdi:battery-unknown"
      : `mdi:battery${charging ? "-charging" : ""}${battery >= 95 ? "" : `-${Math.max(10, Math.round(battery / 10) * 10)}`}`;
  return html`<div class="header">
    <div class="title">
      <div class="name">${name}</div>
      <div class="status">
        <span class="dot ${toneOf(vacuum?.state)}"></span>
        <span class="state-text">${stateLabel(hass, detail ?? vacuum?.state ?? "unavailable")}</span>
        ${battery === undefined
          ? nothing
          : html`<span class="battery" title=${t(hass, "battery")}>
              <ha-icon .icon=${icon}></ha-icon>${battery} %
            </span>`}
      </div>
    </div>
    ${tools}
  </div>`;
}

/** Stufe für den Punkt am Pflege-Knopf: fällige Teile, sonst bald fällige oder ein Problem der Station. */
export function careLevel(hass: Hass, robot: Robot): Level {
  const level = worst(parts(hass, robot));
  if (level !== "ok") return level;
  return stationNeedsCare(hass, robot) ? "soon" : "ok";
}
