import type { ComponentDocs } from "#ui";

export const docs: ComponentDocs = {
  intro:
    "A tree grid is a [Tree](/tree) with columns: a table whose rows open and close, like tasks with owners and estimates. It takes the same `items`, `getId`, `getChildren`, `expanded`, `onMove`, `onCopy` and `canDrop` as Tree. The `item` snippet fills the first column, after the chevron, and `cells` adds each row's other `<td>`s. Use it instead of a Tree when rows need more than a name, or hold buttons and other controls.",
  sections: [
    {
      title: "Moving rows",
      description:
        "With `onMove`, drag a row by its first column, or move it with Alt and the arrow keys, as in a [Tree](/tree#moving-rows). Only the first column starts a drag, so the other cells can hold text people select and fields they type in.",
    },
  ],
  examples: [],
  accessibility: [
    'TreeGrid renders a `<table role="treegrid">`. Its rows have `aria-level`, `aria-setsize` and `aria-posinset`, a row with children has `aria-expanded`, and its cells are grid cells. Name it with `aria-label` or a `<caption>`, and give it column headers with `head`.',
    "The tree grid is one stop in the tab order, and its rows take the same keys as a [Tree](/tree)'s: the up and down arrows, Home, End, the right arrow to open a row or go to its first child, and the left arrow to close it or go to its parent. The row you click or move to is selected, with `aria-selected`.",
    'Tab moves from a row to the controls in its cells, which keep their own keys: the arrows in a text field move its cursor, not the selected row. Name each control after its row, like "Write the docs done".',
    "With `onMove`, Alt and the arrows move the selected row, and the tree grid announces where it went, as a [Tree](/tree) does.",
  ],
  api: [
    {
      rows: [
        {
          name: "items",
          type: "T[]",
          description: "The top-level items.",
        },
        {
          name: "getId",
          type: "(item: T) => string",
          description:
            "An item's id, unique among its siblings. A row's key is the ids on its path joined with `/`.",
        },
        {
          name: "getChildren",
          type: "(item: T) => T[] | undefined",
          description: "An item's children.",
        },
        {
          name: "expanded",
          type: "ReadonlySet<string>",
          default: "new Set()",
          description: "Bindable. The keys of the open rows.",
        },
        {
          name: "onMove",
          type: "(move: TreeMove<T>) => void",
          description: "Makes rows movable, as in a [Tree](/tree).",
        },
        {
          name: "onCopy",
          type: "(move: TreeMove<T>) => void",
          description:
            "Lets people hold Alt while they drop to add the item in a second place.",
        },
        {
          name: "canDrop",
          type: "(move: TreeMove<T>) => boolean",
          description: "Return `false` to refuse a move or copy.",
        },
        {
          name: "head",
          type: "Snippet",
          description:
            "The header row's `<th>`s, the first for the tree column.",
        },
        {
          name: "item",
          type: "Snippet<[T]>",
          description: "Fills a row's first cell, after its chevron.",
        },
        {
          name: "cells",
          type: "Snippet<[T]>",
          description: "A row's other `<td>`s.",
        },
        {
          name: "size",
          type: `"xs" | "sm" | "md" | "lg" | "xl"`,
          default: `"md"`,
          description:
            "The height of a row: 32, 40, 48, 56 or 64 pixels. Rows grow to fit what's in them.",
        },
        {
          name: "el",
          type: "HTMLElement",
          description: "Bindable. The `<table>`.",
        },
        {
          name: "class",
          type: "ClassValue",
          description:
            "Classes for the `<table>`, like a width. Your classes override the tree grid's.",
        },
      ],
      note: "Every other attribute, event handler and attachment passes through to the `<table>`.",
    },
  ],
};
