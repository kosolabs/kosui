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

Each element has a snippet that receives its marked `token` and its rendered `children`. Here, headings move down two levels so they fit under the section's heading, and links open in a new tab. Use `class` to set the text size.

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
| `el` | `HTMLElement` |  | Bindable. The outer `<div>`. |

Other attributes, like `class`, are passed to the outer `<div>`, which stacks blocks with a gap and inherits its text size and color.

### Snippets

Each snippet replaces how one kind of element renders. It receives `{ token, children }`: the marked token, whose type is listed below, and a snippet that renders the element's content. Link and image URLs in tokens are already cleaned.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `blockquote` | `Tokens.Blockquote` |  | > quotes |
| `br` | `Tokens.Br` |  | Line breaks |
| `code` | `Tokens.Code` |  | Fenced and indented code blocks |
| `codespan` | `Tokens.Codespan` |  | `inline code` |
| `del` | `Tokens.Del` |  | ~~strikethrough~~ |
| `em` | `Tokens.Em` |  | *emphasis* |
| `heading` | `Tokens.Heading` |  | # headings, with depth 1 to 6 |
| `hr` | `Tokens.Hr` |  | --- rules |
| `html` | `Tokens.HTML \| Tokens.Tag` |  | Raw HTML, shown as text by default |
| `image` | `Tokens.Image` |  | ![alt](url) images |
| `link` | `Tokens.Link` |  | [text](url) links and bare URLs |
| `list` | `Tokens.List` |  | Ordered and unordered lists |
| `listItem` | `Tokens.ListItem` |  | List items, including tasks |
| `paragraph` | `Tokens.Paragraph` |  | Paragraphs |
| `strong` | `Tokens.Strong` |  | **strong** text |
| `table` | `Tokens.Table` |  | Tables; children renders the head and body |
| `tableCell` | `Tokens.TableCell` |  | Header and body cells, with align |
| `text` | `Tokens.Text` |  | Plain text |
