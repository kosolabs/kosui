# Link

> Go to another page or place on the page.

Links take people to another page, or to another place on the same page. To take an action, like saving or deleting, use a [Button](https://kosui.kosolabs.com/button.md) instead.

## Choosing an underline

People recognize links by their underline. Keep it wherever links sit in text, and drop it only where something else makes a link obvious.

| Underline | Use it for |
| --- | --- |
| `always` | Links in running text, where the underline is what marks them. The default for text links. |
| `hover` | Navigation, menus and breadcrumbs, where a link's position already marks it. |
| `none` | Links marked by another cue, like an icon or a card around them. |

## Links that look like buttons

For navigation that should look like a button, like a call to action, give a [Button](https://kosui.kosolabs.com/button.md) an `href`. It renders a link with all of Button's variants.

## Examples

### Links in text

The default underline marks links without relying on color alone.

```svelte
<script lang="ts">
  import { Link } from "kosui";
</script>

<p class="max-w-prose">
  Kosui components are written in
  <Link href="https://svelte.dev">Svelte</Link>. Read the
  <Link href="https://svelte.dev/docs/svelte">Svelte docs</Link> to learn more.
</p>
```

### Navigation

In navigation, position marks the links, so underline on hover. Mark the current page with `aria-current="page"`, and pass SvelteKit paths through `resolve()`.

```svelte
<script lang="ts">
  import { resolve } from "$app/paths";
  import { page } from "$app/state";
  import { Link } from "kosui";

  const pages = [
    { title: "Button", href: resolve("button") },
    { title: "Links", href: resolve("links") },
    { title: "Tooltips", href: resolve("tooltips") },
  ];

  function isCurrent(href: string) {
    return page.url.pathname === href;
  }
</script>

<nav aria-label="Components">
  <ul class="flex gap-4">
    {#each pages as { title, href } (href)}
      <li>
        <Link
          {href}
          underline="hover"
          aria-current={isCurrent(href) ? "page" : undefined}
          class={{ "font-semibold": isCurrent(href) }}
        >
          {title}
        </Link>
      </li>
    {/each}
  </ul>
</nav>
```

### Opening a new tab

Say when a link opens a new tab, with an icon for sighted people and hidden text for screen readers.

```svelte
<script lang="ts">
  import { Link } from "kosui";
  import { ExternalLink } from "@lucide/svelte";
</script>

<Link
  href="https://svelte.dev"
  target="_blank"
  rel="noreferrer"
  class="inline-flex items-center gap-1"
>
  Svelte
  <ExternalLink size={14} />
  <span class="sr-only">(opens in a new tab)</span>
</Link>
```

## Accessibility

- Link renders a native `<a>`, so Enter follows it and it appears in a screen reader's list of links.
- Text links are underlined by default, so they don't depend on color alone to stand out from the text around them.
- A focus ring appears for keyboard focus only, not after a mouse click.
- Write link text that names the destination, like "Svelte docs", rather than "click here".
- Say when a link opens a new tab, and mark the current page in navigation with `aria-current="page"`.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `href` | `string` |  | Required. Where the link goes. |
| `children` | `Snippet` |  | The link text. |
| `underline` | `"always" \| "hover" \| "none"` | `"always"` | When the link is underlined. Keep `always` for links in text. |
| `color` | `"primary" \| "secondary" \| "tertiary" \| "error" \| "plain" \| "inherit"` | `"primary"` | The theme color the link uses. |
| `el` | `HTMLElement` |  | Bindable. The rendered `<a>` element. |
| `class` | `ClassValue` |  | Strings, arrays or objects, like Svelte's `class` attribute. Your classes override the link's. |

Every other `<a>` attribute, like `target`, `rel` or `download`, and every event handler and attachment passes through to the element.
