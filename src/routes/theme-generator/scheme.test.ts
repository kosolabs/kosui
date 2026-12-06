import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  dynamicColor,
  KOSUI_SOURCE,
  rolesIn,
  scheme,
  themeCssFor,
} from "./scheme.js";

const THEME_CSS = readFileSync("src/lib/theme.css", "utf8");
const ROLES = rolesIn(THEME_CSS);

describe("theme generator", () => {
  it("generates every color theme.css defines", () => {
    expect(ROLES.length).toBeGreaterThan(40);
    for (const role of ROLES) {
      expect(dynamicColor(role), role).toBeDefined();
    }
  });

  it("makes Kosui's default theme from its source color", () => {
    const colorsIn = (selector: string) =>
      Object.fromEntries(
        [
          ...THEME_CSS.split(`  ${selector} {`)[1]
            .split("}")[0]
            .matchAll(/(--md-sys-color-[a-z-]+): (rgb\([^)]*\));/g),
        ].map(([, name, value]) => [name, value]),
      );
    expect(scheme(KOSUI_SOURCE, false, ROLES)).toEqual(colorsIn(":root"));
    expect(scheme(KOSUI_SOURCE, true, ROLES)).toEqual(colorsIn(".dark"));
  });

  it("writes CSS for :root and .dark", () => {
    const css = themeCssFor(KOSUI_SOURCE, ROLES);
    expect(css).toMatch(/^:root \{\n {2}--md-sys-color-primary: rgb\(/);
    expect(css).toContain("\n}\n\n.dark {\n");
    expect(css.match(/--md-sys-color-/g)).toHaveLength(ROLES.length * 2);
  });
});
