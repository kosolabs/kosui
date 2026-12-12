# Pagination

> Move between the pages of a long list.

Pagination splits a long list into pages, with previous and next and a button for each page. With many pages, it shows the first, the last and the current page, and an ellipsis for the rest. On a phone it shows fewer pages near each end, so it fits on one line.

## Examples

### Search results

Pass `href` and each page is a link, so people can share a page, bookmark it and go back with the browser. Read the page from the URL. `data-sveltekit-noscroll` passes through to the `<nav>`, so changing pages doesn't scroll to the top.

```svelte
<script lang="ts">
  import { page } from "$app/state";
  import { Pagination } from "kosui";

  const PER_PAGE = 4;
  const RESULTS = Array.from(
    { length: 30 },
    (_, index) => `Recipe ${index + 1}`,
  );
  const COUNT = Math.ceil(RESULTS.length / PER_PAGE);

  let current = $derived(Number(page.url.searchParams.get("recipes") ?? 1));
  let shown = $derived(
    RESULTS.slice((current - 1) * PER_PAGE, current * PER_PAGE),
  );
</script>

<div class="flex w-full max-w-sm flex-col gap-4">
  <ol class="flex h-32 flex-col gap-2">
    {#each shown as result (result)}
      <li class="text-sm">{result}</li>
    {/each}
  </ol>
  <Pagination
    page={current}
    count={COUNT}
    href={(to) => `?recipes=${to}`}
    aria-label="Recipe pages"
    data-sveltekit-noscroll
  />
</div>
```

## Accessibility

- Pagination is a navigation landmark named "Pagination", so screen reader users can jump to it. Pass `aria-label` to rename it, and give each one on a page its own name.
- Pages are named "Page 1", "Page 2" and so on, and the current page is marked `aria-current="page"`.
- On the first and last page, previous or next stays in place but is disabled. As a link, it loses its `href` and is marked `aria-disabled`.
- Every page is a native link or button, so Tab moves between them and Enter opens one.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `count` | `number` |  | How many pages there are. |
| `page` | `number` | `1` | Bindable. The current page, counting from 1. Without `href`, choosing a page sets it. |
| `href` | `(page: number) => string` |  | The URL of a page. With it, pages are links and `page` changes only when you pass a new one, usually read from the URL. Without it, pages are buttons. |
| `color` | `"primary" \| "secondary" \| "tertiary" \| "error" \| "plain" \| "inherit"` | `"primary"` | The current page's theme color. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"sm"` | The height of each page, which is also its width until its number gets too long. |
| `shape` | `"none" \| "xs" \| "sm" \| "md" \| "lg" \| "xl" \| "full"` | `"full"` | Each page's corner radius. |
| `el` | `HTMLElement` |  | Bindable. The pagination's `<nav>`. |
| `class` | `ClassValue` |  | Classes for the `<nav>`. |

Every other attribute, event handler and attachment passes through to the `<nav>`.
