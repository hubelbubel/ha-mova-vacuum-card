// Vorschau der Seitenleiste ohne Home Assistant: hass als Attrappe, Daten aus dev/screenshot.py
// (window.__VORSCHAU__ = {daten, sauger, tab, dunkel}). Symbole aus @mdi/js statt ha-icon.
import * as mdi from "/frontend/node_modules/@mdi/js/mdi.js";

const cfg = window.__VORSCHAU__;
if (cfg.dunkel) document.documentElement.classList.add("dark");

// Stellvertreter für Elemente des Frontends.
customElements.define("home-assistant", class extends HTMLElement {});
customElements.define(
  "ha-icon",
  class extends HTMLElement {
    static observedAttributes = ["icon"];
    #icon = "";
    set icon(v) {
      this.#icon = v;
      this.#draw();
    }
    get icon() {
      return this.#icon;
    }
    attributeChangedCallback(_n, _o, v) {
      this.icon = v;
    }
    connectedCallback() {
      this.#draw();
    }
    #draw() {
      const name = "mdi" + (this.#icon || "").replace(/^mdi:/, "").replace(/(^|-)([a-z0-9])/g, (_m, _d, c) => c.toUpperCase());
      const path = mdi[name] ?? "";
      const root = this.shadowRoot ?? this.attachShadow({ mode: "open" });
      root.innerHTML = `<style>:host{display:inline-flex;width:var(--mdc-icon-size,24px);height:var(--mdc-icon-size,24px);vertical-align:middle}svg{width:100%;height:100%;fill:currentColor}</style><svg viewBox="0 0 24 24"><path d="${path}"></path></svg>`;
    }
  },
);

const states = cfg.daten.states;
const hass = {
  states,
  entities: cfg.daten.entities,
  language: "de",
  locale: { language: "de" },
  themes: { darkMode: !!cfg.dunkel },
  dockedSidebar: "docked",
  async callService(domain, service, data) {
    const id = data.entity_id;
    const s = states[id];
    console.info("Dienst", domain, service, JSON.stringify(data));
    if (!s) return;
    const neu = { ...s };
    if (service === "turn_on") neu.state = "on";
    else if (service === "turn_off") neu.state = "off";
    else if (service === "select_option") neu.state = data.option;
    else if (service === "set_value") neu.state = String(data.value ?? data.time);
    else if (service === "press") neu.state = new Date().toISOString();
    states[id] = neu;
    update();
  },
  async callWS(msg) {
    if (msg.type === "mova_vacuum_card/archiv") {
      const a = cfg.daten.archiv[msg.sauger];
      if (a) return a;
    }
    throw new Error("not_found");
  },
};

const params = new URLSearchParams({ sauger: cfg.sauger, tab: cfg.tab });
history.replaceState(null, "", `/mova-vacuum?${params}`);

await import("/custom_components/mova_vacuum_card/frontend/mova-vacuum-panel.js");
await customElements.whenDefined("mova-vacuum-panel");
const panel = document.createElement("mova-vacuum-panel");
const update = () => {
  panel.hass = { ...hass, states: { ...states } };
};
panel.narrow = window.innerWidth < 870;
update();
document.getElementById("panel").append(panel);
