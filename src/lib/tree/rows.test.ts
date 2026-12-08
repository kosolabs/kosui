import { describe, expect, test } from "vitest";
import {
  descendants,
  flatten,
  gapLevels,
  keepsShape,
  navigate,
  shift,
  slotOf,
  toMove,
  type TreeRow,
} from "./rows.js";

type Task = { id: string; children?: Task[] };

const shared: Task = { id: "shared", children: [{ id: "leaf" }] };
const items: Task[] = [
  { id: "a", children: [shared, { id: "a2" }] },
  { id: "b", children: [shared] },
];
const accessors = {
  getId: (task: Task) => task.id,
  getChildren: (task: Task) => task.children,
};
const keys = (expanded: string[]) =>
  flatten(items, accessors, new Set(expanded)).map((row) => row.key);

describe("flatten", () => {
  test("shows only the top level when nothing is expanded", () => {
    expect(keys([])).toEqual(["a", "b"]);
  });

  test("shows an expanded row's children after it", () => {
    expect(keys(["a"])).toEqual(["a", "a/shared", "a/a2", "b"]);
  });

  test("expands each place an item appears on its own", () => {
    expect(keys(["a", "b", "b/shared"])).toEqual([
      "a",
      "a/shared",
      "a/a2",
      "b",
      "b/shared",
      "b/shared/leaf",
    ]);
  });

  test("hides the children of a row under a collapsed one", () => {
    expect(keys(["a/shared"])).toEqual(["a", "b"]);
  });

  test("gives each row its level and place among its siblings", () => {
    const row = flatten(items, accessors, new Set(["a"]))[2];
    expect(row).toMatchObject({ key: "a/a2", level: 2, index: 1, siblings: 2 });
    expect(row.parent?.key).toBe("a");
  });

  test("a row without children isn't expanded, even if its key is", () => {
    const [, row] = flatten(items, accessors, new Set(["a", "a/a2"])).slice(1);
    expect(row.expanded).toBe(false);
  });
});

describe("navigate", () => {
  const rows = flatten(items, accessors, new Set(["a"]));
  const [a, shared, a2, b] = rows;

  test("up and down move between visible rows and stop at the ends", () => {
    expect(navigate(rows, shared, "ArrowDown")).toEqual({ focus: a2 });
    expect(navigate(rows, shared, "ArrowUp")).toEqual({ focus: a });
    expect(navigate(rows, a, "ArrowUp")).toBeUndefined();
    expect(navigate(rows, b, "ArrowDown")).toBeUndefined();
  });

  test("Home and End go to the first and last rows", () => {
    expect(navigate(rows, a2, "Home")).toEqual({ focus: a });
    expect(navigate(rows, a, "End")).toEqual({ focus: b });
  });

  test("right expands a closed row, then moves to its first child", () => {
    expect(navigate(rows, shared, "ArrowRight")).toEqual({ expand: true });
    expect(navigate(rows, a, "ArrowRight")).toEqual({ focus: shared });
    expect(navigate(rows, a2, "ArrowRight")).toBeUndefined();
  });

  test("left collapses an open row, then moves to its parent", () => {
    expect(navigate(rows, a, "ArrowLeft")).toEqual({ expand: false });
    expect(navigate(rows, a2, "ArrowLeft")).toEqual({ focus: a });
    expect(navigate(rows, b, "ArrowLeft")).toBeUndefined();
  });
});

