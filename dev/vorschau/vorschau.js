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
    if (msg.type === "mova_cockpit/archiv") {
      const a = cfg.daten.archiv[msg.sauger];
      if (a) return a;
    }
    if (msg.type.startsWith("mova_cockpit/karte_")) {
      // Beantwortet screenshot.py mit der Attrappe aus karten_api.py.
      const r = await (await fetch("/karte-ws", { method: "POST", body: JSON.stringify(msg) })).json();
      if (r.code) throw r;
      return r;
    }
    if (msg.type === "recorder/statistics_during_period") {
      const alle = cfg.daten.statistik?.[msg.period] ?? {};
      return Object.fromEntries(msg.statistic_ids.filter((id) => alle[id]).map((id) => [id, alle[id]]));
    }
    const r = cfg.daten.raeume?.[msg.sauger];
    if (r && msg.type === "mova_cockpit/raeume") return raeume(msg.sauger, r);
    if (r && !r.verfuegbar) throw { code: r.grund, message: r.grund };
    if (r && msg.type === "mova_cockpit/raum_einstellen") {
      if (!raumweise(msg.sauger)) throw { code: "raumweise_aus", message: "customised cleaning (4.26) is off" };
      const raum = r.raeume.find((x) => x.id === msg.raum);
      for (const k of ["art", "saugkraft", "wasser", "durchgaenge"]) if (k in msg) raum[k] = msg[k];
      if ("wasser" in msg) raum.wasser_roh = { 1: 5, 2: 16, 3: 27 }[msg.wasser];
      return raeume(msg.sauger, r);
    }
    if (r && msg.type === "mova_cockpit/reihenfolge") {
      const alle = [...r.raeume].sort((a, b) => a.reihenfolge - b.reihenfolge).map((x) => x.id);
      const ids = msg.zuruecksetzen ? alle.sort((a, b) => a - b) : [...msg.raeume, ...alle.filter((i) => !msg.raeume.includes(i))];
      r.raeume.forEach((x) => (x.reihenfolge = ids.indexOf(x.id) + 1));
      r.reihenfolge = ids;
      return raeume(msg.sauger, r);
    }
    throw new Error("not_found");
  },
};

// Räume wie von `mova/raeume`; „raumweise“ folgt dem Schalter des Roboters.
function raumweise(sauger) {
  return states[sauger.replace("vacuum.", "switch.") + "_customized_cleaning"]?.state === "on";
}
function raeume(sauger, r) {
  return r.verfuegbar ? JSON.parse(JSON.stringify({ ...r, raumweise: raumweise(sauger) })) : r;
}

const params = new URLSearchParams({ sauger: cfg.sauger, tab: cfg.tab });
history.replaceState(null, "", `/mova-cockpit?${params}`);

await import("/custom_components/mova_cockpit/frontend/mova.js");
await customElements.whenDefined("mova-panel");
const panel = document.createElement("mova-panel");
const update = () => {
  panel.hass = { ...hass, states: { ...states } };
};
panel.narrow = window.innerWidth < 870;
update();
document.getElementById("panel").append(panel);
