# Select

> One option from a list, like a priority.

Selects let people pick one option from a list, like a priority or a time zone. To let people filter a long list by typing, use Autocomplete.

## Examples

### Form field

Name a select with a `<label>`. To make people choose, start on a disabled option with an empty value and mark the select `required`: it shows in the error color if someone tries to submit without choosing.

```svelte
<script lang="ts">
  import { Button, Select } from "kosui";

  const id = $props.id();
  let priority = $state("");
  let filed = $state("");
</script>

<form
  class="flex w-full max-w-sm flex-col gap-1"
  onsubmit={(event) => {
    event.preventDefault();
    filed = priority;
  }}
>
  <label for="{id}-priority" class="text-sm font-medium">Priority</label>
  <Select
    id="{id}-priority"
    required
    aria-describedby="{id}-hint"
    bind:value={priority}
  >
    <option value="" disabled>Choose a priority</option>
    <option value="low">Low</option>
    <option value="medium">Medium</option>
    <option value="high">High</option>
  </Select>
  <p id="{id}-hint" class="text-xs text-m3-on-surface-variant">
    High priority tasks go to the top of everyone's list.
  </p>
  <Button type="submit" variant="filled" class="mt-2 self-start">
    File task
  </Button>
  <p class="text-sm" aria-live="polite">
    {filed ? `Filed a ${filed} priority task.` : "Not filed yet."}
  </p>
</form>
```

### Grouped options

Group options under headings with `<optgroup>`. A select can apply its choice right away, with no form or submit button.

```svelte
<script lang="ts">
  import { Select } from "kosui";

  const ZONES = {
    Americas: {
      "America/Los_Angeles": "Los Angeles",
      "America/New_York": "New York",
      "America/Sao_Paulo": "São Paulo",
    },
    Europe: {
      "Europe/London": "London",
      "Europe/Paris": "Paris",
    },
    Asia: {
      "Asia/Kolkata": "Kolkata",
      "Asia/Tokyo": "Tokyo",
    },
  };

  const id = $props.id();
  let zone = $state("America/Los_Angeles");
  const time = $derived(
    new Date(Date.UTC(2026, 0, 15, 17)).toLocaleTimeString("en-US", {
      timeZone: zone,
      hour: "numeric",
      minute: "2-digit",
    }),
  );
</script>

<div class="flex flex-col items-center gap-2">
  <label for="{id}-zone" class="text-sm font-medium">Time zone</label>
  <Select id="{id}-zone" bind:value={zone}>
    {#each Object.entries(ZONES) as [region, cities] (region)}
      <optgroup label={region}>
        {#each Object.entries(cities) as [value, city] (value)}
          <option {value}>{city}</option>
        {/each}
      </optgroup>
    {/each}
  </Select>
  <p class="text-sm" aria-live="polite">The 17:00 UTC standup is at {time}.</p>
</div>
```

## Accessibility

- Select renders a native `<select>`, so the keyboard, screen readers and touch work the way they do everywhere else on the platform. Give it a name with a `<label>` or `aria-label`.
- Where the browser supports customizable select, the open list looks like a Kosui Menu. Elsewhere, the browser shows its own list.
- Focus draws a 2-pixel outline in the select's color, in every variant and color.
- Invalid selects turn the error color: after someone submits a `required` select without choosing, or whenever `aria-invalid` is `"true"`. Describe the error in text too, and connect it with `aria-describedby`.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `any` |  | Bindable. The value of the selected option. Options can have any value, not only strings. |
| `children` | `Snippet` |  | The `<option>` and `<optgroup>` elements. |
| `variant` | `"outlined" \| "filled" \| "plain"` | `"outlined"` | An outline, a fill with a bottom line, or no container for selects that sit in their own surface. |
| `color` | `"primary" \| "secondary" \| "tertiary" \| "error" \| "plain" \| "inherit"` | `"primary"` | The color of the focus outline. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | The row height: 32, 40, 48, 56 or 64 pixels. Text is 16 pixels up to `md`, so iOS doesn't zoom in on focus. Selects line up with inputs and buttons of the same size. |
| `shape` | `"none" \| "xs" \| "sm" \| "md" \| "lg" \| "xl" \| "full"` | `"xs"` | Corner rounding. |
| `el` | `HTMLSelectElement` |  | Bindable. The `<select>`. |
| `class` | `ClassValue` |  | Classes for the select. Your classes override the select's. |

Every other attribute, event handler and attachment passes through to the `<select>`, including `name`, `required`, `disabled` and `autocomplete`. Select picks one option, so it doesn't take `multiple`.
