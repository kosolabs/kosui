import { describe, expect, it } from "vitest";
import { baseClasses, defaultColor, VARIANTS } from "./base.js";

describe("baseClasses", () => {
  it("gives a disabled control a container only if it has one enabled", () => {
    for (const variant of VARIANTS) {
      const classes = baseClasses({
        variant,
        color: defaultColor(variant),
        hover: true,
        focus: true,
      }).split(" ");
      expect(
        classes.some((name) => name.startsWith("disabled:bg-")),
        variant,
      ).toBe(["elevated", "filled", "tonal"].includes(variant));
    }
  });
});
