<script lang="ts">
  import { Button, Input } from "#lib/index.js";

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
