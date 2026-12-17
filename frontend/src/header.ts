/** Kopf mit Name, Status und Akku; dazu, ob Station oder Verbrauchsteile Pflege brauchen. */
import { html, nothing, type TemplateResult } from "lit";
import { bauformVon, roboterBild, stationBild, type Bauform } from "./bilder";
import type { Robot } from "./entities";
import { numberOf, stateOf, type Hass } from "./hass";
import { stateLabel, stationLabel, t, toneOf } from "./i18n";
import { parts, stationNeedsCare, worst, type Level } from "./maintenance";

/** Bauform des Roboters aus dem Modell seines Geräts, sonst aus dem Namen. */
export function bauform(hass: Hass, vacuum: string): Bauform {
  const device = hass.entities?.[vacuum]?.device_id;
  const model = device ? hass.devices?.[device]?.model : undefined;
  return bauformVon(model ?? String(hass.states[vacuum]?.attributes.friendly_name ?? vacuum));
}

/** Gold am Laserturm, solange der Roboter arbeitet oder heimfährt. */
export function leuchte(state: string | undefined): string | undefined {
  return state === "cleaning" || state === "returning" ? "var(--ds-gold, #edc96e)" : undefined;
}

function batteryIcon(battery: number | undefined, charging: boolean): string {
  return battery === undefined
    ? "mdi:battery-unknown"
    : `mdi:battery${charging ? "-charging" : ""}${battery >= 95 ? "" : `-${Math.max(10, Math.round(battery / 10) * 10)}`}`;
}

export function statusHeader(hass: Hass, robot: Robot, name: string, tools: TemplateResult | typeof nothing = nothing) {
  const vacuum = hass.states[robot.vacuum];
  const detail = stateOf(hass, robot.ids.state);
  const battery = numberOf(hass, robot.ids.battery_level);
  const charging = detail === "charging" || detail === "smart_charging";
  const icon = batteryIcon(battery, charging);
  return html`<div class="header">
    <div class="avatar">${roboterBild(bauform(hass, robot.vacuum), name, leuchte(vacuum?.state))}</div>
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

/**
 * Großer Kopf der Seitenleiste: Station mit Roboter als Bild, daneben Zustand und Akku als große
 * Zahl. Fährt der Roboter, steht die Station leer und er selbst davor.
 */
export function heroHeader(hass: Hass, robot: Robot, name: string) {
  const vacuum = hass.states[robot.vacuum];
  const detail = stateOf(hass, robot.ids.state);
  const battery = numberOf(hass, robot.ids.battery_level);
  const charging = detail === "charging" || detail === "smart_charging";
  const drin = vacuum?.state === "docked" || charging || detail === "idle";
  const station = stateOf(hass, robot.ids.self_wash_base_status);
  return html`<div class="hero">
    <div class="hero-text">
      <div class="hero-name">${name}</div>
      <div class="status">
        <span class="dot ${toneOf(vacuum?.state)}"></span>
        <span class="state-text">${stateLabel(hass, detail ?? vacuum?.state ?? "unavailable")}</span>
      </div>
      ${battery === undefined
        ? nothing
        : html`<div class="hero-figure" title=${t(hass, "battery")}>
            <span class="hero-number">${battery}</span><span class="hero-unit">%</span>
            <ha-icon .icon=${batteryIcon(battery, charging)}></ha-icon>
          </div>
          <div class="hero-meter ${battery <= 20 ? "low" : ""}"><div style="width: ${Math.max(0, Math.min(100, battery))}%"></div></div>`}
      ${station && station !== "idle" ? html`<div class="hero-note">${t(hass, "self_wash_base_status")}: ${stationLabel(hass, station)}</div>` : nothing}
    </div>
    <div class="hero-pic">${stationBild(bauform(hass, robot.vacuum), name, drin, leuchte(vacuum?.state))}</div>
  </div>`;
}

/** Stufe für den Punkt am Pflege-Knopf: fällige Teile, sonst bald fällige oder ein Problem der Station. */
export function careLevel(hass: Hass, robot: Robot): Level {
  const level = worst(parts(hass, robot));
  if (level !== "ok") return level;
  return stationNeedsCare(hass, robot) ? "soon" : "ok";
}
