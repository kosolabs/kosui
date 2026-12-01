<script lang="ts" module>
  import {
    baseClasses,
    type Color,
    type ColorProp,
    type ShapeProp,
    type Size,
    type SizeProp,
  } from "#lib/base.js";
  import { cn, type ClassName } from "#lib/utils.js";
  import type { HTMLInputAttributes } from "svelte/elements";

  export type CheckboxProps = {
    checked?: boolean;
    indeterminate?: boolean;
    el?: HTMLInputElement;
  } & ClassName &
    ColorProp &
    SizeProp &
    ShapeProp &
    Omit<
      HTMLInputAttributes,
      "type" | "size" | "class" | "checked" | "indeterminate"
    >;

  const SIZES: Record<Size, string> = {
    xs: "size-3.5",
    sm: "size-4.5",
    md: "size-5",
    lg: "size-6",
    xl: "size-7",
  };

  const COLORS: Record<Color, string> = {
    primary: "text-m3-primary [--mark:var(--color-m3-on-primary)]",
    secondary: "text-m3-secondary [--mark:var(--color-m3-on-secondary)]",
    tertiary: "text-m3-tertiary [--mark:var(--color-m3-on-tertiary)]",
    error: "text-m3-error ring-current [--mark:var(--color-m3-on-error)]",
    plain: "text-m3-on-surface [--mark:var(--color-m3-surface)]",
    inherit: "ring-current [--mark:var(--color-m3-surface)]",
  };
</script>

<script lang="ts">
  let {
    checked = $bindable(),
    indeterminate = $bindable(),
    el = $bindable(),
    class: className,
    color = "primary",
    size = "sm",
    shape = "xs",
    ...restProps
  }: CheckboxProps = $props();
</script>

<input
  bind:this={el}
  bind:checked
  bind:indeterminate
  type="checkbox"
  class={cn(
    "relative inline-block shrink-0 cursor-pointer appearance-none align-middle ring-2 ring-m3-on-surface-variant ring-inset checked:bg-current checked:ring-current indeterminate:bg-current indeterminate:ring-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current disabled:cursor-not-allowed disabled:opacity-38 motion-safe:transition-colors",
    COLORS[color],
    SIZES[size],
    baseClasses({ shape }),
    className,
  )}
  {...restProps}
/>

<style>
  input:is(:checked, :indeterminate)::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--mark);
    mask: url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 18 18'><path d='M4 9.5l3.25 3.25L14 6' fill='none' stroke='black' stroke-width='2'/></svg>")
      center / 100% no-repeat;
  }

  input:indeterminate::before {
    mask-image: url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 18 18'><path d='M4.5 9h9' stroke='black' stroke-width='2'/></svg>");
  }
</style>
