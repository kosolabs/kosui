import type { ComponentDocs } from "#ui";
import CopyFilesExample from "./examples/copy-files.svelte";
import UploadExample from "./examples/upload.svelte";
import WithMessageExample from "./examples/with-message.svelte";
import copyFilesSource from "./examples/copy-files.svelte?raw";
import uploadSource from "./examples/upload.svelte?raw";
import withMessageSource from "./examples/with-message.svelte?raw";

export const docs: ComponentDocs = {
  intro:
    "Progress indicators show that something is loading: how far along it is when you know, or an endless animation when you don't. A ring fits in a small space, like a button. A bar spans the width of what's loading, like a card or a page.",
  examples: [
    {
      title: "Upload",
      description:
        "Name the ring after what's loading, and show the percentage inside it.",
      source: uploadSource,
      component: UploadExample,
    },
    {
      title: "Next to a message",
      description:
        'When text already says what\'s happening, hide the spinner from screen readers and put the text in a `role="status"` region.',
      source: withMessageSource,
      component: WithMessageExample,
    },
    {
      title: "Copying files",
      description:
        "Name the bar after the text that counts what's done, with `aria-labelledby`.",
      source: copyFilesSource,
      component: CopyFilesExample,
    },
  ],
  accessibility: [
    'Both indicators are progress bars named "Loading". Pass `aria-label` to say what\'s loading, or `aria-labelledby` to name one after text on the page.',
    "With `progress`, screen readers announce its value as a percentage. An indeterminate indicator has no value.",
    "When nearby text says what's loading, pass `aria-hidden=\"true\"` so it isn't announced twice. Inside a button, this keeps the spinner out of the button's name.",
    "When someone asks for reduced motion, an indeterminate bar pulses in place instead of sliding.",
  ],
  api: [
    {
      name: "CircularProgress",
      rows: [
        {
          name: "progress",
          type: "number",
          description:
            "How far along it is, from 0 to 1. Leave it out for a spinner.",
        },
        {
          name: "size",
          type: `"xs" | "sm" | "md" | "lg" | "xl"`,
          default: `"sm"`,
          description:
            "16, 24, 32, 40 or 48 pixels, to fit inside a row of the same size. For a larger ring, use a size class, like `size-24`.",
        },
        {
          name: "color",
          type: `"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,
          default: `"primary"`,
          description:
            "The theme color of the ring, its track and its text. Use inherit inside buttons.",
        },
        {
          name: "aria-label",
          type: "string",
          default: `"Loading"`,
          description: "What's loading, for screen readers.",
        },
        {
          name: "el",
          type: "SVGSVGElement",
          description: "Bindable. The ring's `<svg>`.",
        },
        {
          name: "class",
          type: "ClassValue",
          description: "Classes for the ring. Your classes override its own.",
        },
        {
          name: "children",
          type: "Snippet",
          description:
            "Text in the middle, like a percentage. Screen readers announce the value instead.",
        },
      ],
      note: "Every other attribute, event handler and attachment passes through to the ring's `<svg>`.",
    },
    {
      name: "LinearProgress",
      rows: [
        {
          name: "progress",
          type: "number",
          description:
            "How far along it is, from 0 to 1. Leave it out for an indeterminate bar.",
        },
        {
          name: "color",
          type: `"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,
          default: `"primary"`,
          description: "The theme color of the bar and its track.",
        },
        {
          name: "aria-label",
          type: "string",
          default: `"Loading"`,
          description: "What's loading, for screen readers.",
        },
        {
          name: "el",
          type: "HTMLProgressElement",
          description: "Bindable. The bar's `<progress>`.",
        },
        {
          name: "class",
          type: "ClassValue",
          description:
            "Classes for the bar, 4px tall and as wide as its container. Your classes override its own, like `h-2` for a thicker bar.",
        },
      ],
      note: "Every other attribute, event handler and attachment passes through to the bar's `<progress>`.",
    },
  ],
};
