<script lang="ts">
  import {
    Button,
    FLOATING_TOOLBAR_SNAPS,
    FloatingToolbar,
    Switch,
    ToggleButton,
    ToggleGroup,
  } from "#lib/index.js";
  import { Eraser, Highlighter, Pen, Undo2 } from "@lucide/svelte";

  const KEY = "kosui-example.palette";
  const BELOW_THE_HEADER = FLOATING_TOOLBAR_SNAPS.filter(({ y }) => y > 0);

  let place = $state(
    JSON.parse(localStorage.getItem(KEY) ?? "null") ?? { x: 1, y: 0.5 },
  );
  let shown = $state(false);
  let tool = $state("pen");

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
    orientation="auto"
    snaps={BELOW_THE_HEADER}
    bind:place={() => place, keep}
  >
    {#snippet children(orientation)}
      <ToggleGroup bind:value={tool} {orientation} aria-label="Tool">
        <ToggleButton value="pen" aria-label="Pen">
          <Pen size={18} />
        </ToggleButton>
        <ToggleButton value="highlighter" aria-label="Highlighter">
          <Highlighter size={18} />
        </ToggleButton>
        <ToggleButton value="eraser" aria-label="Eraser">
          <Eraser size={18} />
        </ToggleButton>
      </ToggleGroup>
      <Button variant="plain" icon={Undo2} tooltip="Undo" />
    {/snippet}
  </FloatingToolbar>
{/if}
