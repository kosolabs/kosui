<script lang="ts" module>
  import { Surface, type SurfaceProps } from "#lib/surface/index.js";
  import { cn } from "#lib/utils.js";

  export type AlertProps = SurfaceProps;
</script>

<script lang="ts">
  let {
    el = $bindable(),
    class: className,
    variant = "tonal",
    color = "primary",
    shape = "md",
    ...restProps
  }: AlertProps = $props();
</script>

<Surface
  bind:el
  role="alert"
  {variant}
  {color}
  {shape}
  class={cn("p-4", className)}
  {...restProps}
/>
