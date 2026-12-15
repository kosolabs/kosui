import type { ComponentDocs } from "#ui";
import ActionsMenuExample from "./examples/actions-menu.svelte";
import BesideTheScrollerExample from "./examples/beside-the-scroller.svelte";
import actionsMenuSource from "./examples/actions-menu.svelte?raw";
import besideTheScrollerSource from "./examples/beside-the-scroller.svelte?raw";

export const docs: ComponentDocs = {
  intro:
    "A top app bar heads a screen with its title, a navigation button before it, like back or a menu, and actions after it. It's Material 3's small top app bar: it sits on the page's surface and rises to a container color as content scrolls under it, so people can tell where the page starts. It sticks to the top of the element that scrolls, and needs no JavaScript to notice the scroll. When a page sets `viewport-fit=cover`, the bar reaches under the status bar and keeps its content below it.",
  examples: [
    {
      title: "Actions in a menu",
      description:
        "Keep two or three actions in the bar and put the rest in a [Menu](/menus). A long title truncates with `truncate` on the heading, so the actions stay put.",
      source: actionsMenuSource,
      component: ActionsMenuExample,
    },
    {
      title: "Beside the scroller",
      description:
        "The bar watches the nearest element that scrolls around it. When the bar sits beside the scroller instead, like above an app's scrolling `<main>`, name the scroller's timeline with `scroll-timeline`, share the name from a common ancestor with `timeline-scope`, and point the bar at it with `animation-timeline`.",
      source: besideTheScrollerSource,
      component: BesideTheScrollerExample,
    },
  ],
  accessibility: [
    "TopAppBar renders a `<header>`. Directly in `<body>`, it's the page's `banner` landmark.",
    "Put the title in a heading, usually the page's `<h1>`, so screen readers can find it.",
    "Icon buttons in the bar need names, with `aria-label` or `tooltip`.",
    "The color change follows the scroll position, not time, so it doesn't animate on its own.",
  ],
  api: [
    {
      rows: [
        {
          name: "children",
          type: "Snippet",
          description: "The title, usually a heading.",
        },
        {
          name: "leading",
          type: "Snippet",
          description:
            "Content before the title, usually a back or navigation button.",
        },
        {
          name: "trailing",
          type: "Snippet",
          description: "Content after the title, like action buttons.",
        },
        {
          name: "el",
          type: "HTMLElement",
          description: "Bindable. The `<header>`.",
        },
        {
          name: "class",
          type: "ClassValue",
          description:
            "Classes for the `<header>`. Your classes override the bar's, like `[animation-timeline:--content]` to follow a named scroller.",
        },
      ],
      note: "Every other attribute, event handler and attachment passes through to the `<header>`.",
    },
  ],
};
