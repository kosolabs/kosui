# Button Group

> Pick one of a few options from connected buttons.

Button groups let people pick one of two to five options, like a view or a mode, from a row of connected toggle buttons, and the choice takes effect right away. They follow Material 3's connected button group, which replaces its segmented button. For more options, use a [Select](https://kosui.kosolabs.com/select.md). For a choice in a form, or options with longer labels or explanations, use a [Radio Group](https://kosui.kosolabs.com/radio-group.md). To switch between sections of different content, use [Tabs](https://kosui.kosolabs.com/tabs.md).

## Examples

### Icons and labels

Buttons take any content. Name the group with `aria-label`, and use `onChange` to act on a choice as it's made.

```svelte
<script lang="ts">
  import { ToggleButton, ButtonGroup } from "kosui";
  import { Monitor, Moon, Sun } from "@lucide/svelte";

  let theme = $state("system");
  let changes = $state(0);
  let summary = $derived(
    `Theme: ${theme} (${changes} ${changes === 1 ? "change" : "changes"})`,
  );
</script>

<div class="flex flex-col items-center gap-3">
  <ButtonGroup bind:value={theme} onChange={() => changes++} aria-label="Theme">
    <ToggleButton value="light"><Sun size={20} /> Light</ToggleButton>
    <ToggleButton value="dark"><Moon size={20} /> Dark</ToggleButton>
    <ToggleButton value="system"><Monitor size={20} /> System</ToggleButton>
  </ButtonGroup>
  <p class="text-sm">{summary}</p>
</div>
```

### Icons only

Without visible text, name each button with `aria-label`; a `title` adds a hover hint.

```svelte
<script lang="ts">
  import { ToggleButton, ButtonGroup } from "kosui";
  import { AlignCenter, AlignLeft, AlignRight } from "@lucide/svelte";

  let alignment = $state("left");
</script>

<div class="flex flex-col items-center gap-3">
  <ButtonGroup bind:value={alignment} aria-label="Text alignment" shape="sm">
    <ToggleButton value="left" aria-label="Align left" title="Align left">
      <AlignLeft size={20} />
    </ToggleButton>
    <ToggleButton value="center" aria-label="Center" title="Center">
      <AlignCenter size={20} />
    </ToggleButton>
    <ToggleButton value="right" aria-label="Align right" title="Align right">
      <AlignRight size={20} />
    </ToggleButton>
  </ButtonGroup>
  <p class="w-64 text-sm" style:text-align={alignment}>
    Kosui's components speak one design language.
  </p>
</div>
```

### Equal widths

Buttons are as wide as their content. To make them all as wide as the widest, give the group `inline-grid auto-cols-fr grid-flow-col`; with `grid` and a width instead, they share the width equally.

```svelte
<script lang="ts">
  import { ToggleButton, ButtonGroup } from "kosui";

  let priority = $state("medium");
  let period = $state("week");
</script>

<div class="flex w-full max-w-md flex-col items-start gap-4">
  <ButtonGroup
    bind:value={priority}
    aria-label="Priority"
    class="inline-grid auto-cols-fr grid-flow-col"
  >
    <ToggleButton value="low">Low</ToggleButton>
    <ToggleButton value="medium">Medium</ToggleButton>
    <ToggleButton value="high">High</ToggleButton>
  </ButtonGroup>

  <ButtonGroup
    bind:value={period}
    aria-label="Period"
    class="grid w-full auto-cols-fr grid-flow-col"
  >
    <ToggleButton value="day">Day</ToggleButton>
    <ToggleButton value="week">Week</ToggleButton>
    <ToggleButton value="month">Month</ToggleButton>
    <ToggleButton value="year">Year</ToggleButton>
  </ButtonGroup>
</div>
```

### In a form

With a `name`, the group submits its value with a form, like radio buttons.

```svelte
<script lang="ts">
  import { Button, ToggleButton, ButtonGroup } from "kosui";

  const id = $props.id();
  let submitted: string | undefined = $state();
</script>

<form
  class="flex w-full max-w-sm flex-col items-start gap-3"
  onsubmit={(event) => {
    event.preventDefault();
    submitted = new FormData(event.currentTarget).get("billing")?.toString();
  }}
>
  <span id="{id}-billing" class="text-sm font-medium">Billing</span>
  <ButtonGroup name="billing" value="monthly" aria-labelledby="{id}-billing">
    <ToggleButton value="monthly">Monthly</ToggleButton>
    <ToggleButton value="yearly">Yearly</ToggleButton>
  </ButtonGroup>
  <Button type="submit" variant="filled">Continue</Button>
  <p class="text-sm" aria-live="polite">
    {submitted ? `Submitted billing=${submitted}` : "Not submitted yet"}
  </p>
</form>
```

## Accessibility

- A button group is a `radiogroup` of native radio buttons. Tab moves into the group once, onto the chosen button, and the arrow keys move between buttons and choose them.
- Name the group with `aria-label` or `aria-labelledby`. A button is named by its content, or by its own `aria-label` when it shows only an icon.
- The chosen button fills with the group's color and its corners round fully, so it stands out by shape as well as color.
- Focus draws the same outline as a Button, above the neighboring buttons.

## API

### ButtonGroup

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `T` |  | Bindable. The chosen button's value. |
| `onChange` | `(value: T) => void` |  | Called when someone chooses a button. |
| `name` | `string` |  | The name the value submits under in a form. Without it, the group has a generated name. |
| `variant` | `"elevated" \| "filled" \| "tonal" \| "outlined"` | `"filled"` | How the buttons look until they're chosen, as Material 3's toggle buttons: filled ones sit on a neutral container, the others look like a Button of that variant. |
| `color` | `"primary" \| "secondary" \| "tertiary" \| "error" \| "plain" \| "inherit"` |  | The color the chosen button fills with, `plain` filling with the inverse surface. Each variant defaults to Material 3's: `"secondary"` for tonal, `"plain"` for outlined, and `"primary"` for the rest. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"sm"` | The row height: 32, 40, 48, 56 or 64 pixels, the same as a Button of that size. |
| `shape` | `"none" \| "xs" \| "sm" \| "md" \| "lg" \| "xl" \| "full"` | `"full"` | Corner rounding at the group's two ends. The corners between buttons are small, and the chosen button is always fully round. |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | Whether the buttons sit in a row or a column. In a column, each is as wide as the widest. |
| `el` | `HTMLDivElement` |  | Bindable. The group's `<div>`. |
| `class` | `ClassValue` |  | Classes for the group. |

Every other attribute, event handler and attachment passes through to the group's `<div>`.

### ToggleButton

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `T` |  | The value the group takes when this button is chosen. |
| `children` | `Snippet` |  | The button's content. |
| `el` | `HTMLInputElement` |  | Bindable. The button's radio `<input>`. |
| `class` | `ClassValue` |  | Classes for the visible button, a `<label>` around the radio. Your classes override the button's. |

Every other attribute, event handler and attachment passes through to the radio `<input>`, including `disabled`, `aria-label` and `title`.
