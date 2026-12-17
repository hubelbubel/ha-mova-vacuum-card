import { describe, expect, it } from "vitest";
import { bauformVon } from "../src/bilder";

describe("Bauform aus Modell oder Namen", () => {
  it("erkennt E40 und E30", () => {
    expect(bauformVon("E40 Ultra")).toBe("e40");
    expect(bauformVon("MOVA E30 Ultra")).toBe("e30");
  });

  it("nimmt sonst die allgemeine Form", () => {
    expect(bauformVon("V50 Ultra")).toBe("allgemein");
    expect(bauformVon(undefined)).toBe("allgemein");
  });
});
