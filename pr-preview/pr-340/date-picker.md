# Date Picker

> A date or a time, typed or picked from a calendar.

For a date or a time, use an [Input](https://kosui.kosolabs.com/input.md) with `type="date"`, `type="time"` or `type="datetime-local"`. Every browser draws its own picker for these: a calendar on the desktop and the system's wheels or calendar on phones, in the person's language and with their first day of the week. People can type the date too. The field itself has Input's variants, sizes and validation, so it lines up with the rest of a form.

## Examples

### Form field

The value is a string, like `"2026-12-06"` for a date, `"09:30"` for a time and `"2026-12-06T09:30"` for both, or `""` when empty. `min`, `max` and `required` take the same format and are checked like any native validation. To show a date, split the string into a local `Date` and format it with `toLocaleDateString`; `new Date("2026-12-06")` reads it as midnight in UTC, which is the day before in the Americas.

```svelte
<script lang="ts">
  import { Button, Input } from "kosui";

  const id = $props.id();
  const today = new Date().toLocaleDateString("en-CA");
  let date = $state("");
  let booked = $state("Nothing booked yet.");

  function format(value: string) {
    const [year, month, day] = value.split("-").map(Number);
    return new Date(year, month - 1, day).toLocaleDateString(undefined, {
      weekday: "long",
      month: "long",
      day: "numeric",
    });
  }
</script>

<form
  class="flex w-full max-w-sm flex-col gap-1"
  onsubmit={(event) => {
    event.preventDefault();
    booked = `Booked for ${format(date)}.`;
  }}
>
  <label for="{id}-date" class="text-sm font-medium">Delivery date</label>
  <Input
    id="{id}-date"
    type="date"
    min={today}
    required
    aria-describedby="{id}-hint"
    bind:value={date}
  />
  <p id="{id}-hint" class="text-xs text-m3-on-surface-variant">
    Today or later.
  </p>
  <Button type="submit" variant="filled" class="mt-2 self-start">Book</Button>
  <p class="text-sm" aria-live="polite">{booked}</p>
</form>
```

### Date range

For a range, use two inputs and set the second one's `min` from the first, so people can't pick a check-out before the check-in.

```svelte
<script lang="ts">
  import { Input } from "kosui";

  const id = $props.id();
  const DAY = 24 * 60 * 60 * 1000;
  let checkIn = $state("");
  let checkOut = $state("");

  function nextDay(value: string) {
    const [year, month, day] = value.split("-").map(Number);
    return new Date(year, month - 1, day + 1).toLocaleDateString("en-CA");
  }

  const nights = $derived(
    checkIn && checkOut
      ? Math.round((Date.parse(checkOut) - Date.parse(checkIn)) / DAY)
      : 0,
  );
</script>

<div class="flex w-full max-w-sm flex-col gap-3">
  <div class="grid grid-cols-2 gap-3">
    <div class="flex flex-col gap-1">
      <label for="{id}-in" class="text-sm font-medium">Check-in</label>
      <Input id="{id}-in" type="date" bind:value={checkIn} />
    </div>
    <div class="flex flex-col gap-1">
      <label for="{id}-out" class="text-sm font-medium">Check-out</label>
      <Input
        id="{id}-out"
        type="date"
        min={checkIn ? nextDay(checkIn) : undefined}
        bind:value={checkOut}
      />
    </div>
  </div>
  <p class="text-sm" aria-live="polite">
    {nights > 0
      ? `${nights} ${nights === 1 ? "night" : "nights"}`
      : "Choose your dates."}
  </p>
</div>
```

## Accessibility

- A date input is a native `<input>`, so screen readers announce it and each part of the date, and the arrow keys change the part with focus. Name it with a `<label>` or `aria-label`.
- The calendar is the browser's own, so it follows the person's language, calendar and accessibility settings.
- Native validation, like `required` and `min`, shows in the error color once someone has edited the field or tried to submit. Say what's allowed in text too, like "Today or later", and connect it with `aria-describedby`.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `type` | `"date" \| "time" \| "datetime-local"` |  | What the input holds: a date, a time of day, or both. |
| `value` | `string` |  | Bindable. `"YYYY-MM-DD"` for a date, `"HH:MM"` for a time, `"YYYY-MM-DDTHH:MM"` for both, or `""` when empty. |
| `min, max` | `string` |  | The earliest and latest values allowed, in the same format as `value`. |
| `step` | `number` |  | For times, the step in seconds, like `900` for quarter hours. For dates, in days. |

These are Input's props for dates and times. Every other Input prop works too, like `variant`, `size` and `required`; see [Input](https://kosui.kosolabs.com/input.md).
