# Navigation Bar

> An app's top destinations, along the bottom or down the side.

A navigation bar switches between an app's top destinations, three to five of them, each with an icon and a short label. It's Material 3's navigation bar along the bottom of small screens, and its navigation rail down the side of larger ones: set `orientation` to `"vertical"` for a rail. The current destination's icon sits in a filled indicator. For more destinations, or ones in groups, use a [Drawer](https://kosui.kosolabs.com/drawer.md) with [Nav Items](https://kosui.kosolabs.com/nav-item.md).

## Examples

### Responsive

Switch between a bar and a rail with the screen's width, here with Svelte's `MediaQuery`. The bar goes below the content and the rail beside it. A rail can hold an action above its destinations, like a compose button. Make this window narrower to see the bar.

```svelte
<script lang="ts">
  import { Button, NavBar, NavBarItem } from "kosui";
  import { Calendar, House, Inbox, Pencil, Settings } from "@lucide/svelte";
  import { MediaQuery } from "svelte/reactivity";

  const DESTINATIONS = [
    { name: "Home", icon: House },
    { name: "Inbox", icon: Inbox },
    { name: "Calendar", icon: Calendar },
    { name: "Settings", icon: Settings },
  ];

  const wide = new MediaQuery("(min-width: 48rem)");
  let current = $state("Inbox");
</script>

<div
  class={[
    "flex h-104 w-full max-w-xl overflow-hidden rounded-md border",
    wide.current ? "flex-row" : "flex-col-reverse",
  ]}
>
  <NavBar
    orientation={wide.current ? "vertical" : "horizontal"}
    aria-label="Mail"
  >
    {#if wide.current}
      <Button
        variant="tonal"
        size="lg"
        shape="lg"
        icon={Pencil}
        aria-label="Compose"
        class="mb-4"
      />
    {/if}
    {#each DESTINATIONS as destination (destination.name)}
      <NavBarItem
        href="#{destination.name.toLowerCase()}"
        icon={destination.icon}
        current={current === destination.name}
        onclick={(event) => {
          event.preventDefault();
          current = destination.name;
        }}
      >
        {destination.name}
      </NavBarItem>
    {/each}
  </NavBar>
  <p
    class="flex grow items-center justify-center p-4 text-sm"
    aria-live="polite"
  >
    {current}
  </p>
</div>
```

## Accessibility

- NavBar renders a `<nav>`, a navigation landmark. Name it with `aria-label`, like "Main".
- Each `NavBarItem` is a link. The current one gets `aria-current="page"`, which screen readers announce, as well as the filled indicator.
- The label names the link and the icon is decorative, so keep labels short rather than hiding them.
- A badge's text is part of the link's name, read before the label. For a count, add visually hidden words with a snippet, like `3<span class="sr-only"> unread</span>`.
- The bar along the bottom pads itself above the home indicator on phones that have one.

## API

### NavBar

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `Snippet` |  | The bar's `NavBarItem`s. A rail can hold other content above them, like a button. |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | A bar whose destinations share its width, or a rail that stacks them. |
| `el` | `HTMLElement` |  | Bindable. The `<nav>`. |
| `class` | `ClassValue` |  | Classes for the `<nav>`. Your classes override the bar's. |

Every other attribute, event handler and attachment passes through to the `<nav>`.

### NavBarItem

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `href` | `string` |  | Where the item links. |
| `icon` | `LucideIcon` |  | The destination's icon, above its label. |
| `children` | `Snippet` |  | The label, a word or two. |
| `current` | `boolean` | `false` | Whether the item is the current page. In SvelteKit, compare href with page.url.pathname. |
| `badge` | `string \| Snippet` |  | A [Badge](https://kosui.kosolabs.com/badge.md) on the icon, like a count. |
| `el` | `HTMLElement` |  | Bindable. The `<a>`. |
| `class` | `ClassValue` |  | Classes for the `<a>`. Your classes override the item's. |

Every other attribute, event handler and attachment passes through to the `<a>`.
