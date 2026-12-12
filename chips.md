# Chip

> Tags, filters and recipients that can be removed.

Chips show short pieces of information, like tags or the recipients of a message. They can be clicked, removed, or both.

## Examples

### Recipients

Removable chips work inside forms without submitting them. Each remove button is named after its chip, and Backspace or Delete removes a focused chip.

```svelte
<script lang="ts">
  import { Button, Chip, Input } from "kosui";

  let recipients = $state(["ada@example.com", "grace@example.com"]);
  let draft = $state("");
  let sent = $state("");

  function add(event: KeyboardEvent) {
    if (event.key === "Enter" && draft.trim()) {
      event.preventDefault();
      recipients.push(draft.trim());
      draft = "";
    }
  }
</script>

<form
  class="flex w-full max-w-md flex-col gap-3"
  onsubmit={(event) => {
    event.preventDefault();
    sent = `Sent to ${recipients.length}`;
  }}
>
  <Input
    bind:value={draft}
    placeholder="Add a recipient and press Enter"
    aria-label="Add a recipient"
    onkeydown={add}
  />
  <div class="flex flex-wrap gap-2" aria-label="Recipients" role="group">
    {#each recipients as recipient (recipient)}
      <Chip
        variant="tonal"
        color="secondary"
        shape="full"
        onDelete={() => recipients.splice(recipients.indexOf(recipient), 1)}
      >
        {recipient}
      </Chip>
    {/each}
  </div>
  <Button type="submit" variant="filled" class="self-start">Send</Button>
  <p class="text-sm" aria-live="polite">{sent || "Not sent yet"}</p>
</form>
```

### Tags

Without `onClick` or `onDelete`, a chip is plain text and stays out of the tab order. A `title` adds a hover hint.

```svelte
<script lang="ts">
  import { Chip } from "kosui";
</script>

<div class="flex flex-wrap gap-2">
  <Chip color="tertiary" title="Due this week">Urgent</Chip>
  <Chip color="secondary" title="Owned by the design team">Design</Chip>
  <Chip variant="outlined" title="Waiting on review">In review</Chip>
</div>
```

## Accessibility

- With `onClick`, the label is a native `<button>`; without it, the label is text.
- The remove button is named "Remove" plus the chip's label, like "Remove ada@example.com", and is at least 24 pixels square.
- Backspace or Delete on a focused chip calls `onDelete`.
- Chip's buttons have `type="button"`, so they never submit a form.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `onClick` | `(event: MouseEvent \| KeyboardEvent) => void` |  | Makes the label a button that calls this. |
| `onDelete` | `(event: MouseEvent \| KeyboardEvent) => void` |  | Adds a remove button, and Backspace or Delete on the focused chip, that call this. |
| `title` | `string` |  | A hover hint for the label. |
| `variant` | `"elevated" \| "filled" \| "tonal" \| "outlined" \| "plain" \| "text"` | `"outlined"` | How much attention the chip draws. |
| `color` | `"primary" \| "secondary" \| "tertiary" \| "error" \| "plain" \| "inherit"` |  | The theme color the chip uses. Without one, each variant takes Material 3's color for it, as on Button. |
| `shape` | `"none" \| "xs" \| "sm" \| "md" \| "lg" \| "xl" \| "full"` | `"sm"` | Corner rounding. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"xs"` | The row height: 32, 40, 48, 56 or 64 pixels. The remove button grows with it. |
| `el` | `HTMLElement` |  | Bindable. The chip's `<div>`. |
| `class` | `ClassValue` |  | Classes for the chip. Your classes override the chip's. |
| `children` | `Snippet` |  | The label. |

Every other attribute, event handler and attachment passes through to the chip's `<div>`. A native `onclick` there fires for the whole chip, including its remove button; use `onClick` for the chip's own action.
