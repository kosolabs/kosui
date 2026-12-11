import type { ComponentDocs } from "#ui";
import NumbersExample from "./examples/numbers.svelte";
import SortingExample from "./examples/sorting.svelte";
import WideExample from "./examples/wide.svelte";
import numbersSource from "./examples/numbers.svelte?raw";
import sortingSource from "./examples/sorting.svelte?raw";
import wideSource from "./examples/wide.svelte?raw";

export const docs: ComponentDocs = {
  intro:
    "A Table is a native `<table>` with Material's data table look: an outline, a line between rows, and a highlight on the row under the pointer. Write the rows yourself with `<thead>`, `<tbody>`, `<tr>`, `<th>` and `<td>`, so a table can hold anything a cell can.",
  examples: [
    {
      title: "Numbers",
      description:
        "Line numbers up on the right with `text-end` and `tabular-nums` on their cells and headers; a cell's own classes win over the table's. A `<caption>` names the table. Make the first cell of each row a `<th scope=\"row\">` so screen readers read it with every cell in the row.",
      source: numbersSource,
      component: NumbersExample,
    },
    {
      title: "Sorting",
      description:
        "Table doesn't sort; your app does, so it can sort however its data needs. Put a button in each header that sorts, and set `aria-sort` on the header of the sorted column, so screen readers announce the order.",
      source: sortingSource,
      component: SortingExample,
    },
    {
      title: "Wide tables",
      description:
        'A table is as wide as its content. For one that may not fit, wrap it in an element with `overflow-x-auto`. Give the wrapper `role="region"`, a name and `tabindex="0"`, so people can scroll it with the keyboard.',
      source: wideSource,
      component: WideExample,
    },
  ],
  accessibility: [
    "Table renders a native `<table>`, so screen readers announce its rows and columns and let people move between cells.",
    "Name a table with a `<caption>`, or with `aria-label` when a visible heading is enough.",
    'Use `<th>` for headers, with `scope="col"` or `scope="row"`, so each cell is read with its headers.',
    "Don't use a table for layout; it tells screen readers the content is data.",
  ],
  api: [
    {
      rows: [
        {
          name: "children",
          type: "Snippet",
          description:
            "The table's content: a `<caption>`, `<thead>`, `<tbody>` and `<tfoot>` with their rows.",
        },
        {
          name: "size",
          type: `"xs" | "sm" | "md" | "lg" | "xl"`,
          default: `"lg"`,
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
            "Classes for the table. Your classes override the table's.",
        },
      ],
      note: "Every other attribute, event handler and attachment passes through to the `<table>`.",
    },
  ],
};
