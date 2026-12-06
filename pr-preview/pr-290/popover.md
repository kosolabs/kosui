# Popover

> Content floating next to the element that opened it.

Popovers float content next to the element that opened it, above the rest of the page. Tooltip, Menu and Autocomplete are built on Popover; use it directly for anything else, like a small panel of settings.

## Examples

### Settings panel

For interactive content, give the popover `role="dialog"` and a name, and give its trigger `aria-expanded` and `aria-controls`. Escape closes it and returns focus to the trigger, and a click outside closes it.

```svelte
<script lang="ts">
  import { Button, Popover, Switch } from "kosui";
  import { SlidersHorizontal } from "@lucide/svelte";

  const id = $props.id();
  let open = $state(false);
  let anchorEl: HTMLElement | undefined = $state();
  let showDone = $state(true);
  let showArchived = $state(false);
</script>

<div class="flex flex-col items-center gap-3">
  <Button
    bind:el={anchorEl}
    icon={SlidersHorizontal}
    aria-expanded={open}
    aria-controls="{id}-panel"
    onclick={() => (open = !open)}
  >
    View options
  </Button>
  <Popover
    bind:open
    {anchorEl}
    id="{id}-panel"
    placement="bottom-start"
    role="dialog"
    aria-label="View options"
    class="flex flex-col gap-3 rounded-md border bg-m3-surface-container p-4 text-sm shadow"
  >
    <label class="flex items-center justify-between gap-6">
      Show done tasks
      <Switch bind:checked={showDone} />
    </label>
    <label class="flex items-center justify-between gap-6">
      Show archived tasks
      <Switch bind:checked={showArchived} />
    </label>
  </Popover>
  <p class="text-sm">
    Showing {showDone ? "done" : "no done"} and {showArchived
      ? "archived"
      : "no archived"} tasks
  </p>
</div>
```

## Accessibility

- Popover renders in the browser's top layer with the Popover API, so it sits above everything without moving in the DOM. Place it right after its trigger, so it comes next in the tab order.
- Popover adds no role. Give it one that matches its content: `dialog` for a panel of controls, or use Tooltip, Menu or Autocomplete, which set their own.
- Escape closes the most recently opened popover and moves focus back to its anchor. Clicking outside the popover and its anchor closes it, and that click goes no further, so it can't also press whatever is underneath. The exceptions are tooltips, and clicks inside the `role="toolbar"` that holds the anchor: those carry on as usual, so one click on another toolbar button both closes the popover and presses that button.
- Popovers don't animate when reduced motion is requested.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | `false` | Bindable. Whether the popover is showing. Escape and clicks outside set it to false. |
| `anchorEl` | `HTMLElement` |  | The element the popover sits next to, and gets focus back on Escape. |
| `placement` | `"top" \| "right" \| "bottom" \| "left", optionally with "-start" or "-end"` | `"top"` | Where the popover goes, positioned with CSS anchor positioning. It flips to the other side and shifts along the edge to stay on screen. |
| `onKeydownWhileOpen` | `(event: KeyboardEvent) => void` |  | Called for every key pressed anywhere while the popover is open, for keyboard navigation like a menu's. |
| `el` | `HTMLDivElement` |  | Bindable. The popover's `<div>`. |
| `class` | `ClassValue` |  | Classes for the popover. It has no styles of its own beyond the browser's. |
| `children` | `Snippet` |  | The popover's content. |

Every other attribute, event handler and attachment passes through to the popover's `<div>`, and clicks inside it bubble like any other element's.
