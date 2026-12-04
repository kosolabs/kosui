<script lang="ts">
  import {
    Button,
    FLOATING_TOOLBAR_SNAPS,
    FloatingToolbar,
    Switch,
  } from "#lib/index.js";
  import { Eraser, Highlighter, Pen } from "@lucide/svelte";

  const KEY = "kosui-example.palette";
  const BELOW_THE_HEADER = FLOATING_TOOLBAR_SNAPS.filter(({ y }) => y > 0);

  let place = $state(
    JSON.parse(localStorage.getItem(KEY) ?? "null") ?? { x: 1, y: 0.5 },
  );
  let shown = $state(false);

  function keep(to: { x: number; y: number }) {
    place = to;
    localStorage.setItem(KEY, JSON.stringify(to));
  }
</script>

<div class="flex flex-col items-center gap-4">
  <label class="flex items-center gap-3 text-sm">
    <Switch bind:checked={shown} />
    Show the palette
  </label>
  <p class="text-sm" aria-live="polite">
    Kept place: x {place.x}, y {place.y}
  </p>
</div>

{#if shown}
  <FloatingToolbar
    aria-label="Palette"
    snaps={BELOW_THE_HEADER}
    bind:place={() => place, keep}
  >
    <Button variant="plain" icon={Pen} tooltip="Pen" />
    <Button variant="plain" icon={Highlighter} tooltip="Highlighter" />
    <Button variant="plain" icon={Eraser} tooltip="Eraser" />
  </FloatingToolbar>
{/if}
