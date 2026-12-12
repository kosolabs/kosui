import { describe, expect, it } from "vitest";
import { cn } from "./utils.js";

describe("cn", () => {
  it("lets a later shadow replace an elevation level", () => {
    expect(cn("shadow-elevation-1", "shadow-lg")).toBe("shadow-lg");
    expect(cn("shadow-elevation-3", "shadow-elevation-1")).toBe(
      "shadow-elevation-1",
    );
  });

  it("keeps an elevation level when a shadow color follows", () => {
    expect(cn("shadow-elevation-2", "shadow-m3-shadow/20")).toBe(
      "shadow-elevation-2 shadow-m3-shadow/20",
    );
  });
});
