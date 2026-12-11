import { describe, expect, it } from "vitest";
import { pageItems } from "./page-items.js";

describe("pageItems with three pages at each edge", () => {
  it("shows every page when there are five or fewer", () => {
    expect(pageItems(1, 1, 3)).toEqual([1]);
    expect(pageItems(3, 5, 3)).toEqual([1, 2, 3, 4, 5]);
  });

  it("shows the first three pages near the start", () => {
    expect(pageItems(1, 20, 3)).toEqual([1, 2, 3, "ellipsis", 20]);
    expect(pageItems(3, 20, 3)).toEqual([1, 2, 3, "ellipsis", 20]);
  });

  it("shows the last three pages near the end", () => {
    expect(pageItems(18, 20, 3)).toEqual([1, "ellipsis", 18, 19, 20]);
    expect(pageItems(20, 20, 3)).toEqual([1, "ellipsis", 18, 19, 20]);
  });

  it("shows only the current page in the middle", () => {
    expect(pageItems(10, 20, 3)).toEqual([1, "ellipsis", 10, "ellipsis", 20]);
  });

  it("never hides a single page behind an ellipsis", () => {
    for (let count = 6; count <= 12; count++) {
      for (let page = 1; page <= count; page++) {
        const items = pageItems(page, count, 3);
        items.forEach((item, index) => {
          if (item === "ellipsis") {
            const before = items[index - 1] as number;
            const after = items[index + 1] as number;
            expect(after - before).toBeGreaterThan(2);
          }
        });
        expect(items).toHaveLength(5);
        expect(items).toContain(page);
      }
    }
  });
});

describe("pageItems with two pages at each edge", () => {
  it("shows every page when there are three or fewer", () => {
    expect(pageItems(2, 3, 2)).toEqual([1, 2, 3]);
  });

  it("shows the first two or last two pages near an edge", () => {
    expect(pageItems(2, 20, 2)).toEqual([1, 2, "ellipsis", 20]);
    expect(pageItems(19, 20, 2)).toEqual([1, "ellipsis", 19, 20]);
  });

  it("never shows more than three pages", () => {
    for (let count = 1; count <= 12; count++) {
      for (let page = 1; page <= count; page++) {
        const items = pageItems(page, count, 2);
        expect(
          items.filter((item) => item !== "ellipsis").length,
        ).toBeLessThanOrEqual(3);
        expect(items).toContain(page);
      }
    }
  });
});
