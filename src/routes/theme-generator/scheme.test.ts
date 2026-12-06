import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { dynamicColor, rolesIn, scheme, themeCssFor } from "./scheme.js";

const ROLES = rolesIn(readFileSync("src/lib/theme.css", "utf8"));

describe("theme generator", () => {
  it("generates every color theme.css defines", () => {
    expect(ROLES.length).toBeGreaterThan(40);
    for (const role of ROLES) {
      expect(dynamicColor(role), role).toBeDefined();
    }
  });

  it("makes Material's light and dark schemes from a source color", () => {
    const light = scheme("#116682", false, ROLES);
    const dark = scheme("#116682", true, ROLES);
    const channels = (color: string) => color.match(/\d+/g)!.map(Number);
    const near = (color: string, expected: number[]) =>
      channels(color).every((value, i) => Math.abs(value - expected[i]) <= 1);
    expect(near(light["--md-sys-color-primary"], [17, 102, 130])).toBe(true);
    expect(near(dark["--md-sys-color-primary"], [139, 208, 239])).toBe(true);
    expect(light["--md-sys-color-surface"]).not.toBe(
      dark["--md-sys-color-surface"],
    );
  });

  it("writes CSS for :root and .dark", () => {
    const css = themeCssFor("#116682", ROLES);
    expect(css).toMatch(/^:root \{\n {2}--md-sys-color-primary: rgb\(/);
    expect(css).toContain("\n}\n\n.dark {\n");
    expect(css.match(/--md-sys-color-/g)).toHaveLength(ROLES.length * 2);
  });
});
