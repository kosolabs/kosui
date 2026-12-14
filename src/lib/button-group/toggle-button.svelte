<script module lang="ts">
  import {
    baseClasses,
    type Color,
    type Orientation,
    type Shape,
    type Size,
  } from "#lib/base.js";
  import {
    getButtonGroupContext,
    type ToggleVariant,
  } from "#lib/button-group/button-group-context.js";
  import { mergeProps } from "#lib/merge-props.js";
  import { cn, type ClassName } from "#lib/utils.js";
  import type { Snippet } from "svelte";
  import type { HTMLInputAttributes } from "svelte/elements";

  export type ToggleButtonProps<T> = {
    value: T;
    children: Snippet;
    el?: HTMLInputElement;
  } & ClassName &
    Omit<
      HTMLInputAttributes,
      "value" | "type" | "name" | "checked" | "children" | "class"
    >;

  // --round is half the height, so a full shape can animate. --inner is the
  // corner between two buttons, which tightens to --pressed while pressed.
  const SIZES: Record<Size, string> = {
    xs: "h-8 gap-2 px-3 text-sm [--round:16px] [--inner:4px] [--pressed:2px]",
    sm: "h-10 gap-2 px-4 text-sm [--round:20px] [--inner:8px] [--pressed:4px]",
    md: "h-12 gap-2 px-5 text-base [--round:24px] [--inner:8px] [--pressed:4px]",
    lg: "h-14 gap-2 px-6 text-base [--round:28px] [--inner:16px] [--pressed:8px]",
    xl: "h-16 gap-2.5 px-7 text-xl [--round:32px] [--inner:20px] [--pressed:10px]",
  };

  const OUTER_CORNERS: Record<Shape, string> = {
    none: "[--outer:0px]",
    xs: "[--outer:4px]",
    sm: "[--outer:8px]",
    md: "[--outer:12px]",
    lg: "[--outer:16px]",
    xl: "[--outer:28px]",
    full: "[--outer:var(--round)]",
  };

  // --start and --end are the corners on each side along the group. The
  // chosen button rounds fully.
  const CORNERS =
    "[--corner:var(--inner)] not-has-disabled:active:[--corner:var(--pressed)] [--start:var(--corner)] [--end:var(--corner)] first:[--start:var(--outer)] last:[--end:var(--outer)] has-checked:[--start:var(--round)] has-checked:[--end:var(--round)]";

  const SIDES: Record<Orientation, string> = {
    horizontal: "rounded-s-(--start) rounded-e-(--end)",
    vertical: "rounded-t-(--start) rounded-b-(--end)",
  };

  const MORPH =
    "motion-safe:[transition:all_150ms_cubic-bezier(0.4,0,0.2,1),border-radius_350ms_cubic-bezier(0.42,1.67,0.21,0.9)]";

  const CHOSEN: Record<Color, string> = {
    primary: "has-checked:bg-m3-primary has-checked:text-m3-on-primary",
    secondary: "has-checked:bg-m3-secondary has-checked:text-m3-on-secondary",
    tertiary: "has-checked:bg-m3-tertiary has-checked:text-m3-on-tertiary",
    error: "has-checked:bg-m3-error has-checked:text-m3-on-error",
    plain:
      "has-checked:bg-m3-inverse-surface has-checked:text-m3-inverse-on-surface",
    inherit: "has-checked:bg-current/20",
  };

  function unchosen(variant: ToggleVariant, color: Color) {
    if (variant === "filled") {
      return "bg-m3-surface-container text-m3-on-surface-variant";
    }
    return cn(
      baseClasses({ variant, color }),
      variant === "outlined" && "has-checked:ring-0",
    );
  }
</script>

<script lang="ts" generics="T">
  let {
    value,
    children,
    el = $bindable(),
    class: className,
    ...restProps
  }: ToggleButtonProps<T> = $props();

  const ctx = getButtonGroupContext();
</script>

<label
  class={cn(
    "relative inline-flex min-w-12 cursor-pointer items-center justify-center font-medium text-nowrap select-none not-has-disabled:m3-hover-layer has-disabled:cursor-not-allowed has-disabled:opacity-38",
    SIZES[ctx.size],
    OUTER_CORNERS[ctx.shape],
    CORNERS,
    SIDES[ctx.orientation],
    MORPH,
    unchosen(ctx.variant, ctx.color),
    CHOSEN[ctx.color],
    className,
  )}
>
  <input
    bind:this={el}
    type="radio"
    name={ctx.name}
    value={String(value)}
    checked={ctx.value === value}
    class="absolute inset-0 cursor-[inherit] appearance-none rounded-[inherit] focus-visible:z-10 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-m3-secondary"
    {...mergeProps(restProps, { onchange: () => ctx.select(value) })}
  />
  {@render children()}
</label>
