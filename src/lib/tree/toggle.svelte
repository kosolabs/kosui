<script lang="ts">
  import { cn } from "#lib/utils.js";
  import { ChevronRight } from "@lucide/svelte";

  let { open, leaf }: { open: boolean; leaf: boolean } = $props();
</script>

<span
  data-toggle={leaf ? undefined : ""}
  class={cn(
    "flex size-6 shrink-0 items-center justify-center text-m3-on-surface-variant",
    leaf && "invisible",
  )}
>
  <ChevronRight
    size={18}
    class={cn(
      "transition-transform motion-reduce:transition-none",
      open && "rotate-90",
    )}
  />
</span>
