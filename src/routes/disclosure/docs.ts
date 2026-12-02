import type { ComponentDocs } from "#ui";
import AccordionExample from "./examples/accordion.svelte";
import ExpandAllExample from "./examples/expand-all.svelte";
import accordionSource from "./examples/accordion.svelte?raw";
import expandAllSource from "./examples/expand-all.svelte?raw";

export const docs: ComponentDocs = {
  intro:
    "A disclosure hides content under a summary that people click to show it, like the answer to a question or settings most people don't need. Several disclosures in a row make an accordion. To switch between sections and always show one, use [Tabs](/tabs).",
  examples: [
    {
      title: "Accordion",
      description:
        "Give disclosures the same `name` and opening one closes the others, so only one is open at a time. Leave `name` out to let any number stay open.",
      source: accordionSource,
      component: AccordionExample,
    },
    {
      title: "Expand all",
      description:
        "Bind `open` to open or close disclosures from code, like with buttons that expand or collapse them all.",
      source: expandAllSource,
      component: ExpandAllExample,
    },
  ],
  accessibility: [
    "Disclosure is a native `<details>` and `<summary>`, so the summary is a button that says whether it's expanded, and Enter and Space open and close it.",
    "In browsers that support it, find in page searches the hidden content too and opens the disclosure that holds a match.",
    "Keep the summary short and put interactive content, like links and buttons, in the content instead.",
    "Opening and closing animate in browsers that can, unless someone has asked for reduced motion.",
  ],
  api: [
    {
      rows: [
        {
          name: "summary",
          type: "Snippet",
          description: "What's always shown, and what people click to open it.",
        },
        {
          name: "children",
          type: "Snippet",
          description: "The content that opens and closes.",
        },
        {
          name: "open",
          type: "boolean",
          default: "false",
          description: "Bindable. Whether the content is shown.",
        },
        {
          name: "size",
          type: `"xs" | "sm" | "md" | "lg" | "xl"`,
          default: `"md"`,
          description:
            "The summary fills at least a row of this size, and grows when its text wraps.",
        },
        {
          name: "el",
          type: "HTMLDetailsElement",
          description: "Bindable. The `<details>`.",
        },
      ],
      note: "Every other attribute, event handler and attachment passes through to the `<details>`, including `name` and `class`.",
    },
  ],
};
