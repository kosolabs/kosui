<script lang="ts" module>
  import type { ColorProp, ShapeProp, SizeProp } from "#lib/base.js";
  import {
    FIELD_SIZES,
    fieldClasses,
    type InputVariant,
  } from "#lib/input/field.js";
  import { cn, type ClassName } from "#lib/utils.js";
  import type { HTMLSelectAttributes } from "svelte/elements";

  export type SelectProps = {
    variant?: InputVariant;
    el?: HTMLSelectElement;
  } & ClassName &
    ColorProp &
    SizeProp &
    ShapeProp &
    Omit<HTMLSelectAttributes, "size" | "multiple" | "class">;

  const CUSTOMIZABLE = cn(
    "[appearance:base-select] supports-[appearance:base-select]:inline-flex supports-[appearance:base-select]:items-center [&::picker-icon]:text-m3-on-surface-variant [&::picker-icon]:transition-transform open:[&::picker-icon]:rotate-180 motion-reduce:[&::picker-icon]:transition-none",
    "[&::picker(select)]:[appearance:base-select] [&::picker(select)]:my-1.5 [&::picker(select)]:border-0 [&::picker(select)]:m3-menu",
    "supports-[appearance:base-select]:[&_option]:m3-menu-item supports-[appearance:base-select]:[&_option:enabled:is(:hover,:focus-visible)]:bg-current/10",
  );
</script>

<script lang="ts">
  let {
    value = $bindable(),
    el = $bindable(),
    class: className,
    variant = "outlined",
    color = "primary",
    size = "sm",
    shape = "xs",
    children,
    ...restProps
  }: SelectProps = $props();
</script>

<select
  bind:value
  bind:this={el}
  class={cn(
    fieldClasses({ variant, color, shape }),
    FIELD_SIZES[size],
    CUSTOMIZABLE,
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</select>
