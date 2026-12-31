# Markdown Editor

> Markdown that renders as you write it.

MarkdownEditor edits Markdown as text and renders it in place. Marks like `**` show only around the cursor, and tables, code blocks, images and diagrams turn back into their source when you click them. Links open when you click them, and turn back into their source when you put the cursor beside them. What you write is never reformatted.

It's built on [CodeMirror](https://codemirror.net), which only adds to your app's bundle if you use the editor.

## Examples

### Adding syntax

MarkdownEditor takes the same `plugins` as [Markdown](https://kosui.kosolabs.com/markdown.md). This one adds chords in brackets, as in ChordPro: `grammar` finds them and a snippet in `nodes` draws them. `lineClasses` gives a line with chords the same height whether or not they're being edited, so nothing moves.

```svelte
<script lang="ts">
  import {
    MarkdownEditor,
    Markdown,
    type MarkdownPlugin,
    type MarkdownSnippetProps,
    type MarkdownTokens,
  } from "kosui";

  const CHORD =
    /^\[([A-G][#b]?(?:maj|min|m|sus|add|dim|aug|\d)*(?:\/[A-G][#b]?)?)\](?![[(:])/;

  const chords: MarkdownPlugin = {
    grammar: {
      defineNodes: ["Chord"],
      parseInline: [
        {
          name: "Chord",
          before: "Link",
          parse(context, next, position) {
            if (next !== "[".charCodeAt(0)) return -1;
            const match = CHORD.exec(context.slice(position, context.end));
            if (!match) return -1;
            const end = position + match[0].length;
            return context.addElement(context.elt("Chord", position, end));
          },
        },
      ],
    },
    nodes: { Chord: chord },
    editor: {
      classes: { Chord: "text-m3-primary" },
      lineClasses: { Chord: "leading-[3]" },
    },
  };

  let value = $state(`## Verse 1

A[G]mazing [G7]grace, how [C]sweet the [G]sound
That [G]saved a [Em]wretch like [D]me

See [the full song](https://example.com).`);
</script>

{#snippet chord({ token }: MarkdownSnippetProps<MarkdownTokens["node"]>)}
  <span class="relative leading-[3]">
    <span
      class="absolute bottom-[1.1em] left-0 text-sm font-bold text-m3-primary"
    >
      {token.text.slice(1, -1)}
    </span>&NoBreak;
  </span>
{/snippet}

<div class="grid w-full gap-4 md:grid-cols-2">
  <MarkdownEditor bind:value breaks plugins={[chords]} aria-label="Song" />
  <Markdown {value} breaks plugins={[chords]} class="p-3" />
</div>
```

### Syntax highlighting

Snippets in `fences` draw code blocks, by language. This one names the language and colors the code with [highlight.js](https://highlightjs.org), loading only the languages it needs. Import one of its themes for the colors. The same plugin works in [Markdown](https://kosui.kosolabs.com/markdown.md). While a block is being edited, its source isn't colored.

```svelte
<script lang="ts">
  import {
    MarkdownEditor,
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

  let value = $state(`Greet people by **name**:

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
\`\`\``);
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

<MarkdownEditor
  bind:value
  plugins={[highlighting]}
  aria-label="Code notes"
  class="w-full max-w-lg"
/>
```

### Diagrams

A snippet in `fences` draws code blocks in one language. Mermaid is large, so load it the first time there's a diagram to draw.

```svelte
<script lang="ts">
  import {
    MarkdownEditor,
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

  let value = $state(`The build has **three** steps:

\`\`\`mermaid
flowchart LR
  Write --> Test --> Ship
\`\`\`

Click the diagram to change it.`);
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

<MarkdownEditor
  bind:value
  plugins={[diagrams]}
  aria-label="Build notes"
  class="w-full max-w-lg"
/>
```

### In a dialog

A minimum height leaves room to write, and a maximum height makes long text scroll instead of growing the dialog.

```svelte
<script lang="ts">
  import { Button, Dialog, MarkdownEditor } from "kosui";

  let open = $state(false);
  let note = $state("");
  let saved = $state("");
</script>

<div class="flex flex-col items-center gap-4">
  <Button onclick={() => (open = true)}>Write a note</Button>
  <p class="text-sm" aria-live="polite">
    {saved ? `Saved ${saved.length} characters` : "Not saved yet"}
  </p>
</div>

<Dialog
  bind:open
  title="Note"
  onSelect={(value: string | undefined) => (saved = value ?? saved)}
>
  <MarkdownEditor
    bind:value={note}
    aria-label="Note"
    class="max-h-[50dvh] min-h-52"
  />
  {#snippet actions(select)}
    <Button variant="plain" onclick={() => select(undefined)}>Cancel</Button>
    <Button variant="plain" onclick={() => select(note)}>Save</Button>
  {/snippet}
</Dialog>
```

## Accessibility

- The editor is a multiline text box. Name it with `aria-label` or `aria-labelledby`: a `<label>` can't name it, and a placeholder isn't a name.
- Tab doesn't indent: it moves focus on, as in any text box. Ctrl+] and Ctrl+[ indent lines, or ⌘] and ⌘[ on a Mac.
- Tab also stops at each rendered link, and Enter opens it. Safari needs Option+Tab, as for any link, and Firefox skips links in editable text.
- Ctrl+Enter, or ⌘Enter on a Mac, opens the link at the cursor in a new tab.
- Arrow keys step into rendered links, tables, code blocks, images and diagrams, so all of the source can be reached without a mouse.
- Ctrl+B and Ctrl+I, or ⌘B and ⌘I, make text bold and italic. Enter continues a list, and ends it on an empty item.
- Task list checkboxes can be ticked, and are named after their task.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `""` | Bindable. The Markdown. |
| `preview` | `boolean` | `true` | Renders everything except what's being edited. Without it, Markdown is styled but all of it shows. |
| `plugins` | `MarkdownPlugin[]` | `[]` | Adds syntax and changes how it renders. See [Markdown](https://kosui.kosolabs.com/markdown.md) for what a plugin has. |
| `gfm` | `boolean` | `true` | GitHub Flavored Markdown: tables, task lists, strikethrough and bare URLs as links. |
| `breaks` | `boolean` | `false` | Turns single line breaks into `<br>` in what's rendered, like a table or a plugin's node. |
| `placeholder` | `string` |  | Shown while the editor is empty. |
| `readonly` | `boolean` | `false` | Text can be selected but not changed. |
| `disabled` | `boolean` | `false` | Text can't be focused or changed. |
| `variant` | `"outlined" \| "filled" \| "plain"` | `"outlined"` | An outline, a fill with a bottom line, or no container for editors that sit in their own surface. |
| `color` | `"primary" \| "secondary" \| "tertiary" \| "error" \| "plain" \| "inherit"` | `"primary"` | The color of the focus outline. |
| `shape` | `"none" \| "xs" \| "sm" \| "md" \| "lg" \| "xl" \| "full"` | `"xs"` | Corner rounding. |
| `extensions` | `Extension` |  | CodeMirror extensions to add, like a keymap or live collaboration. Install the CodeMirror packages you import from, at the versions Kosui uses. |
| `view` | `EditorView` |  | Bindable. CodeMirror's view, to run commands from a toolbar or move the cursor. |
| `el` | `HTMLElement` |  | Bindable. The outer `<div>`. |
| `class` | `ClassValue` |  | Classes for the outer `<div>`. The editor grows with its text unless you give it a height. |

Attributes that describe the text box, like `aria-label`, `id` and `spellcheck`, are set on it. Every other attribute, event handler and attachment passes through to the outer `<div>`.
