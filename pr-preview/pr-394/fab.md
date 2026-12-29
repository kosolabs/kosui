# Fab

> The main action on a screen, floating above it.

A floating action button (Fab) holds the main action on a screen, like creating a task. It's a [Button](https://kosui.kosolabs.com/button.md) with more presence: tonal in the primary color with a shadow by default, two sizes larger, and it floats in the bottom corner of its container. Give it a label to make an extended Fab.

## Examples

### Placing a Fab

Make Fab the last child of a scrolling container. It floats in the bottom corner while the content scrolls. Set `clear` so that at the end it sits below the last item instead of covering it, as in this list. To pin it to the window, pass `class="fixed inset-auto right-4 bottom-4"`.

```svelte
<script lang="ts">
  import { Fab } from "kosui";
  import { Plus } from "@lucide/svelte";
</script>

<div
  class="flex h-64 w-full max-w-md flex-col overflow-auto rounded-lg bg-m3-surface-container-highest p-4"
>
  <ul aria-label="Tasks">
    {#each Array.from({ length: 30 }, (_, i) => i + 1) as n (n)}
      <li class="py-1">Task {n}</li>
    {/each}
  </ul>
  <Fab icon={Plus} tooltip="New task" clear />
</div>
```

## Accessibility

- Fab renders a native `<button>`, so Enter and Space activate it. With an `href`, it renders a native `<a>` instead.
- Give an icon-only Fab a name, with a string `tooltip` or an `aria-label`.
- Fab comes after the content it follows, so it's also last in the tab order and reading order of its container.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"elevated" \| "filled" \| "tonal" \| "outlined" \| "plain" \| "text"` | `"tonal"` | How much attention the Fab draws. |
| `clear` | `boolean` | `false` | Make room below the content, so at the end of a scroll the Fab sits below the last item instead of covering it. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"lg"` | The row height, on Button's scale: 32, 40, 48, 56 or 64 pixels. The default, 52, is two sizes above Button's. |
| `shape` | `"none" \| "xs" \| "sm" \| "md" \| "lg" \| "xl" \| "full"` | `"lg"` | Corner rounding. The default, 16 pixels, is Material 3's FAB shape. |

Fab takes every other Button prop, like `href`, `icon` and `tooltip`, with the same defaults, except that `color` defaults to `"primary"`. Every attribute, event handler and attachment passes through to the rendered element.
