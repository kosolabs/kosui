import { expect, test } from "vitest";
import { place } from "./anchor.js";

const anchor = { start: 100, end: 140 };

test("places a popover against or in line with its anchor", () => {
  expect(place("before", anchor, 50, 500)).toBe(44);
  expect(place("start", anchor, 50, 500)).toBe(100);
  expect(place("center", anchor, 50, 500)).toBe(95);
  expect(place("end", anchor, 50, 500)).toBe(90);
  expect(place("after", anchor, 50, 500)).toBe(146);
});

test("flips when it only fits on the other side", () => {
  expect(place("after", anchor, 50, 180)).toBe(44);
  expect(place("before", anchor, 120, 500)).toBe(146);
  expect(place("start", anchor, 130, 200)).toBe(10);
});

test("slides into the viewport when it fits on neither side", () => {
  expect(place("start", anchor, 180, 200)).toBe(20);
  expect(place("center", { start: 0, end: 20 }, 100, 500)).toBe(6);
  expect(place("after", anchor, 300, 200)).toBe(0);
});
