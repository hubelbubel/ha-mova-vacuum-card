/** Gemeinsame Stile von Karte, Steuerung und Seitenleiste. */
import { css } from "lit";

/** Farben, Knöpfe, Symbole und Statuspunkte. */
export const baseStyles = css`
    :host {
      --mvc-accent: var(--primary-color, #03a9f4);
      --mvc-radius: var(--ha-card-border-radius, 16px);
      --mvc-surface: var(--secondary-background-color, rgba(127, 127, 127, 0.1));
      --mvc-on-accent: var(--text-primary-color, #fff);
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
`;

/** Kopf mit Name, Status, Akku und runden Werkzeug-Knöpfen. */
export const headerStyles = css`
    .header {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 16px 16px 8px;
    }
    .avatar {
      flex: none;
      width: 56px;
      height: 40px;
      display: grid;
      place-items: center;
    }
    .avatar svg {
      width: 100%;
      height: auto;
      display: block;
    }
    /* Großer Kopf der Seitenleiste mit Station und Akku */
    .hero {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(130px, min(44%, 240px));
      align-items: center;
      gap: 8px;
      margin: 12px 12px 8px;
      padding: 18px 8px 0 20px;
      border-radius: var(--ds-radius-l, 24px);
      background:
        radial-gradient(120% 90% at 85% 95%, var(--ds-gold-soft, rgba(237, 201, 110, 0.16)), transparent 60%),
        var(--ds-surface-2, var(--mvc-surface));
      overflow: hidden;
    }
    .hero-text {
      min-width: 0;
      padding-bottom: 18px;
    }
    .hero-name {
      font-size: 1.35rem;
      font-weight: 600;
      letter-spacing: -0.01em;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .hero-figure {
      display: flex;
      align-items: baseline;
      gap: 4px;
      margin-top: 14px;
      font-variant-numeric: tabular-nums;
    }
    .hero-number {
      font-size: 3rem;
      line-height: 1;
      font-weight: 600;
      letter-spacing: -0.03em;
    }
    .hero-unit {
      font-size: 1.1rem;
      color: var(--secondary-text-color);
    }
    .hero-figure ha-icon {
      --mdc-icon-size: 20px;
      color: var(--ds-gold, var(--mvc-accent));
      align-self: center;
      margin-left: 4px;
    }
    .hero-meter {
      height: 6px;
      margin-top: 10px;
      max-width: 180px;
      border-radius: 3px;
      background: color-mix(in srgb, var(--primary-text-color) 12%, transparent);
      overflow: hidden;
    }
    .hero-meter div {
      height: 100%;
      border-radius: inherit;
      background: var(--ds-gold, var(--mvc-accent));
      transition: width 0.6s var(--ds-ease, ease);
    }
    .hero-meter.low div {
      background: var(--error-color);
    }
    .hero-note {
      margin-top: 10px;
      font-size: 0.85rem;
      color: var(--secondary-text-color);
    }
    .hero-pic svg {
      width: 100%;
      max-height: 220px;
      display: block;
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
      transition: background 0.2s;
    }
    button.tool:hover {
      background: var(--ds-surface-3, var(--mvc-surface));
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
      border: 2px solid var(--ds-surface-2, var(--card-background-color, #fff));
      background: var(--warning-color, #ffa000);
    }
    button.tool .badge.due {
      background: var(--error-color, #db4437);
    }
`;
