# Slider

> A number from a range, picked by dragging.

Sliders let people pick a number from a range by dragging, like a volume or a price limit.

## Examples

### Volume

Name a slider with `aria-label` or a `<label>`. Use `oninput` to follow the value as it moves and `onchange` to act when someone lets go.

```svelte
<script lang="ts">
  import { Slider } from "kosui";
  import { Volume1, Volume2, VolumeX } from "@lucide/svelte";

  let volume = $state(40);
  let saved = $state(40);
</script>

<div class="flex w-full max-w-sm flex-col gap-2 pt-8">
  <div class="flex items-center gap-3">
    {#if volume === 0}
      <VolumeX size={20} aria-hidden="true" />
    {:else if volume < 50}
      <Volume1 size={20} aria-hidden="true" />
    {:else}
      <Volume2 size={20} aria-hidden="true" />
    {/if}
    <Slider
      bind:value={volume}
      format={(v) => `${v}%`}
      aria-label="Volume"
      onchange={() => (saved = volume)}
    />
  </div>
  <p class="text-sm">Saved volume: {saved}%</p>
</div>
```

### Steps with marks

A `step` and labeled `marks` turn a slider into a short scale. `format` gives each value a name, which screen readers announce instead of the number.

```svelte
<script lang="ts">
  import { Slider } from "kosui";

  const LEVELS = ["None", "Low", "Medium", "High", "Max"];

  const id = $props.id();
  let effort = $state(2);
</script>

<div class="flex w-full max-w-sm flex-col gap-2 pt-8">
  <label for="{id}-effort" class="text-sm font-medium">Effort</label>
  <Slider
    id="{id}-effort"
    bind:value={effort}
    min={0}
    max={LEVELS.length - 1}
    marks={LEVELS.map((label, value) => ({ value, label }))}
    format={(v) => LEVELS[v]}
    color="tertiary"
    size="md"
  />
</div>
```

## Accessibility

- Slider renders a native `<input type="range">`. Arrow keys move it by a step, Page Up and Page Down by larger jumps, and Home and End to the ends.
- Give it a name with a `<label>` or `aria-label`. `format` also sets `aria-valuetext`, so screen readers announce "40%" or "Medium" rather than a bare number.
- The thumb and filled track use the slider's color, including plain and inherit, and keyboard focus draws an outline around the thumb.
- Marks and the value label are decoration; the input's value text carries their meaning.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` |  | Bindable. The chosen number. Without one, a slider starts in the middle, as a native range input does. |
| `min` | `number` | `0` | The smallest value. |
| `max` | `number` | `100` | The largest value. |
| `step` | `number \| "any"` | `1` | The increment between values. |
| `marks` | `{ value: number; label?: string }[]` |  | Dots on the track, with optional labels below. |
| `format` | `(value: number) => string` |  | Turns the value into text for the value label and for screen readers. |
| `showValue` | `boolean` | `false` | Always show the value label. Otherwise it shows while someone hovers, drags or focuses the slider with the keyboard. |
| `color` | `"primary" \| "secondary" \| "tertiary" \| "error" \| "plain" \| "inherit"` | `"primary"` | The color of the thumb and the filled track. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"sm"` | The thumb, 12 to 28 pixels, on an input 20 to 36 pixels tall that sits inside the shared row. |
| `shape` | `"none" \| "xs" \| "sm" \| "md" \| "lg" \| "xl" \| "full"` | `"full"` | Corner rounding, for the track and the thumb. |
| `el` | `HTMLInputElement` |  | Bindable. The `<input>`. |
| `class` | `ClassValue` |  | Classes for the slider's wrapper, which also holds the marks and value label. Use it to set the width. |

Every other attribute, event handler and attachment passes through to the `<input>`, including `name`, `disabled`, `oninput` and `onchange`.
