import { describe, expect, it } from "vitest";
import { FLOATING_TOOLBAR_SNAPS, snap, step } from "./place.js";

const SQUARE = { x: 100, y: 100 };

describe("snap", () => {
  it("snaps to the nearest corner", () => {
    expect(snap({ x: 0.1, y: 0.2 }, FLOATING_TOOLBAR_SNAPS, SQUARE)).toEqual({
      x: 0,
      y: 0,
    });
    expect(snap({ x: 0.9, y: 0.8 }, FLOATING_TOOLBAR_SNAPS, SQUARE)).toEqual({
      x: 1,
      y: 1,
    });
  });

  it("snaps to the middle of the nearest edge", () => {
    expect(snap({ x: 0.4, y: 0.95 }, FLOATING_TOOLBAR_SNAPS, SQUARE)).toEqual({
      x: 0.5,
      y: 1,
    });
    expect(snap({ x: 0.1, y: 0.6 }, FLOATING_TOOLBAR_SNAPS, SQUARE)).toEqual({
      x: 0,
      y: 0.5,
    });
  });

  it("measures in pixels, so a wide viewport favors the nearer side", () => {
    const wide = { x: 1000, y: 100 };
    expect(snap({ x: 0.3, y: 0.3 }, FLOATING_TOOLBAR_SNAPS, wide)).toEqual({
      x: 0.5,
      y: 0,
    });
  });

  it("snaps only to the snaps it's given", () => {
    const bottom = [
      { x: 0, y: 1 },
      { x: 1, y: 1 },
    ];
    expect(snap({ x: 0.2, y: 0 }, bottom, SQUARE)).toEqual({ x: 0, y: 1 });
  });

  it("stays where it is without snaps", () => {
    expect(snap({ x: 0.3, y: 0.4 }, [], SQUARE)).toEqual({ x: 0.3, y: 0.4 });
  });
});

describe("step", () => {
  it("moves to the next snap in the direction", () => {
    expect(step({ x: 0.5, y: 1 }, FLOATING_TOOLBAR_SNAPS, -1, 0)).toEqual({
      x: 0,
      y: 1,
    });
    expect(step({ x: 0, y: 1 }, FLOATING_TOOLBAR_SNAPS, 0, -1)).toEqual({
      x: 0,
      y: 0.5,
    });
  });

  it("prefers the snap straight ahead to a nearer one aside", () => {
    expect(step({ x: 0.5, y: 1 }, FLOATING_TOOLBAR_SNAPS, 0, -1)).toEqual({
      x: 0.5,
      y: 0,
    });
    expect(step({ x: 0, y: 0.5 }, FLOATING_TOOLBAR_SNAPS, 1, 0)).toEqual({
      x: 1,
      y: 0.5,
    });
  });

  it("stays put with no snap ahead", () => {
    expect(step({ x: 0, y: 1 }, FLOATING_TOOLBAR_SNAPS, -1, 0)).toEqual({
      x: 0,
      y: 1,
    });
  });

  it("moves a tenth of the room without snaps, up to the edge", () => {
    const moved = step({ x: 0.5, y: 0.5 }, [], 1, 0);
    expect(moved.x).toBeCloseTo(0.6);
    expect(moved.y).toBe(0.5);
    expect(step({ x: 0.95, y: 0.5 }, [], 1, 0)).toEqual({ x: 1, y: 0.5 });
  });
});
