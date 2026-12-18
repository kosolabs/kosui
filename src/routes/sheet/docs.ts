import type { ComponentDocs } from "#ui";

export const docs: ComponentDocs = {
  intro:
    "Sheets hold supporting content, like view settings or details, along the edge of the screen. A standard sheet sits above the page without blocking it, so changes show behind it as they're made. A modal sheet dims the page and keeps focus until it closes. Side sheets become bottom sheets on screens narrower than 40rem, Tailwind's `sm` breakpoint. When a page sets `viewport-fit=cover`, a sheet reaches the screen's edges and keeps its content clear of the status bar and the home indicator.",
  examples: [],
  accessibility: [
    "A sheet has the `dialog` role. Name it with `aria-label` or `aria-labelledby`.",
    "A standard sheet leaves focus where it was when it opens, and doesn't trap it. It follows the button that opened it in the Tab order, so Tab moves from that button into the sheet and on past it. Escape closes it while focus is inside, and so should a close button of its own.",
    "A modal sheet is a [Modal](/modal): the rest of the page is inert, and Escape, a click on the backdrop and Android's back gesture close it. It takes focus itself when it opens, so a tap doesn't put a focus ring on its first control, and Tab moves to that control.",
    'When a sheet closes with focus inside it, focus returns to the button that opened it. Give that button `aria-haspopup="dialog"` and `aria-expanded`.',
    "`start` is the left edge in left-to-right languages and the right edge in right-to-left ones.",
    "Sheets don't slide when reduced motion is requested.",
  ],
  api: [
    {
      rows: [
        {
          name: "open",
          type: "boolean",
          default: "false",
          description:
            "Bindable. Whether the sheet is showing. Escape sets it to false, as does a backdrop click on a modal sheet.",
        },
        {
          name: "side",
          type: `"start" | "end" | "bottom"`,
          default: `"end"`,
          description:
            "The edge the sheet sits along. Side sheets move to the bottom on screens narrower than 40rem, Tailwind's `sm` breakpoint.",
        },
        {
          name: "modal",
          type: "boolean",
          default: "false",
          description:
            "Whether the sheet dims and blocks the page until it closes.",
        },
        {
          name: "shape",
          type: `"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,
          default: `"lg" at the side, "xl" at the bottom`,
          description: "The radius of the corners on the open edge.",
        },
        {
          name: "onCancel",
          type: "() => void",
          description:
            "Called when someone dismisses the sheet with Escape, or a modal sheet with its backdrop or the back gesture.",
        },
        {
          name: "el",
          type: "HTMLElement",
          description:
            "Bindable. The sheet: a `<div>`, or a `<dialog>` when it's modal.",
        },
        {
          name: "class",
          type: "ClassValue",
          description:
            "Classes for the sheet, such as its width or padding. A side sheet is 20rem wide; size it with `sm:` classes, like `sm:w-1/2`, so they don't apply when it moves to the bottom. A bottom sheet is as wide as the screen up to 40rem, and up to half its height, so the page stays in view, or up to 4.5rem short of the top when it's modal.",
        },
        {
          name: "children",
          type: "Snippet",
          description: "The sheet's content.",
        },
      ],
      note: "Every other attribute, event handler and attachment passes through to the sheet.",
    },
  ],
};
