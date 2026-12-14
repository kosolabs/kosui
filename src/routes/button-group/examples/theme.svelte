<script lang="ts">
  import { ToggleButton, ButtonGroup } from "#lib/index.js";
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
