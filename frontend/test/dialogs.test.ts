import { describe, expect, it } from "vitest";
import type { Hass } from "../src/hass";
import { favoriteDialog, jobStyles } from "../src/job-dialogs";

const hass = { states: {}, language: "de" } as unknown as Hass;

describe("Pop-ups", () => {
  it("haben Stile für das Fenster und jede eigene Klasse", () => {
    const css = jobStyles.cssText;
    expect(css).toMatch(/dialog \{/);
    expect(css).toMatch(/dialog::backdrop \{/);
    const favorite = { id: "f1", name: "Flur", ziel: "alles" as const, wiederholungen: 1 };
    const noop = () => undefined;
    const vorlage = JSON.stringify(
      favoriteDialog({ hass, favorite, busy: false, confirmDelete: false, start: noop, plan: noop, remove: noop, close: noop }),
    );
    const klassen = new Set(vorlage.match(/dlg-(?!title)[a-z]+/g));
    expect([...klassen].sort()).toEqual(["dlg-actions", "dlg-body", "dlg-head", "dlg-icon"]);
    for (const k of klassen) expect(css).toContain(`.${k} {`);
  });
});
