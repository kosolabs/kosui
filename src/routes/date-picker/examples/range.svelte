<script lang="ts">
  import { Input } from "#lib/index.js";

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
