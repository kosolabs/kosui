import type { ComponentDocs } from "#ui";
import IconsExample from "./examples/icons.svelte";
import NestedExample from "./examples/nested.svelte";
import ScrollingExample from "./examples/scrolling.svelte";
import iconsSource from "./examples/icons.svelte?raw";
import nestedSource from "./examples/nested.svelte?raw";
import scrollingSource from "./examples/scrolling.svelte?raw";

export const docs: ComponentDocs = {
  intro:
    "Tabs switch between sections of related content on the same page, showing one at a time. To change how the same content is shown, like a calendar's day or week view, use a [Button Group](/button-group); to go to another page, use links.",
  examples: [
    {
      title: "With icons",
      description:
        "Put an icon before a tab's label. Tabs share the list's width equally.",
      source: iconsSource,
      component: IconsExample,
    },
    {
      title: "Secondary tabs",
      description:
        'Primary tabs sit at the top of a page and split it into its main sections. Use `level="secondary"` for tabs within one of those sections.',
      source: nestedSource,
      component: NestedExample,
    },
    {
      title: "Many tabs",
      description:
        "When the tabs don't fit, the list scrolls sideways, and choosing a tab with the keyboard scrolls it into view.",
      source: scrollingSource,
      component: ScrollingExample,
    },
  ],
  accessibility: [
    "Tabs follow the ARIA tabs pattern: a `tablist` of `tab` buttons, each controlling the `tabpanel` it shows, and each panel named by its tab.",
    "Tab moves into the list once, onto the chosen tab, and then into its panel. The left and right arrow keys move between tabs and choose them, and Home and End jump to the first and last.",
    "Name the list with `aria-label`, unless a heading right above it already says what the tabs are for.",
    "The chosen tab has an indicator under it as well as a different label color, so it doesn't rely on color alone.",
    "The arrow keys skip a disabled tab. Panels that aren't chosen are hidden, not removed, so what's in them keeps its state.",
  ],
  api: [
    {
      name: "Tabs",
      rows: [
        {
          name: "value",
          type: "T",
          description: "Bindable. The chosen tab's value.",
        },
        {
          name: "onChange",
          type: "(value: T) => void",
          description: "Called when someone chooses a different tab.",
        },
        {
          name: "level",
          type: `"primary" | "secondary"`,
          default: `"primary"`,
          description:
            "Primary tabs split a page into its main sections, with a short, thick indicator under the label. Secondary tabs work within a section, with a thin indicator across the whole tab.",
        },
        {
          name: "color",
          type: `"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,
          default: `"primary"`,
          description:
            "The color of the indicator, and of the chosen label for primary tabs. Plain uses your theme's neutral text color, and inherit the surrounding text color.",
        },
        {
          name: "size",
          type: `"xs" | "sm" | "md" | "lg" | "xl"`,
          default: `"md"`,
          description: "Each tab fills the shared row of this size.",
        },
        {
          name: "el",
          type: "HTMLDivElement",
          description: "Bindable. The `<div>` around the list and its panels.",
        },
      ],
      note: "Every other attribute, event handler and attachment passes through to the `<div>`.",
    },
    {
      name: "TabList",
      rows: [
        {
          name: "el",
          type: "HTMLDivElement",
          description: "Bindable. The `tablist`.",
        },
        {
          name: "class",
          type: "ClassValue",
          description: "Classes for the list, a row by default.",
        },
      ],
      note: "Every other attribute, event handler and attachment passes through to the `<div>`, including `aria-label`.",
    },
    {
      name: "Tab",
      rows: [
        {
          name: "value",
          type: "T",
          description: "The value the tabs take when this tab is chosen.",
        },
        {
          name: "el",
          type: "HTMLButtonElement",
          description: "Bindable. The tab's `<button>`.",
        },
        {
          name: "class",
          type: "ClassValue",
          description: "Classes for the tab. Your classes override the tab's.",
        },
      ],
      note: "Every other attribute, event handler and attachment passes through to the `<button>`, including `disabled`.",
    },
    {
      name: "TabPanel",
      rows: [
        {
          name: "value",
          type: "T",
          description: "The value of the tab that shows this panel.",
        },
        {
          name: "el",
          type: "HTMLDivElement",
          description: "Bindable. The `tabpanel`.",
        },
      ],
      note: "Every other attribute, event handler and attachment passes through to the `<div>`, including `class`.",
    },
  ],
};
