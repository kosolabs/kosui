# Top App Bar

> A screen's title, navigation and actions, at the top.

A top app bar heads a screen with its title, a navigation button before it, like back or a menu, and actions after it. It's Material 3's small top app bar: it sits on the page's surface and rises to a container color as content scrolls under it, so people can tell where the page starts. It sticks to the top of the element that scrolls, and needs no JavaScript to notice the scroll. When a page sets `viewport-fit=cover`, the bar reaches under the status bar and keeps its content below it.

## Examples

### Actions in a menu

Keep two or three actions in the bar and put the rest in a [Menu](https://kosui.kosolabs.com/menus.md). A long title truncates with `truncate` on the heading, so the actions stay put.

```svelte
<script lang="ts">
  import { Button, Menu, MenuItem, TopAppBar } from "kosui";
  import { ArrowLeft, EllipsisVertical, SquarePen } from "@lucide/svelte";

  let last = $state("No action yet");
</script>

<div class="flex w-full max-w-sm flex-col items-center gap-3">
  <div class="w-full rounded-md border">
    <TopAppBar>
      {#snippet leading()}
        <Button
          href="#top-app-bar"
          variant="plain"
          icon={ArrowLeft}
          aria-label="All pieces"
        />
      {/snippet}
      <h1 class="truncate">Variations on a Theme by Paganini</h1>
      {#snippet trailing()}
        <Button
          variant="plain"
          icon={SquarePen}
          aria-label="Edit"
          onclick={() => (last = "Editing")}
        />
        <Menu placement="bottom-end">
          {#snippet trigger(props)}
            <Button
              {...props}
              variant="plain"
              icon={EllipsisVertical}
              aria-label="More actions"
            />
          {/snippet}
          <MenuItem onSelect={() => (last = "Shared")}>Share</MenuItem>
          <MenuItem onSelect={() => (last = "Printed")}>Print</MenuItem>
        </Menu>
      {/snippet}
    </TopAppBar>
    <p class="p-4 text-sm">
      Sergei Rachmaninoff wrote 24 variations on the last of Niccolò Paganini's
      24 Caprices for solo violin. The eighteenth turns the theme upside down
      and slows it into a melody that has outlived the rest of the piece.
    </p>
  </div>
  <p class="text-sm" aria-live="polite">{last}</p>
</div>
```

### Beside the scroller

The bar watches the nearest element that scrolls around it. When the bar sits beside the scroller instead, like above an app's scrolling `<main>`, name the scroller's timeline with `scroll-timeline`, share the name from a common ancestor with `timeline-scope`, and point the bar at it with `animation-timeline`.

```svelte
<script lang="ts">
  import { Button, TopAppBar } from "kosui";
  import { Menu } from "@lucide/svelte";
</script>

<div
  class="flex h-64 w-full max-w-sm flex-col overflow-hidden rounded-md border [timeline-scope:--content]"
>
  <TopAppBar class="[animation-timeline:--content]">
    {#snippet leading()}
      <Button variant="plain" icon={Menu} aria-label="Navigation" />
    {/snippet}
    Projects
  </TopAppBar>
  <div class="overflow-y-auto [scroll-timeline:--content]">
    <ul class="flex flex-col gap-3 p-4 text-sm">
      {#each { length: 10 }, index (index)}
        <li class="rounded-md bg-m3-surface-container-high p-3">
          Project {index + 1}
        </li>
      {/each}
    </ul>
  </div>
</div>
```

## Accessibility

- TopAppBar renders a `<header>`. Directly in `<body>`, it's the page's `banner` landmark.
- Put the title in a heading, usually the page's `<h1>`, so screen readers can find it.
- Icon buttons in the bar need names, with `aria-label` or `tooltip`.
- The color change follows the scroll position, not time, so it doesn't animate on its own.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `Snippet` |  | The title, usually a heading. |
| `leading` | `Snippet` |  | Content before the title, usually a back or navigation button. |
| `trailing` | `Snippet` |  | Content after the title, like action buttons. |
| `el` | `HTMLElement` |  | Bindable. The `<header>`. |
| `class` | `ClassValue` |  | Classes for the `<header>`. Your classes override the bar's, like `[animation-timeline:--content]` to follow a named scroller. |

Every other attribute, event handler and attachment passes through to the `<header>`.