describe("moving rows", () => {
  type Node = { id: string; children: Node[] };
  const node = (id: string, children: Node[] = []): Node => ({ id, children });
  const leaf = node("leaf");
  const x = node("x", [leaf]);
  const tree = [node("a", [x, node("y")]), node("b", [x])];
  const nodeAccessors = {
    getId: (n: Node) => n.id,
    getChildren: (n: Node) => n.children,
  };
  const rows = flatten(tree, nodeAccessors, new Set(["a", "a/x"]));
  const [a, ax, axLeaf, ay, b] = rows;

  test("a gap takes levels between the row below and the row above", () => {
    expect(gapLevels(rows, 0)).toEqual([1, 1]);
    expect(gapLevels(rows, 2)).toEqual([3, 3]);
    expect(gapLevels(rows, 3)).toEqual([2, 3]);
    expect(gapLevels(rows, 4)).toEqual([1, 2]);
    expect(gapLevels(rows, 5)).toEqual([1, 1]);
  });

  test("a gap's level picks which row the drop goes after", () => {
    expect(slotOf(rows, { gap: 0, level: 1 })).toEqual({
      parent: undefined,
      index: 0,
    });
    expect(slotOf(rows, { gap: 3, level: 3 })).toEqual({
      parent: ax,
      index: 1,
    });
    expect(slotOf(rows, { gap: 3, level: 2 })).toEqual({ parent: a, index: 1 });
    expect(slotOf(rows, { gap: 4, level: 1 })).toEqual({
      parent: undefined,
      index: 1,
    });
    expect(slotOf(rows, { into: 4 })).toEqual({ parent: b, index: 0 });
  });

  test("a move's index is where the item ends up", () => {
    expect(toMove(a, { parent: undefined, index: 2 }, false)?.to).toEqual({
      parent: undefined,
      index: 1,
    });
    expect(toMove(b, { parent: undefined, index: 0 }, false)?.to).toEqual({
      parent: undefined,
      index: 0,
    });
    expect(toMove(ay, { parent: b, index: 1 }, false)).toEqual({
      item: ay.item,
      from: { parent: a.item, index: 1 },
      to: { parent: b.item, index: 1 },
    });
  });

  test("a move that leaves a row where it is isn't a move", () => {
    expect(toMove(ay, { parent: a, index: 1 }, false)).toBeUndefined();
    expect(toMove(ay, { parent: a, index: 2 }, false)).toBeUndefined();
    expect(toMove(ay, { parent: a, index: 2 }, true)).toBeDefined();
  });

  test("alt and the arrows step through siblings and in and out of them", () => {
    expect(shift(rows, ay, "ArrowUp")).toEqual({ parent: ax, index: 1 });
    expect(shift(rows, ax, "ArrowDown")).toEqual({ parent: a, index: 2 });
    expect(shift(rows, ax, "ArrowUp")).toEqual({ parent: undefined, index: 0 });
    expect(shift(rows, ay, "ArrowDown")).toEqual({
      parent: undefined,
      index: 1,
    });
    expect(shift(rows, b, "ArrowUp")).toEqual({ parent: a, index: 2 });
    expect(shift(rows, a, "ArrowDown")).toEqual({
      parent: undefined,
      index: 2,
    });
    expect(shift(rows, ay, "ArrowRight")).toEqual({ parent: ax, index: 1 });
    expect(shift(rows, axLeaf, "ArrowLeft")).toEqual({ parent: a, index: 1 });
    expect(shift(rows, a, "ArrowUp")).toBeUndefined();
    expect(shift(rows, a, "ArrowLeft")).toBeUndefined();
  });

  const keeps = (row: TreeRow<Node>, parent: Node | undefined, copy = false) =>
    keepsShape(
      toMove(
        row,
        { parent: rows.find((r) => r.item === parent), index: 0 },
        copy,
      )!,
      copy,
      tree,
      nodeAccessors,
      descendants(row.item, nodeAccessors.getChildren),
    );

  test("an item can't go inside itself, by any path", () => {
    expect(keeps(a, x)).toBe(false);
    expect(keeps(a, leaf)).toBe(false);
    expect(keeps(ax, leaf)).toBe(false);
    expect(keeps(ay, x)).toBe(true);
  });

  test("an item can't join siblings that already have its id", () => {
    expect(keeps(ax, b.item)).toBe(false);
    expect(keeps(ay, b.item)).toBe(true);
    expect(keeps(ay, a.item, true)).toBe(false);
  });
});
