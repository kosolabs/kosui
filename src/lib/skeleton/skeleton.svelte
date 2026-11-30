<script lang="ts">
  import { Surface, type SurfaceProps } from "#lib/surface/index.js";
  import { cn } from "#lib/utils.js";

  export type SkeletonProps = SurfaceProps;
  let {
    children,
    class: className,
    variant,
    shape = "xs",
    ...restProps
  }: SkeletonProps = $props();
</script>

<Surface
  class={cn(
    "min-h-lh motion-safe:animate-pulse",
    !variant && "bg-m3-surface-container",
    className,
  )}
  {variant}
  {shape}
  {...restProps}
>
  {#if children}
    <div class="invisible">{@render children()}</div>
  {/if}
</Surface>
