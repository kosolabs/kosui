import { existsSync } from "node:fs";
import { features } from "web-features";
import { describe, expect, test } from "vitest";

type Workaround = {
  feature: string;
  files: string[];
  adopt: string;
  /** Whether it's needed until the feature is Baseline, or until the oldest Safari we support has it. */
  until: "baseline" | "oldest-safari";
};

// See Latest Tech, Polyfilled Back in the README.
const OLDEST_SAFARI = 18.7;

const WORKAROUNDS: Workaround[] = [
  {
    feature: "customizable-select",
    files: ["src/lib/select/select.svelte"],
    adopt:
      "Drop the supports-[appearance:base-select] guards, so every browser opens the styled list.",
    until: "baseline",
  },
  {
    feature: "dialog-closedby",
    files: ["src/lib/modal/closed-by.ts"],
    adopt: "Delete it, its test and its {@attach} in modal.svelte.",
    until: "oldest-safari",
  },
  {
    feature: "anchor-positioning",
    files: ["src/lib/popover/anchor.ts"],
    adopt:
      "Delete it, its tests, ALIGNS and the {@attach} in popover.svelte, and --anchor-width in autocomplete.svelte.",
    until: "oldest-safari",
  },
  {
    feature: "scroll-driven-animations",
    files: ["src/lib/top-app-bar/top-app-bar.svelte"],
    adopt: "Drop the supports-[animation-timeline:scroll()] guard.",
    until: "oldest-safari",
  },
];

describe.each(WORKAROUNDS)(
  "$feature workaround",
  ({ feature, files, adopt, until }) => {
    test("names a web-features feature", () => {
      const entry = features[feature];
      expect(entry, `${feature} isn't in web-features`).toBeDefined();
      expect(
        entry.kind,
        `${feature} was ${entry.kind} in web-features; update its id`,
      ).toBe("feature");
    });

    test("points at files that exist", () => {
      for (const file of files) {
        expect(existsSync(file), `${file} doesn't exist`).toBe(true);
      }
    });

    test("is still needed", () => {
      const entry = features[feature];
      if (entry.kind !== "feature") return;
      const { baseline, support } = entry.status;
      const ready =
        until === "baseline"
          ? baseline !== false
          : Number(support.safari_ios) <= OLDEST_SAFARI;
      expect(
        ready,
        `${feature} is ready to adopt in ${files.join(", ")}: ${adopt}`,
      ).toBe(false);
    });
  },
);
