import type { ComponentDocs } from "#ui";
import SharedTasksExample from "./examples/shared-tasks.svelte";
import sharedTasksSource from "./examples/shared-tasks.svelte?raw";

export const docs: ComponentDocs = {
  intro:
    "A tree shows items inside other items, like folders or tasks, and lets people open and close each one. Give it the top-level `items`, and `getId` and `getChildren` to find each item's id and children, and render each item with the `item` snippet. Rows with children have a chevron that opens and closes them.",
  sections: [
    {
      title: "Moving rows",
      description:
        "With `onMove`, rows can be dragged, or moved with Alt and the arrow keys. Drop a row on the middle of another to put it inside, or between two rows to put it there; how far left or right you drag picks the level. Hovering over a closed row opens it. The tree calls `onMove` with the item, where it was and where it goes, and you make the move in your data: `to.index` is where the item ends up among `to.parent`'s children, and a `parent` of `undefined` is the top level. Rows can't be dropped inside themselves or next to a sibling with the same id, and `canDrop` can refuse other moves, like putting files inside files in the playground.",
    },
  ],
  examples: [
    {
      title: "Items with more than one parent",
      description:
        "An item can appear in more than one place, like a task two milestones depend on. Each place is its own row, which opens and closes on its own. A row's key is the ids on its path joined with `/`, like `launch/docs`, and `bind:expanded` holds the keys of the open rows, so you can save them or open rows yourself. With `onCopy`, holding Alt (Option on a Mac) while you drop adds the item in a second place instead of moving it, and the tree calls `onCopy` instead of `onMove`. Rows can't be dropped anywhere that would make an item its own descendant.",
      source: sharedTasksSource,
      component: SharedTasksExample,
    },
  ],
  accessibility: [
    'Tree renders a `<ul role="tree">` of `<li role="treeitem">` rows. Each row has `aria-level`, `aria-setsize` and `aria-posinset`, so screen readers announce where it is, like "level 2, 1 of 2", and a row with children has `aria-expanded`. Name the tree with `aria-label`.',
    "The tree is one stop in the tab order. The up and down arrows move between the rows you can see, and Home and End go to the first and last. The right arrow opens a closed row, then moves to its first child; the left arrow closes an open row, then moves to its parent. The row you click or move to is selected, as in a file browser, with `aria-selected`. Tab leaves the tree, and coming back returns to that row.",
    'With `onMove`, Alt and the up and down arrows move the focused row past its neighbor, into a neighbor that\'s open, or out of its parent at either end. Alt and the right arrow moves it into the row above, and Alt and the left arrow moves it out of its parent. Focus stays on the row, and the tree announces where it went, like "app.html moved to position 1 of 2, level 2".',
    "Dragging uses the browser's own drag and drop, so it works with a mouse, a finger or Apple Pencil. On a touchscreen, press and hold a row to pick it up.",
    "A row is named by its text, so keep the `item` snippet to text and icons. For columns, or buttons and other controls in rows, use a [Tree Grid](/tree-grid).",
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
          description:
            "An item's children. A row with none has no chevron and can't open.",
        },
        {
          name: "item",
          type: "Snippet<[T]>",
          description: "Renders an item's row, after its chevron.",
        },
        {
          name: "expanded",
          type: "ReadonlySet<string>",
          default: "new Set()",
          description:
            "Bindable. The keys of the open rows. A row opens only if its parent is open too.",
        },
        {
          name: "onMove",
          type: "(move: TreeMove<T>) => void",
          description:
            "Makes rows movable by dragging and with Alt and the arrow keys. Called with `{ item, from, to }`, where `from` and `to` are each `{ parent, index }`. Move the item from `from.parent`'s children to `to.index` in `to.parent`'s.",
        },
        {
          name: "onCopy",
          type: "(move: TreeMove<T>) => void",
          description:
            "Lets people hold Alt while they drop to add the item at `to` and keep it at `from`, for items with more than one parent.",
        },
        {
          name: "canDrop",
          type: "(move: TreeMove<T>) => boolean",
          description:
            "Return `false` to refuse a move or copy, like into an item that can't have children.",
        },
        {
          name: "size",
          type: `"xs" | "sm" | "md" | "lg" | "xl"`,
          default: `"sm"`,
          description:
            "The height of a row: 28, 36, 44, 52 or 60 pixels. Rows grow to fit what's in them.",
        },
        {
          name: "el",
          type: "HTMLElement",
          description: "Bindable. The `<ul>`.",
        },
        {
          name: "class",
          type: "ClassValue",
          description:
            "Classes for the `<ul>`, like a width. Your classes override the tree's.",
        },
      ],
      note: "Every other attribute, event handler and attachment passes through to the `<ul>`.",
    },
  ],
};
