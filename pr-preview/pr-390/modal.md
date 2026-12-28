# Modal

> A task in front of the page that blocks the rest.

Modals hold a task in front of the page and block the rest of it until the task is done or dismissed. Dialog builds on Modal for common prompts like confirmations.

## Examples

### Form in a modal

Name the modal with `aria-labelledby` pointing at its heading. Focus moves into the modal when it opens, starting at an element with `autofocus`, and returns to the button that opened it when it closes.

```svelte
<script lang="ts">
  import { Button, Input, Modal } from "kosui";

  const id = $props.id();
  let open = $state(false);
  let name = $state("Quarterly plan");
  let draft = $state("");
</script>

<div class="flex flex-col items-center gap-3">
  <Button
    variant="tonal"
    onclick={() => {
      draft = name;
      open = true;
    }}
  >
    Rename
  </Button>
  <p class="text-sm" aria-live="polite">Project: {name}</p>
</div>

<Modal
  bind:open
  aria-labelledby="{id}-title"
  class="w-[min(calc(100%-1em),24em)]"
>
  <form
    class="flex flex-col gap-4"
    onsubmit={(event) => {
      event.preventDefault();
      name = draft.trim() || name;
      open = false;
    }}
  >
    <h2 id="{id}-title" class="text-xl">Rename project</h2>
    <label class="flex flex-col gap-1 text-sm">
      Name
      <Input bind:value={draft} autofocus required />
    </label>
    <div class="flex justify-end gap-2">
      <Button variant="text" onclick={() => (open = false)}>Cancel</Button>
      <Button type="submit" variant="filled">Save</Button>
    </div>
  </form>
</Modal>
```

## Accessibility

- Modal renders a native `<dialog>` opened with `showModal()`, so the rest of the page is inert and focus stays inside it.
- Name it with `aria-labelledby` or `aria-label`, or screen readers announce just "dialog".
- Escape, a click on the backdrop, and Android's back gesture close it, and focus returns to the element that had it before the modal opened.
- While a modal is open, keyboard shortcuts registered on the page don't fire, so they can't act on the page behind it.
- Modals don't animate when reduced motion is requested.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | `false` | Bindable. Whether the modal is showing. Escape and backdrop clicks set it to false. |
| `onCancel` | `() => void` |  | Called when someone dismisses the modal with Escape, the backdrop or the back gesture. |
| `shape` | `"none" \| "xs" \| "sm" \| "md" \| "lg" \| "xl" \| "full"` | `"xl"` | The corner radius. |
| `transition` | `(node: Element) => TransitionConfig` | `a quick zoom` | The Svelte transition for opening and closing. Drawer uses it to slide in. |
| `el` | `HTMLDialogElement` |  | Bindable. The `<dialog>`. |
| `class` | `ClassValue` |  | Classes for the dialog box, such as its width. It has Material 3's dialog surface by default. |
| `children` | `Snippet` |  | The modal's content. |

Every other attribute, event handler and attachment passes through to the `<dialog>`.
