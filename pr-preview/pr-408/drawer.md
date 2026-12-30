# Drawer

> Navigation or a panel that slides in from the edge.

Drawers slide in from the edge of the screen, above the page, to hold navigation or a panel like filters. On wide screens, show the same navigation in a sidebar instead, as this site does.

## Examples

### A panel of filters

Use `side="end"` for panels that act on the page, like filters or details, and name the drawer with `aria-labelledby` pointing at its heading. Set `open` to false to close it after an action.

```svelte
<script lang="ts">
  import { Button, Drawer, Switch } from "kosui";
  import { SlidersHorizontal } from "@lucide/svelte";

  const id = $props.id();
  let open = $state(false);
  let unread = $state(false);
  let attachments = $state(true);
  let applied = $state("");

  function apply(event: SubmitEvent) {
    event.preventDefault();
    applied = [unread && "unread", attachments && "with attachments"]
      .filter(Boolean)
      .join(", ");
    open = false;
  }
</script>

<div class="flex flex-col items-center gap-3">
  <Button
    icon={SlidersHorizontal}
    aria-haspopup="dialog"
    aria-expanded={open}
    onclick={() => (open = true)}
  >
    Filters
  </Button>
  <p class="text-sm" aria-live="polite">
    {applied ? `Showing ${applied}` : "Showing everything"}
  </p>
</div>

<Drawer bind:open side="end" aria-labelledby="{id}-title" class="p-6">
  <form class="flex h-full flex-col gap-4" onsubmit={apply}>
    <h2 id="{id}-title" class="text-xl">Filters</h2>
    <label class="flex items-center justify-between gap-3 text-sm">
      Unread only
      <Switch bind:checked={unread} />
    </label>
    <label class="flex items-center justify-between gap-3 text-sm">
      Has attachments
      <Switch bind:checked={attachments} />
    </label>
    <div class="mt-auto flex justify-end gap-2">
      <Button variant="plain" onclick={() => (open = false)}>Cancel</Button>
      <Button variant="filled" type="submit">Apply</Button>
    </div>
  </form>
</Drawer>
```

## Accessibility

- Drawer is a [Modal](https://kosui.kosolabs.com/modal.md): a native `<dialog>` that makes the rest of the page inert and keeps focus inside. Name it with `aria-label` or `aria-labelledby`.
- Escape, a click on the backdrop and Android's back gesture close it, and focus returns to the button that opened it. Give that button `aria-haspopup="dialog"` and `aria-expanded`.
- `start` is the left edge in left-to-right languages and the right edge in right-to-left ones.
- Drawers don't slide when reduced motion is requested.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | `false` | Bindable. Whether the drawer is showing. Escape and backdrop clicks set it to false. |
| `side` | `"start" \| "end"` | `"start"` | The edge the drawer slides in from. |
| `shape` | `"none" \| "xs" \| "sm" \| "md" \| "lg" \| "xl" \| "full"` | `"lg"` | The radius of the corners on the open edge. |
| `onCancel` | `() => void` |  | Called when someone dismisses the drawer with Escape, the backdrop or the back gesture. |
| `el` | `HTMLDialogElement` |  | Bindable. The `<dialog>`. |
| `class` | `ClassValue` |  | Classes for the drawer, such as its width or padding. It's 20rem wide by default and leaves a strip of the page showing on phones. |
| `children` | `Snippet` |  | The drawer's content. |

Every other attribute, event handler and attachment passes through to the `<dialog>`.
