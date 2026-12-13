<script module lang="ts">
  import type { Color, Orientation, Shape, Size } from "#lib/base.js";
  import { mergeProps } from "#lib/merge-props.js";
  import { getToggleContext } from "#lib/toggle/toggle-context.js";
  import { cn, type ClassName } from "#lib/utils.js";
  import { Check } from "@lucide/svelte";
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

  const SIZES: Record<Size, string> = {
    xs: "h-8 text-xs [--pad:--spacing(3)] [--gap:--spacing(1.5)]",
    sm: "h-10 text-sm [--pad:--spacing(4)] [--gap:--spacing(2)]",
    md: "h-12 text-base [--pad:--spacing(5)] [--gap:--spacing(2)]",
    lg: "h-14 text-lg [--pad:--spacing(6)] [--gap:--spacing(2.5)]",
    xl: "h-16 text-xl [--pad:--spacing(7)] [--gap:--spacing(3)]",
  };

  // A text-only segment keeps room for the check, so choosing it doesn't
  // change its width. Until it's chosen, its label shifts over to stay
  // centered.
  const CONTENT =
    "pointer-events-none flex items-center gap-(--gap) -translate-x-[calc((18px+var(--gap))/2)] peer-checked:translate-x-0 has-[svg:not(.check)]:translate-x-0 motion-safe:transition-[translate] motion-safe:duration-150 motion-safe:ease-[cubic-bezier(0.2,0,0,1)]";

  const BORDERS: Record<Orientation, string> = {
    horizontal: "border-y border-l last:border-r",
    vertical: "border-x border-t last:border-b",
  };

  const SHAPES: Record<Orientation, Record<Shape, string>> = {
    horizontal: {
      none: "",
      xs: "first:rounded-l-sm last:rounded-r-sm",
      sm: "first:rounded-l-lg last:rounded-r-lg",
      md: "first:rounded-l-xl last:rounded-r-xl",
      lg: "first:rounded-l-2xl last:rounded-r-2xl",
      xl: "first:rounded-l-[1.75rem] last:rounded-r-[1.75rem]",
      full: "first:rounded-l-full last:rounded-r-full",
    },
    vertical: {
      none: "",
      xs: "first:rounded-t-sm last:rounded-b-sm",
      sm: "first:rounded-t-lg last:rounded-b-lg",
      md: "first:rounded-t-xl last:rounded-b-xl",
      lg: "first:rounded-t-2xl last:rounded-b-2xl",
      xl: "first:rounded-t-[1.75rem] last:rounded-b-[1.75rem]",
      full: "first:rounded-t-full last:rounded-b-full",
    },
  };

  const COLORS: Record<Color, string> = {
    primary:
      "border-m3-outline text-m3-on-surface has-checked:bg-m3-primary-container has-checked:text-m3-on-primary-container",
    secondary:
      "border-m3-outline text-m3-on-surface has-checked:bg-m3-secondary-container has-checked:text-m3-on-secondary-container",
    tertiary:
      "border-m3-outline text-m3-on-surface has-checked:bg-m3-tertiary-container has-checked:text-m3-on-tertiary-container",
    error:
      "border-m3-outline text-m3-on-surface has-checked:bg-m3-error-container has-checked:text-m3-on-error-container",
    plain:
      "border-m3-outline text-m3-on-surface has-checked:bg-m3-on-surface/10",
    inherit: "border-current has-checked:bg-current/10",
  };

  const FOCUS: Record<Color, string> = {
    primary: "focus-visible:outline-m3-primary",
    secondary: "focus-visible:outline-m3-secondary",
    tertiary: "focus-visible:outline-m3-tertiary",
    error: "focus-visible:outline-m3-error",
    plain: "focus-visible:outline-current",
    inherit: "focus-visible:outline-current",
  };
</script>

<script lang="ts" generics="T">
  let {
    value,
    children,
    el = $bindable(),
    class: className,
    ...restProps
  }: ToggleButtonProps<T> = $props();

  const ctx = getToggleContext();
</script>

<label
  class={cn(
    "relative inline-flex cursor-pointer items-center justify-center font-medium text-nowrap select-none has-disabled:cursor-not-allowed has-disabled:opacity-38",
    BORDERS[ctx.orientation],
    SIZES[ctx.size],
    "px-(--pad)",
    SHAPES[ctx.orientation][ctx.shape],
    COLORS[ctx.color],
    "not-has-checked:has-[svg:not(.check)]:[&_.check]:hidden has-checked:[&_svg:not(.check)]:hidden",
    className,
  )}
>
  <input
    bind:this={el}
    type="radio"
    name={ctx.name}
    value={String(value)}
    checked={ctx.value === value}
    class={cn(
      "peer absolute -inset-px cursor-[inherit] appearance-none rounded-[inherit] focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2",
      FOCUS[ctx.color],
    )}
    {...mergeProps(restProps, { onchange: () => ctx.select(value) })}
  />
  <span class={CONTENT}>
    <Check class="check size-[18px] shrink-0" aria-hidden="true" />
    {@render children()}
  </span>
</label>

<style>
  span > :global(.check path) {
    stroke-dasharray: 24;
    stroke-dashoffset: -24;
  }

  input:checked + span > :global(.check path) {
    stroke-dashoffset: 0;
  }

  @media (prefers-reduced-motion: no-preference) {
    input:checked + span > :global(.check path) {
      transition: stroke-dashoffset 150ms cubic-bezier(0.2, 0, 0, 1) 50ms;
    }
  }
</style>
