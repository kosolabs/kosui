import type { ComponentDocs } from "#ui";
import EmbeddedExample from "./examples/embedded.svelte";
import DiagramsExample from "./examples/diagrams.svelte";
import HighlightingExample from "./examples/highlighting.svelte";
import UserContentExample from "./examples/user-content.svelte";
import embeddedSource from "./examples/embedded.svelte?raw";
import diagramsSource from "./examples/diagrams.svelte?raw";
import highlightingSource from "./examples/highlighting.svelte?raw";
import userContentSource from "./examples/user-content.svelte?raw";

const SNIPPETS = [
  ["blockquote", "> quotes"],
  ["br", "Line breaks"],
  ["code", "Fenced and indented code blocks, with `lang`"],
  ["codespan", "`inline code`"],
  ["del", "~~strikethrough~~"],
  ["em", "*emphasis*"],
  ["heading", "# headings, with `depth` 1 to 6"],
  ["hr", "--- rules"],
  ["html", "Raw HTML, shown as text by default"],
  ["image", "![alt](url) images, with `href` and `title`; `text` is the alt"],
  ["link", "[text](url) links and bare URLs, with `href` and `title`"],
  ["list", "Lists, with `ordered` and `start`"],
  ["listItem", "List items, with `task` and `checked`"],
  ["paragraph", "Paragraphs"],
  ["strong", "**strong** text"],
  ["table", "Tables; children renders the head and body"],
  ["tableCell", "Header and body cells, with `header` and `align`"],
  ["text", "Plain text"],
];

export const docs: ComponentDocs = {
  intro:
    "Markdown renders Markdown text, like a comment or a description, as styled HTML. It supports GitHub Flavored Markdown and is safe for content people write: HTML shows as text and only web, email and phone links work.",
  examples: [
    {
      title: "Content people write",
      description:
        "Raw HTML is shown as text, and links and images with schemes other than http, https, mailto and tel are dropped, so a comment can't run scripts. To allow some HTML, render it in an `html` snippet through a sanitizer like DOMPurify.",
      source: userContentSource,
      component: UserContentExample,
    },
    {
      title: "Changing how elements render",
      description:
        "Each element has a snippet that receives its `token` and its rendered `children`. Here, headings move down two levels so they fit under the section's heading, and links open in a new tab. Use `class` to set the text size.",
      source: embeddedSource,
      component: EmbeddedExample,
    },
    {
      title: "Syntax highlighting",
      description:
        "A plugin changes how Markdown is read and rendered. Snippets in its `fences` draw code blocks, by language. This one names the language and colors the code with [highlight.js](https://highlightjs.org), loading only the languages it needs. Import one of its themes for the colors. Other languages show as plain code.",
      source: highlightingSource,
      component: HighlightingExample,
    },
    {
      title: "Diagrams",
      description:
        "This plugin draws `mermaid` code blocks as diagrams, and loads Mermaid only when there's one to draw. A plugin can also add its own syntax, as in [Markdown Editor](/markdown-editor), which takes the same plugins.",
      source: diagramsSource,
      component: DiagramsExample,
    },
  ],
  accessibility: [
    "Markdown renders semantic HTML: headings, lists, tables with header cells, quotes and emphasis keep their meaning for assistive technology.",
    "A `#` heading is an `h1`. When Markdown sits inside a page that has its own headings, override `heading` to shift the levels so the outline stays in order.",
    "Images use the text in `![alt text](url)` as their `alt`, so ask writers to describe them.",
    "Task list checkboxes are disabled: they show whether a task is done but can't be changed.",
  ],
  api: [
    {
      rows: [
        {
          name: "value",
          type: "string",
          description: "The Markdown to render.",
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
          description: "Turns single line breaks into `<br>`, as in chat apps.",
        },
        {
          name: "plugins",
          type: "MarkdownPlugin[]",
          default: "[]",
          description:
            "Adds syntax and changes how it renders. Later plugins win.",
        },
        {
          name: "el",
          type: "HTMLElement",
          description: "Bindable. The outer `<div>`.",
        },
      ],
      note: "Other attributes, like `class`, are passed to the outer `<div>`, which stacks blocks with a gap and inherits its text size and color.",
    },
    {
      name: "Snippets",
      description:
        "Each snippet replaces how one kind of element renders. It receives `{ token, children }`: the token, with its `type`, `text` and nested `tokens`, and a snippet that renders the element's content. Link and image URLs in tokens are already cleaned.",
      rows: SNIPPETS.map(([name, description]) => ({
        name,
        type: `MarkdownTokens["${name}"]`,
        description,
      })),
    },
    {
      name: "MarkdownPlugin",
      description:
        "Keep a plugin outside the component that uses it, or in a `const`, so it isn't made again on every change.",
      rows: [
        {
          name: "grammar",
          type: "MarkdownExtension",
          description:
            "New syntax, as an extension of [Lezer's Markdown parser](https://github.com/lezer-parser/markdown).",
        },
        {
          name: "nodes",
          type: "Record<string, Snippet>",
          description:
            "Renders the grammar's nodes, by name. A node without a snippet renders what's inside it.",
        },
        {
          name: "fences",
          type: "Record<string, Snippet>",
          description: "Renders fenced code blocks, by language.",
        },
        {
          name: "editor.classes",
          type: "Record<string, string>",
          description: "In MarkdownEditor, classes for a node's text, by name.",
        },
        {
          name: "editor.lineClasses",
          type: "Record<string, string>",
          description:
            "In MarkdownEditor, classes for every line a node is on, by name.",
        },
      ],
      note: "`parseMarkdown(value, { plugins })` returns the tokens without rendering them, to look something up in the text.",
    },
  ],
};
