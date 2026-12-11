import type { ComponentDocs } from "#ui";
import SearchResultsExample from "./examples/search-results.svelte";
import searchResultsSource from "./examples/search-results.svelte?raw";

export const docs: ComponentDocs = {
  intro:
    "Pagination splits a long list into pages, with previous and next and a button for each page. With many pages, it shows the first, the last and the current page, and an ellipsis for the rest. On a phone it shows fewer pages near each end, so it fits on one line.",
  examples: [
    {
      title: "Search results",
      description:
        "Pass `href` and each page is a link, so people can share a page, bookmark it and go back with the browser. Read the page from the URL. `data-sveltekit-noscroll` passes through to the `<nav>`, so changing pages doesn't scroll to the top.",
      source: searchResultsSource,
      component: SearchResultsExample,
    },
  ],
  accessibility: [
    'Pagination is a navigation landmark named "Pagination", so screen reader users can jump to it. Pass `aria-label` to rename it, and give each one on a page its own name.',
    'Pages are named "Page 1", "Page 2" and so on, and the current page is marked `aria-current="page"`.',
    "On the first and last page, previous or next stays in place but is disabled. As a link, it loses its `href` and is marked `aria-disabled`.",
    "Every page is a native link or button, so Tab moves between them and Enter opens one.",
  ],
  api: [
    {
      rows: [
        {
          name: "count",
          type: "number",
          description: "How many pages there are.",
        },
        {
          name: "page",
          type: "number",
          default: "1",
          description:
            "Bindable. The current page, counting from 1. Without `href`, choosing a page sets it.",
        },
        {
          name: "href",
          type: "(page: number) => string",
          description:
            "The URL of a page. With it, pages are links and `page` changes only when you pass a new one, usually read from the URL. Without it, pages are buttons.",
        },
        {
          name: "color",
          type: `"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,
          default: `"primary"`,
          description: "The current page's theme color.",
        },
        {
          name: "size",
          type: `"xs" | "sm" | "md" | "lg" | "xl"`,
          default: `"sm"`,
          description:
            "The height of each page, which is also its width until its number gets too long.",
        },
        {
          name: "shape",
          type: `"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,
          default: `"full"`,
          description: "Each page's corner radius.",
        },
        {
          name: "el",
          type: "HTMLElement",
          description: "Bindable. The pagination's `<nav>`.",
        },
        {
          name: "class",
          type: "ClassValue",
          description: "Classes for the `<nav>`.",
        },
      ],
      note: "Every other attribute, event handler and attachment passes through to the `<nav>`.",
    },
  ],
};
