<script lang="ts" module>
  import { defaultColor, type Size, type SizeProp } from "#lib/base.js";
  import { Surface, type SurfaceProps } from "#lib/surface/index.js";
  import { cn } from "#lib/utils.js";
  import { X } from "@lucide/svelte";
  import type { Snippet } from "svelte";

  export type ChipProps = {
    title?: string;
    onClick?: (event: MouseEvent | KeyboardEvent) => void;
    onDelete?: (event: MouseEvent | KeyboardEvent) => void;
    children: Snippet;
  } & SizeProp &
    SurfaceProps;

  const LABEL_SIZES: Record<Size, string> = {
    xs: "px-3 py-1.5 text-sm",
    sm: "px-4 py-2.5 text-sm",
    md: "px-4 py-3 text-base",
    lg: "px-5 py-3.5 text-lg",
    xl: "px-6 py-4.5 text-xl",
  };
  const REMOVE_SIZES: Record<Size, [string, number]> = {
    xs: ["size-6", 18],
    sm: ["size-7", 20],
    md: ["size-8", 22],
    lg: ["size-9", 24],
    xl: ["size-10", 28],
  };
</script>

<script lang="ts">
  let {
    title,
    onClick,
    onDelete,
    children,
    el = $bindable(),
    class: className,
    variant = "outlined",
    color,
    shape = "sm",
    size = "xs",
    ...restProps
  }: ChipProps = $props();

  const id = $props.id();
  let resolvedColor = $derived(color ?? defaultColor(variant));
  let labelClasses = $derived(cn(LABEL_SIZES[size], onDelete && "pr-1"));
  let [removeSize, iconSize] = $derived(REMOVE_SIZES[size]);
  const focusRing =
    "rounded-[inherit] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-m3-secondary";

  function deleteOnKey(event: KeyboardEvent) {
    if (onDelete && (event.key === "Backspace" || event.key === "Delete")) {
      event.preventDefault();
      onDelete(event);
    }
  }
</script>

<Surface
  bind:el
  {variant}
  color={resolvedColor}
  {shape}
  class={cn("inline-flex items-center font-medium", className)}
  {...restProps}
>
  {#if onClick}
    <button
      type="button"
      id="{id}-label"
      class={cn(labelClasses, focusRing)}
      {title}
      onclick={onClick}
      onkeydown={deleteOnKey}
    >
      {@render children()}
    </button>
  {:else}
    <span id="{id}-label" class={labelClasses} {title}>
      {@render children()}
    </span>
  {/if}

  {#if onDelete}
    <button
      type="button"
      id="{id}-delete"
      aria-label="Remove"
      aria-labelledby="{id}-delete {id}-label"
      class={cn(
        "mr-0.5 inline-flex shrink-0 items-center justify-center rounded-full transition hover:bg-current/10",
        removeSize,
        focusRing,
        "rounded-full",
      )}
      onclick={onDelete}
      onkeydown={deleteOnKey}
    >
      <X size={iconSize} />
    </button>
  {/if}
</Surface>
