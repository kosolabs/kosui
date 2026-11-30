<script lang="ts" module>
  import type { ColorProp, ShapeProp, Size, SizeProp } from "#lib/base.js";
  import { fieldClasses, type InputVariant } from "#lib/input/field.js";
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

  const SIZES: Record<Size, string> = {
    xs: "h-7 px-2.5 text-xs",
    sm: "h-9 px-3 text-sm",
    md: "h-11 px-3.5 text-base",
    lg: "h-13 px-4 text-lg",
    xl: "h-15 px-5 text-xl",
  };

  const CUSTOMIZABLE = cn(
    "[appearance:base-select] supports-[appearance:base-select]:inline-flex supports-[appearance:base-select]:items-center [&::picker-icon]:text-m3-on-surface-variant [&::picker-icon]:transition-transform open:[&::picker-icon]:rotate-180 motion-reduce:[&::picker-icon]:transition-none",
    "[&::picker(select)]:[appearance:base-select] [&::picker(select)]:my-1 [&::picker(select)]:max-h-[min(60vh,32rem)] [&::picker(select)]:rounded-xs [&::picker(select)]:border-0 [&::picker(select)]:bg-m3-surface-container [&::picker(select)]:p-1 [&::picker(select)]:text-m3-on-surface [&::picker(select)]:shadow-md [&::picker(select)]:shadow-m3-shadow/20",
    "supports-[appearance:base-select]:[&_option]:flex supports-[appearance:base-select]:[&_option]:h-8 supports-[appearance:base-select]:[&_option]:items-center supports-[appearance:base-select]:[&_option]:gap-2 supports-[appearance:base-select]:[&_option]:rounded-sm supports-[appearance:base-select]:[&_option]:px-3 supports-[appearance:base-select]:[&_option]:text-sm supports-[appearance:base-select]:[&_option]:outline-none supports-[appearance:base-select]:[&_option:disabled]:text-m3-on-surface/38 supports-[appearance:base-select]:[&_option:enabled:is(:hover,:focus-visible)]:bg-current/10",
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
    SIZES[size],
    CUSTOMIZABLE,
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</select>
