<script lang="ts" module>
  import {
    baseClasses,
    type ColorProp,
    type ShapeProp,
    type Size,
    type SizeProp,
  } from "#lib/base.js";
  import { cn, type ClassName } from "#lib/utils.js";
  import type { HTMLInputAttributes } from "svelte/elements";

  export type SwitchProps = {
    checked?: boolean;
    el?: HTMLInputElement;
  } & ClassName &
    ColorProp &
    SizeProp &
    ShapeProp &
    Omit<HTMLInputAttributes, "type" | "role" | "size" | "class" | "checked">;

  // The handle is sized for on, 8px shorter than the track. Off, it shrinks
  // to half the track's height; pressed, it grows to 4px shorter.
  const SIZES: Record<Size, string> = {
    xs: "h-4 w-7 before:size-2 checked:before:translate-x-3 enabled:active:before:scale-150",
    sm: "h-6 w-10 before:size-4 before:scale-75 checked:before:translate-x-4 enabled:active:before:scale-125",
    md: "h-7 w-12 before:size-5 before:scale-70 checked:before:translate-x-5 enabled:active:before:scale-120",
    lg: "h-8 w-13 before:size-6 before:scale-[calc(2/3)] checked:before:translate-x-5 enabled:active:before:scale-[calc(7/6)]",
    xl: "h-9 w-15 before:size-7 before:scale-[calc(9/14)] checked:before:translate-x-6 enabled:active:before:scale-[calc(8/7)]",
  };
</script>

<script lang="ts">
  let {
    checked = $bindable(),
    el = $bindable(),
    class: className,
    color = "primary",
    size = "lg",
    shape = "full",
    ...restProps
  }: SwitchProps = $props();
</script>

<input
  bind:this={el}
  bind:checked
  type="checkbox"
  role="switch"
  class={cn(
    "relative inline-block shrink-0 cursor-pointer appearance-none bg-m3-surface-container-highest align-middle ring-2 ring-m3-outline ring-inset before:absolute before:top-1 before:left-1 before:rounded-[inherit] before:bg-m3-outline checked:before:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-38 motion-safe:transition-colors motion-safe:before:[transition:translate_300ms_cubic-bezier(0.175,0.885,0.32,1.275),scale_250ms_cubic-bezier(0.2,0,0,1),background-color_67ms_linear]",

    color === "primary" &&
      "checked:bg-m3-primary checked:ring-m3-primary checked:before:bg-m3-on-primary focus-visible:outline-m3-primary",
    color === "secondary" &&
      "checked:bg-m3-secondary checked:ring-m3-secondary checked:before:bg-m3-on-secondary focus-visible:outline-m3-secondary",
    color === "tertiary" &&
      "checked:bg-m3-tertiary checked:ring-m3-tertiary checked:before:bg-m3-on-tertiary focus-visible:outline-m3-tertiary",
    color === "error" &&
      "checked:bg-m3-error checked:ring-m3-error checked:before:bg-m3-on-error focus-visible:outline-m3-error",
    color === "plain" && "text-m3-on-surface",
    (color === "plain" || color === "inherit") &&
      "checked:bg-current checked:ring-current checked:before:bg-m3-surface focus-visible:outline-current",

    SIZES[size],
    baseClasses({ shape }),

    className,
  )}
  {...restProps}
/>
