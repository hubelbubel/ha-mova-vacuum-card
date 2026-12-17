/**
 * Design-System „Anthrazit & Gold“ für alle Integrationen des Nutzers (zuerst MOVA Cockpit).
 *
 * Grundfarben, Flächen, Radien und Abstände als CSS-Variablen `--ds-…`. Dunkel ist der Normalfall,
 * hell folgt dem Design von Home Assistant (`hell` am Element, gesetzt aus `hass.themes.darkMode`).
 * Damit auch die Bausteine mitziehen, die Variablen von Home Assistant lesen (Texte, Trennlinien,
 * Karten), werden diese hier auf die Tokens gelegt. Beschreibung: `docs/DESIGN.md`.
 *
 * Regeln: Gold nur als Signal (aktiv, gewählt, wichtige Zahl), nie als Fläche für Text in Grau.
 * Zustände in gedämpftem Grün, Bernstein und Rot. Text auf Flächen mindestens 4,5:1.
 */
import { css } from "lit";

/** Tokens für dunkel (Normalfall) und hell. */
export const tokens = css`
  :host {
    /* Flächen: warmes Anthrazit, von hinten nach vorn heller */
    --ds-bg: #151412;
    --ds-surface: #1f1e1b;
    --ds-surface-2: #2a2925;
    --ds-surface-3: #353430;
    --ds-line: rgba(255, 248, 235, 0.08);
    --ds-glass: rgba(42, 41, 37, 0.72);
    /* Text: heller als im Vorbild, damit Grau auf Dunkel lesbar bleibt (≥ 4,5:1) */
    --ds-text: #f5f2eb;
    --ds-text-2: #bdb7ab;
    --ds-text-3: #8d887e;
    /* Signal */
    --ds-gold: #edc96e;
    --ds-gold-soft: rgba(237, 201, 110, 0.16);
    /* Gold als Schrift auf Flächen */
    --ds-gold-text: #edc96e;
    --ds-on-gold: #1d1b16;
    --ds-ok: #7cc59a;
    --ds-warn: #e9a95a;
    --ds-error: #e8735f;
    --ds-info: #8bb8dc;
    /* Form */
    --ds-radius-l: 24px;
    --ds-radius-m: 16px;
    --ds-radius-s: 12px;
    --ds-pill: 999px;
    --ds-gap: 12px;
    --ds-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
    --ds-blur: blur(18px) saturate(140%);
    --ds-ease: cubic-bezier(0.2, 0.8, 0.2, 1);
    /* Bilder: Licht von oben links, weiche Schatten */
    --ds-img-shadow: rgba(0, 0, 0, 0.55);
    --ds-img-floor: rgba(237, 201, 110, 0.1);
  }
  :host([hell]) {
    --ds-bg: #f3efe6;
    --ds-surface: #fffdf8;
    --ds-surface-2: #ece6da;
    --ds-surface-3: #e0d9cb;
    --ds-line: rgba(40, 34, 20, 0.1);
    --ds-glass: rgba(255, 253, 248, 0.78);
    --ds-text: #1f1d19;
    --ds-text-2: #5c574d;
    --ds-text-3: #7a7468;
    --ds-gold: #e2b54d;
    --ds-gold-soft: rgba(201, 150, 40, 0.16);
    --ds-gold-text: #8a6410;
    --ds-on-gold: #1f1d19;
    --ds-ok: #2f8a57;
    --ds-warn: #b86a12;
    --ds-error: #c2412d;
    --ds-info: #2f6f9f;
    --ds-shadow: 0 6px 20px rgba(60, 45, 15, 0.12);
    --ds-img-shadow: rgba(60, 45, 15, 0.28);
    --ds-img-floor: rgba(201, 150, 40, 0.12);
  }
`;

/**
 * Legt die Variablen von Home Assistant und die älteren Variablen der Bausteine auf die Tokens.
 * Gehört an das äußerste Element (Seitenleiste, Karte); innere Bausteine erben sie.
 */
export const haBridge = css`
  :host {
    --primary-color: var(--ds-gold);
    --text-primary-color: var(--ds-on-gold);
    --primary-background-color: var(--ds-bg);
    --secondary-background-color: var(--ds-surface-2);
    --card-background-color: var(--ds-surface);
    --ha-card-background: var(--ds-surface);
    --ha-card-border-radius: var(--ds-radius-l);
    --ha-card-border-width: 0;
    --ha-card-border-color: transparent;
    --ha-card-box-shadow: none;
    --primary-text-color: var(--ds-text);
    --secondary-text-color: var(--ds-text-2);
    --disabled-text-color: var(--ds-text-3);
    --divider-color: var(--ds-line);
    --error-color: var(--ds-error);
    --warning-color: var(--ds-warn);
    --success-color: var(--ds-ok);
    --info-color: var(--ds-info);
    --mdc-theme-primary: var(--ds-gold);
    --mvc-accent: var(--ds-gold);
    --mvc-on-accent: var(--ds-on-gold);
    --mvc-surface: var(--ds-surface-2);
    --mvc-radius: var(--ds-radius-m);
    color: var(--ds-text);
    -webkit-font-smoothing: antialiased;
  }
`;
