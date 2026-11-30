<script lang="ts" module>
  import { Surface, type SurfaceProps } from "#lib/surface/index.js";
  import { cn } from "#lib/utils.js";

  export type AvatarProps = {
    src?: string;
    alt?: string;
  } & SurfaceProps;
</script>

<script lang="ts">
  let {
    src,
    alt,
    children,
    el = $bindable(),
    class: className,
    variant = "tonal",
    color = "secondary",
    shape = "full",
    ...restProps
  }: AvatarProps = $props();

  let failedSrc: string | undefined = $state();
</script>

<Surface
  bind:el
  role={alt ? "img" : undefined}
  aria-label={alt || undefined}
  {variant}
  {color}
  {shape}
  class={cn(
    "@container flex aspect-square h-9 items-center justify-center overflow-clip",
    className,
  )}
  {...restProps}
>
  {#if src && src !== failedSrc}
    <img
      class="size-full object-cover"
      {src}
      alt=""
      onerror={() => (failedSrc = src)}
      referrerpolicy="no-referrer"
    />
  {:else}
    <span class="contents text-[50cqw] leading-none">
      {@render children?.()}
    </span>
  {/if}
</Surface>
