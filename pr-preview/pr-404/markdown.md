# Markdown

> Markdown that people write, rendered safely.

Markdown renders Markdown text, like a comment or a description, as styled HTML. It supports GitHub Flavored Markdown and is safe for content people write: HTML shows as text and only web, email and phone links work.

## Examples

### Content people write

Raw HTML is shown as text, and links and images with schemes other than http, https, mailto and tel are dropped, so a comment can't run scripts. To allow some HTML, render it in an `html` snippet through a sanitizer like DOMPurify.

```svelte
<script lang="ts">
  import { Markdown } from "kosui";

  const comment = `Thanks! I tried <img src=x onerror="alert('hi')"> and [this link](javascript:alert('hi')).

Here's **bold** text and a [safe link](https://svelte.dev).`;
</script>

<Markdown value={comment} class="max-w-prose" />
```

### Changing how elements render

Each element has a snippet that receives its `token` and its rendered `children`. Here, headings move down two levels so they fit under the section's heading, and links open in a new tab. Use `class` to set the text size.

```svelte
<script lang="ts">
  import { Link, Markdown } from "kosui";

  const description = `# Release notes

This release adds **dark mode**. Read the [announcement](https://svelte.dev/blog).

## Fixes

- Menus close on Tab`;
</script>

<section class="flex max-w-prose flex-col gap-3">
  <h2 class="text-xl">Project description</h2>
  <Markdown value={description} class="text-sm">
    {#snippet heading({ token, children })}
      <svelte:element
        this={`h${Math.min(token.depth + 2, 6)}`}
        class="font-medium"
      >
        {@render children()}
      </svelte:element>
    {/snippet}
    {#snippet link({ token, children })}
      <Link href={token.href} target="_blank" rel="noopener noreferrer">
        {@render children()}
      </Link>
    {/snippet}
  </Markdown>
</section>
```

### Syntax highlighting

A plugin changes how Markdown is read and rendered. Snippets in its `fences` draw code blocks, by language. This one names the language and colors the code with [highlight.js](https://highlightjs.org), loading only the languages it needs. Import one of its themes for the colors. Other languages show as plain code.

```svelte
<script lang="ts">
  import {
    Markdown,
    type MarkdownPlugin,
    type MarkdownSnippetProps,
    type MarkdownTokens,
  } from "kosui";
  import hljs from "highlight.js/lib/core";
  import css from "highlight.js/lib/languages/css";
  import typescript from "highlight.js/lib/languages/typescript";

  hljs.registerLanguage("css", css);
  hljs.registerLanguage("ts", typescript);

  const highlighting: MarkdownPlugin = {
    fences: { css: highlighted, ts: highlighted },
  };

  const value = `Greet people by **name**:

\`\`\`ts
// Falls back when there's no name
function greet(name?: string) {
  return "Hello, " + (name ?? "you");
}
\`\`\`

\`\`\`css
.greeting {
  color: rebeccapurple;
}
\`\`\``;
</script>

{#snippet highlighted({ token }: MarkdownSnippetProps<MarkdownTokens["code"]>)}
  {const { value: html } = $derived(
    hljs.highlight(token.text, { language: token.lang }),
  )}
  <div class="flex gap-3 rounded-md bg-m3-surface-container p-3 text-sm">
    <!-- eslint-disable-next-line svelte/no-at-html-tags -- highlight.js escapes the code -->
    <pre class="min-w-0 flex-1 overflow-x-auto"><code>{@html html}</code></pre>
    <span class="text-xs text-m3-on-surface-variant">
      {hljs.getLanguage(token.lang)?.name}
    </span>
  </div>
{/snippet}

<Markdown {value} plugins={[highlighting]} class="w-full max-w-md" />
```

### Diagrams

This plugin draws `mermaid` code blocks as diagrams, and loads Mermaid only when there's one to draw. A plugin can also add its own syntax, as in [Markdown Editor](https://kosui.kosolabs.com/markdown-editor.md), which takes the same plugins.

```svelte
<script lang="ts">
  import {
    Markdown,
    type MarkdownPlugin,
    type MarkdownSnippetProps,
    type MarkdownTokens,
  } from "kosui";

  const diagrams: MarkdownPlugin = { fences: { mermaid: diagram } };

  async function draw(source: string) {
    const { default: mermaid } = await import("mermaid");
    mermaid.initialize({ startOnLoad: false, theme: "neutral" });
    return mermaid.render(`diagram-${crypto.randomUUID()}`, source);
  }

  const value = `The build has **three** steps:

\`\`\`mermaid
flowchart LR
  Write --> Test --> Ship
\`\`\``;
</script>

{#snippet diagram({ token }: MarkdownSnippetProps<MarkdownTokens["code"]>)}
  {#await draw(token.text)}
    <p>Drawing the diagram…</p>
  {:then { svg }}
    <!-- eslint-disable-next-line svelte/no-at-html-tags -- Mermaid sanitizes it -->
    <div class="rounded-md bg-white p-3">{@html svg}</div>
  {:catch error}
    <p class="text-m3-error">This diagram has a mistake: {error.message}</p>
  {/await}
{/snippet}

<Markdown {value} plugins={[diagrams]} class="w-full max-w-md" />
```

## Accessibility

- Markdown renders semantic HTML: headings, lists, tables with header cells, quotes and emphasis keep their meaning for assistive technology.
- A `#` heading is an `h1`. When Markdown sits inside a page that has its own headings, override `heading` to shift the levels so the outline stays in order.
- Images use the text in `![alt text](url)` as their `alt`, so ask writers to describe them.
- Task list checkboxes are disabled: they show whether a task is done but can't be changed.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` |  | The Markdown to render. |
| `gfm` | `boolean` | `true` | GitHub Flavored Markdown: tables, task lists, strikethrough and bare URLs as links. |
| `breaks` | `boolean` | `false` | Turns single line breaks into `<br>`, as in chat apps. |
| `plugins` | `MarkdownPlugin[]` | `[]` | Adds syntax and changes how it renders. Later plugins win. |
| `el` | `HTMLElement` |  | Bindable. The outer `<div>`. |

Other attributes, like `class`, are passed to the outer `<div>`, which stacks blocks with a gap and inherits its text size and color.

### Snippets

Each snippet replaces how one kind of element renders. It receives `{ token, children }`: the token, with its `type`, `text` and nested `tokens`, and a snippet that renders the element's content. Link and image URLs in tokens are already cleaned.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `blockquote` | `MarkdownTokens["blockquote"]` |  | > quotes |
| `br` | `MarkdownTokens["br"]` |  | Line breaks |
| `code` | `MarkdownTokens["code"]` |  | Fenced and indented code blocks, with `lang` |
| `codespan` | `MarkdownTokens["codespan"]` |  | `inline code` |
| `del` | `MarkdownTokens["del"]` |  | ~~strikethrough~~ |
| `em` | `MarkdownTokens["em"]` |  | *emphasis* |
| `heading` | `MarkdownTokens["heading"]` |  | # headings, with `depth` 1 to 6 |
| `hr` | `MarkdownTokens["hr"]` |  | --- rules |
| `html` | `MarkdownTokens["html"]` |  | Raw HTML, shown as text by default |
| `image` | `MarkdownTokens["image"]` |  | ![alt](url) images, with `href` and `title`; `text` is the alt |
| `link` | `MarkdownTokens["link"]` |  | [text](url) links and bare URLs, with `href` and `title` |
| `list` | `MarkdownTokens["list"]` |  | Lists, with `ordered` and `start` |
| `listItem` | `MarkdownTokens["listItem"]` |  | List items, with `task` and `checked` |
| `paragraph` | `MarkdownTokens["paragraph"]` |  | Paragraphs |
| `strong` | `MarkdownTokens["strong"]` |  | **strong** text |
| `table` | `MarkdownTokens["table"]` |  | Tables; children renders the head and body |
| `tableCell` | `MarkdownTokens["tableCell"]` |  | Header and body cells, with `header` and `align` |
| `text` | `MarkdownTokens["text"]` |  | Plain text |

### MarkdownPlugin

Keep a plugin outside the component that uses it, or in a `const`, so it isn't made again on every change.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `grammar` | `MarkdownExtension` |  | New syntax, as an extension of [Lezer's Markdown parser](https://github.com/lezer-parser/markdown). |
| `nodes` | `Record<string, Snippet>` |  | Renders the grammar's nodes, by name. A node without a snippet renders what's inside it. |
| `fences` | `Record<string, Snippet>` |  | Renders fenced code blocks, by language. |
| `editor.classes` | `Record<string, string>` |  | In MarkdownEditor, classes for a node's text, by name. |
| `editor.lineClasses` | `Record<string, string>` |  | In MarkdownEditor, classes for every line a node is on, by name. |

`parseMarkdown(value, { plugins })` returns the tokens without rendering them, to look something up in the text.
