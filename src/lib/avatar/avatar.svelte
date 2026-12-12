<script lang="ts" module>
  import type { Size, SizeProp } from "#lib/base.js";
  import { Surface, type SurfaceProps } from "#lib/surface/index.js";
  import { cn } from "#lib/utils.js";

  export type AvatarProps = {
    src?: string;
    alt?: string;
  } & SurfaceProps &
    SizeProp;

  const HEIGHTS: Record<Size, string> = {
    xs: "h-8",
    sm: "h-10",
    md: "h-12",
    lg: "h-14",
    xl: "h-16",
  };
</script>

<script lang="ts">
  let {
    src,
    alt,
    children,
    el = $bindable(),
    class: className,
    variant = "tonal",
    color = "primary",
    shape = "full",
    size = "sm",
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
    "@container flex aspect-square items-center justify-center overflow-clip",
    HEIGHTS[size],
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
    <span
      class="block text-[50cqw] leading-none [text-box:trim-both_cap_alphabetic]"
    >
      {@render children?.()}
    </span>
  {/if}
</Surface>
