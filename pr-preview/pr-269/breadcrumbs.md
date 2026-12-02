# Breadcrumbs

> Where a page sits in a hierarchy.

Breadcrumbs show where a page sits in a hierarchy, with a link to each level above it.

## Examples

### Folders

A `separator` snippet can hold an icon. Long trails wrap between levels, and levels can share a name.

```svelte
<script lang="ts">
  import { Breadcrumbs } from "kosui";
  import { ChevronRight } from "@lucide/svelte";
</script>

<div class="w-64 rounded-md border p-3">
  <Breadcrumbs
    path={[
      { title: "My Drive", href: "#drive" },
      { title: "Archive", href: "#archive" },
      { title: "2025", href: "#archive-2025" },
      { title: "Archive", href: "#archive-2025-archive" },
    ]}
  >
    {#snippet separator()}
      <ChevronRight size={14} />
    {/snippet}
  </Breadcrumbs>
</div>
```

## Accessibility

- Breadcrumbs are a navigation landmark named "Breadcrumb", so screen reader users can jump to them. Pass `aria-label` to rename it.
- Levels are an ordered list, so screen readers announce how many there are. Separators are hidden from them.
- The last crumb is the current page: it's marked `aria-current="page"` and shown in the surrounding text color.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `path` | `{ title: string; href: string }[]` |  | The levels, from the top of the hierarchy to the current page. |
| `separator` | `string \| Snippet` | `"›"` | Shown between levels, and hidden from screen readers. |
| `color` | `"primary" \| "secondary" \| "tertiary" \| "error" \| "plain" \| "inherit"` | `"primary"` | The links' theme color. The current page uses the surrounding text color. |
| `el` | `HTMLElement` |  | Bindable. The breadcrumbs' `<nav>`. |
| `class` | `ClassValue` |  | Classes for the `<nav>`. |

Every other attribute, event handler and attachment passes through to the `<nav>`.
