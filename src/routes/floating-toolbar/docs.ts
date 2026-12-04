import type { ComponentDocs } from "#ui";
import KeepItsPlaceExample from "./examples/keep-its-place.svelte";
import keepItsPlaceSource from "./examples/keep-its-place.svelte?raw";

export const docs: ComponentDocs = {
  intro:
    "A floating toolbar holds an app's tools above its content, like the pens in a drawing app. It's Material 3's floating toolbar, and like the tool palette on an iPad, people can drag it by its grip. When they let go, it snaps to the nearest corner or the middle of an edge, so it doesn't settle over their work. The app can choose other places to snap to, or turn snapping off. It stays 16 pixels inside the window, and keeps its corner when the window changes shape, like when a tablet turns.",
  examples: [
    {
      title: "Keep its place",
      description:
        "`place` is where the toolbar sits, from 0 to 1 across and down the room the window leaves it, so `{ x: 0.5, y: 1 }` is the bottom center. It changes when a drag ends or an arrow key moves the toolbar, not on every move, so bind it with a getter and setter to save it, here in `localStorage`. To show or hide the toolbar, render it or don't. This palette leaves out the snaps along the top, so it never covers the site's header.",
      source: keepItsPlaceSource,
      component: KeepItsPlaceExample,
    },
  ],
  accessibility: [
    'FloatingToolbar is a `role="toolbar"`. Give it a name with `aria-label`, like "Ink" or "Formatting".',
    'The grip is a button named "Move toolbar". With it focused, the arrow keys move the toolbar to the next snap in that direction, or a tenth of the way across without snaps, so it can be moved without a mouse.',
    "Tab moves to the grip and then to each control in order.",
    "Only the grip drags the toolbar, and only with the pointer that pressed it, so a pen or another finger keeps working on the page underneath.",
    "With reduced motion, the toolbar snaps into place without sliding.",
  ],
  api: [
    {
      rows: [
        {
          name: "children",
          type: "Snippet",
          description: "The toolbar's controls, after the grip.",
        },
        {
          name: "place",
          type: "{ x: number; y: number }",
          default: "{ x: 0.5, y: 1 }",
          description:
            "Bindable. Where the toolbar sits, from 0 to 1 across and down the room the window leaves it. Dragging and the arrow keys set it.",
        },
        {
          name: "snaps",
          type: "{ x: number; y: number }[]",
          default: "FLOATING_TOOLBAR_SNAPS",
          description:
            "The places the toolbar snaps to when it's dropped, as `place` values. The default, exported as `FLOATING_TOOLBAR_SNAPS`, is the four corners and the middle of each edge; filter it to keep the toolbar off something. Pass `[]` to turn snapping off, so the toolbar stays where it's dropped.",
        },
        {
          name: "shape",
          type: `"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,
          default: `"full"`,
          description:
            "The toolbar's corner radius. The default is Material 3's floating toolbar shape.",
        },
        {
          name: "el",
          type: "HTMLElement",
          description: "Bindable. The toolbar's `<div>`.",
        },
        {
          name: "class",
          type: "ClassValue",
          description: "Classes for the toolbar's `<div>`.",
        },
      ],
      note: "Every other attribute, event handler and attachment passes through to the toolbar's `<div>`.",
    },
  ],
};
