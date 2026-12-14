<script lang="ts">
  import { ToggleButton, ButtonGroup } from "#lib/index.js";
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
