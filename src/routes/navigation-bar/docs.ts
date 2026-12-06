import type { ComponentDocs } from "#ui";
import ResponsiveExample from "./examples/responsive.svelte";
import responsiveSource from "./examples/responsive.svelte?raw";

export const docs: ComponentDocs = {
  intro:
    "A navigation bar switches between an app's top destinations, three to five of them, each with an icon and a short label. It's Material 3's navigation bar along the bottom of small screens, and its navigation rail down the side of larger ones: set `orientation` to `\"vertical\"` for a rail. The current destination's icon sits in a filled indicator. For more destinations, or ones in groups, use a [Drawer](/drawer) with [Nav Items](/nav-item).",
  examples: [
    {
      title: "Responsive",
      description:
        "Switch between a bar and a rail with the screen's width, here with Svelte's `MediaQuery`. The bar goes below the content and the rail beside it. A rail can hold an action above its destinations, like a compose button. Make this window narrower to see the bar.",
      source: responsiveSource,
      component: ResponsiveExample,
    },
  ],
  accessibility: [
    'NavBar renders a `<nav>`, a navigation landmark. Name it with `aria-label`, like "Main".',
    'Each `NavBarItem` is a link. The current one gets `aria-current="page"`, which screen readers announce, as well as the filled indicator.',
    "The label names the link and the icon is decorative, so keep labels short rather than hiding them.",
    "A badge's text is part of the link's name, read before the label. For a count, add visually hidden words with a snippet, like `3<span class=\"sr-only\"> unread</span>`.",
    "The bar along the bottom pads itself above the home indicator on phones that have one.",
  ],
  api: [
    {
      name: "NavBar",
      rows: [
        {
          name: "children",
          type: "Snippet",
          description:
            "The bar's `NavBarItem`s. A rail can hold other content above them, like a button.",
        },
        {
          name: "orientation",
          type: `"horizontal" | "vertical"`,
          default: `"horizontal"`,
          description:
            "A bar whose destinations share its width, or a rail that stacks them.",
        },
        {
          name: "el",
          type: "HTMLElement",
          description: "Bindable. The `<nav>`.",
        },
        {
          name: "class",
          type: "ClassValue",
          description:
            "Classes for the `<nav>`. Your classes override the bar's.",
        },
      ],
      note: "Every other attribute, event handler and attachment passes through to the `<nav>`.",
    },
    {
      name: "NavBarItem",
      rows: [
        { name: "href", type: "string", description: "Where the item links." },
        {
          name: "icon",
          type: "LucideIcon",
          description: "The destination's icon, above its label.",
        },
        {
          name: "children",
          type: "Snippet",
          description: "The label, a word or two.",
        },
        {
          name: "current",
          type: "boolean",
          default: "false",
          description:
            "Whether the item is the current page. In SvelteKit, compare href with page.url.pathname.",
        },
        {
          name: "badge",
          type: "string | Snippet",
          description: "A [Badge](/badge) on the icon, like a count.",
        },
        {
          name: "el",
          type: "HTMLElement",
          description: "Bindable. The `<a>`.",
        },
        {
          name: "class",
          type: "ClassValue",
          description:
            "Classes for the `<a>`. Your classes override the item's.",
        },
      ],
      note: "Every other attribute, event handler and attachment passes through to the `<a>`.",
    },
  ],
};
