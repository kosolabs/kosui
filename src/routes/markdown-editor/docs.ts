import type { ComponentDocs } from "#ui";
import ChordsExample from "./examples/chords.svelte";
import DiagramsExample from "./examples/diagrams.svelte";
import DialogExample from "./examples/dialog.svelte";
import HighlightingExample from "./examples/highlighting.svelte";
import chordsSource from "./examples/chords.svelte?raw";
import diagramsSource from "./examples/diagrams.svelte?raw";
import dialogSource from "./examples/dialog.svelte?raw";
import highlightingSource from "./examples/highlighting.svelte?raw";

export const docs: ComponentDocs = {
  intro:
    "MarkdownEditor edits Markdown as text and renders it in place. Marks like `**` show only around the cursor, and tables, code blocks, images and diagrams turn back into their source when you click them. Links open when you click them, and turn back into their source when you put the cursor beside them. What you write is never reformatted.\n\nIt's built on [CodeMirror](https://codemirror.net), which only adds to your app's bundle if you use the editor.",
  examples: [
    {
      title: "Adding syntax",
      description:
        "MarkdownEditor takes the same `plugins` as [Markdown](/markdown). This one adds chords in brackets, as in ChordPro: `grammar` finds them and a snippet in `nodes` draws them. `lineClasses` gives a line with chords the same height whether or not they're being edited, so nothing moves.",
      source: chordsSource,
      component: ChordsExample,
    },
    {
      title: "Syntax highlighting",
      description:
        "Snippets in `fences` draw code blocks, by language. This one names the language and colors the code with [highlight.js](https://highlightjs.org), loading only the languages it needs. Import one of its themes for the colors. The same plugin works in [Markdown](/markdown). While a block is being edited, its source isn't colored.",
      source: highlightingSource,
      component: HighlightingExample,
    },
    {
      title: "Diagrams",
      description:
        "A snippet in `fences` draws code blocks in one language. Mermaid is large, so load it the first time there's a diagram to draw.",
      source: diagramsSource,
      component: DiagramsExample,
    },
    {
      title: "In a dialog",
      description:
        "A minimum height leaves room to write, and a maximum height makes long text scroll instead of growing the dialog.",
      source: dialogSource,
      component: DialogExample,
    },
  ],
  accessibility: [
    "The editor is a multiline text box. Name it with `aria-label` or `aria-labelledby`: a `<label>` can't name it, and a placeholder isn't a name.",
    "Tab doesn't indent: it moves focus on, as in any text box. Ctrl+] and Ctrl+[ indent lines, or ⌘] and ⌘[ on a Mac.",
    "Tab also stops at each rendered link, and Enter opens it. Safari needs Option+Tab, as for any link, and Firefox skips links in editable text.",
    "Ctrl+Enter, or ⌘Enter on a Mac, opens the link at the cursor in a new tab.",
    "Arrow keys step into rendered links, tables, code blocks, images and diagrams, so all of the source can be reached without a mouse.",
    "Ctrl+B and Ctrl+I, or ⌘B and ⌘I, make text bold and italic. Enter continues a list, and ends it on an empty item.",
    "Task list checkboxes can be ticked, and are named after their task.",
  ],
  api: [
    {
      rows: [
        {
          name: "value",
          type: "string",
          default: `""`,
          description: "Bindable. The Markdown.",
        },
        {
          name: "preview",
          type: "boolean",
          default: "true",
          description:
            "Renders everything except what's being edited. Without it, Markdown is styled but all of it shows.",
        },
        {
          name: "plugins",
          type: "MarkdownPlugin[]",
          default: "[]",
          description:
            "Adds syntax and changes how it renders. See [Markdown](/markdown) for what a plugin has.",
        },
        {
          name: "gfm",
          type: "boolean",
          default: "true",
          description:
            "GitHub Flavored Markdown: tables, task lists, strikethrough and bare URLs as links.",
        },
        {
          name: "breaks",
          type: "boolean",
          default: "false",
          description:
            "Turns single line breaks into `<br>` in what's rendered, like a table or a plugin's node.",
        },
        {
          name: "placeholder",
          type: "string",
          description: "Shown while the editor is empty.",
        },
        {
          name: "readonly",
          type: "boolean",
          default: "false",
          description: "Text can be selected but not changed.",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "Text can't be focused or changed.",
        },
        {
          name: "variant",
          type: `"outlined" | "filled" | "plain"`,
          default: `"outlined"`,
          description:
            "An outline, a fill with a bottom line, or no container for editors that sit in their own surface.",
        },
        {
          name: "color",
          type: `"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,
          default: `"primary"`,
          description: "The color of the focus outline.",
        },
        {
          name: "shape",
          type: `"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,
          default: `"xs"`,
          description: "Corner rounding.",
        },
        {
          name: "extensions",
          type: "Extension",
          description:
            "CodeMirror extensions to add, like a keymap or live collaboration. Install the CodeMirror packages you import from, at the versions Kosui uses.",
        },
        {
          name: "view",
          type: "EditorView",
          description:
            "Bindable. CodeMirror's view, to run commands from a toolbar or move the cursor.",
        },
        {
          name: "el",
          type: "HTMLElement",
          description: "Bindable. The outer `<div>`.",
        },
        {
          name: "class",
          type: "ClassValue",
          description:
            "Classes for the outer `<div>`. The editor grows with its text unless you give it a height.",
        },
      ],
      note: "Attributes that describe the text box, like `aria-label`, `id` and `spellcheck`, are set on it. Every other attribute, event handler and attachment passes through to the outer `<div>`.",
    },
  ],
};
