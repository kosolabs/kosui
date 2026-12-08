import { describe, expect, test } from "vitest";
import { flatten, navigate } from "./rows.js";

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
