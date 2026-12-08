# Switch

> A setting that turns on or off right away.

Switches turn a single setting on or off, and the change takes effect right away.

## Examples

### Settings

Name each switch with a `<label>`, which also toggles it when clicked, and connect any explanation with `aria-describedby`.

```svelte
<script lang="ts">
  import { Switch } from "kosui";

  const SETTINGS = [
    {
      key: "notifications",
      label: "Notifications",
      hint: "Get told when someone assigns you a task.",
    },
    {
      key: "digest",
      label: "Weekly digest",
      hint: "A summary of your projects every Monday.",
    },
    {
      key: "sounds",
      label: "Sounds",
      hint: "Play a sound when a task is done.",
    },
  ];

  const id = $props.id();
  let enabled: Record<string, boolean> = $state({
    notifications: true,
    digest: false,
    sounds: false,
  });
</script>

<ul class="flex max-w-md flex-col divide-y divide-m3-outline-variant">
  {#each SETTINGS as setting (setting.key)}
    <li class="flex items-center gap-4 py-3">
      <div class="flex-1">
        <label for="{id}-{setting.key}" class="text-sm font-medium">
          {setting.label}
        </label>
        <p
          id="{id}-{setting.key}-hint"
          class="text-xs text-m3-on-surface-variant"
        >
          {setting.hint}
        </p>
      </div>
      <Switch
        id="{id}-{setting.key}"
        aria-describedby="{id}-{setting.key}-hint"
        bind:checked={enabled[setting.key]}
      />
    </li>
  {/each}
</ul>
```

### In a form

Switch is a checkbox underneath, so it submits its `name` and `value` with a form when it's on, and `required` works too.

```svelte
<script lang="ts">
  import { Button, Switch } from "kosui";

  let submitted: string | undefined = $state();
</script>

<form
  class="flex w-full max-w-sm flex-col gap-3"
  onsubmit={(event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    submitted = [...data.keys()].join(", ") || "nothing";
  }}
>
  <label class="flex items-center gap-3 text-sm">
    <Switch name="public" />
    Make the project public
  </label>
  <label class="flex items-center gap-3 text-sm">
    <Switch name="terms" required />
    I agree to the terms (required)
  </label>
  <Button type="submit" variant="filled" class="self-start">Save</Button>
  <p class="text-sm" aria-live="polite">
    {submitted ? `Submitted: ${submitted}` : "Not submitted yet"}
  </p>
</form>
```

## Accessibility

- Switch renders `<input type="checkbox" role="switch">`, so screen readers announce it as a switch that's on or off, and Space toggles it.
- Give it a name with a `<label>` or `aria-label`.
- Off, the edge and thumb contrast at least 3:1 with the page; on, the track fills with the switch's color. The thumb's position shows the state too, so it doesn't rely on color alone.
- From `sm` up, a switch is at least 24 pixels tall, the smallest comfortable target.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `checked` | `boolean` | `false` | Bindable. Whether the switch is on. |
| `color` | `"primary" \| "secondary" \| "tertiary" \| "error" \| "plain" \| "inherit"` | `"primary"` | The color of the track when on. Plain uses your theme's neutral text color, and inherit the surrounding text color. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"sm"` | The track, 16×28, 24×40, 28×48, 32×52 or 36×60 pixels, sits inside the shared row of the same size. |
| `shape` | `"none" \| "xs" \| "sm" \| "md" \| "lg" \| "xl" \| "full"` | `"full"` | Corner rounding, for the track and its thumb. |
| `el` | `HTMLInputElement` |  | Bindable. The `<input>`. |
| `class` | `ClassValue` |  | Classes for the switch. Your classes override the switch's. |

Every other attribute, event handler and attachment passes through to the `<input>`, including `name`, `value`, `required`, `disabled` and `onchange`.
