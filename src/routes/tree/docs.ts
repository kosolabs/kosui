import type { ComponentDocs } from "#ui";
import SharedTasksExample from "./examples/shared-tasks.svelte";
import sharedTasksSource from "./examples/shared-tasks.svelte?raw";

export const docs: ComponentDocs = {
  intro:
    "A tree shows items inside other items, like folders or tasks, and lets people open and close each one. Give it the top-level `items`, and `getId` and `getChildren` to find each item's id and children, and render each item with the `item` snippet. Rows with children have a chevron that opens and closes them.",
  examples: [
    {
      title: "Items with more than one parent",
      description:
        "An item can appear in more than one place, like a task two milestones depend on. Each place is its own row, which opens and closes on its own. A row's key is the ids on its path joined with `/`, like `launch/docs`, and `bind:expanded` holds the keys of the open rows, so you can save them or open rows yourself.",
      source: sharedTasksSource,
      component: SharedTasksExample,
    },
  ],
  accessibility: [
    'Tree renders a `<ul role="tree">` of `<li role="treeitem">` rows. Each row has `aria-level`, `aria-setsize` and `aria-posinset`, so screen readers announce where it is, like "level 2, 1 of 2", and a row with children has `aria-expanded`. Name the tree with `aria-label`.',
    "The tree is one stop in the tab order. The up and down arrows move between the rows you can see, and Home and End go to the first and last. The right arrow opens a closed row, then moves to its first child; the left arrow closes an open row, then moves to its parent. The row you click or move to is selected, as in a file browser, with `aria-selected`. Tab leaves the tree, and coming back returns to that row.",
    "A row is named by its text, so keep the `item` snippet to text and icons. For buttons or other controls in rows, use a table.",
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
