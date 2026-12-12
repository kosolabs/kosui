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

  // A text-only segment keeps room for the check, split between its two
  // sides, so choosing it doesn't change its width.
  const PADDING =
    "gap-(--gap) px-[calc(var(--pad)+(18px+var(--gap))/2)] has-checked:px-(--pad) has-[svg:not(.check)]:px-(--pad)";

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
    "relative inline-flex cursor-pointer items-center justify-center font-medium select-none has-disabled:cursor-not-allowed has-disabled:opacity-38",
    BORDERS[ctx.orientation],
    SIZES[ctx.size],
    PADDING,
    SHAPES[ctx.orientation][ctx.shape],
    COLORS[ctx.color],
    "has-checked:[&>.check]:block has-checked:[&>svg:not(.check)]:hidden",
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
      "absolute -inset-px cursor-[inherit] appearance-none rounded-[inherit] focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2",
      FOCUS[ctx.color],
    )}
    {...mergeProps(restProps, { onchange: () => ctx.select(value) })}
  />
  <Check class="check hidden size-[18px] shrink-0" aria-hidden="true" />
  {@render children()}
</label>
