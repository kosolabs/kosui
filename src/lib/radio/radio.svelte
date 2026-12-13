<script module lang="ts">
  import type { Color, Size } from "#lib/base.js";
  import { mergeProps } from "#lib/merge-props.js";
  import { getRadioContext } from "#lib/radio/radio-context.js";
  import { cn, type ClassName } from "#lib/utils.js";
  import type { HTMLInputAttributes } from "svelte/elements";

  export type RadioProps<T> = {
    value: T;
    el?: HTMLInputElement;
  } & ClassName &
    Omit<HTMLInputAttributes, "value" | "type" | "name" | "checked" | "class">;

  const SIZES: Record<Size, string> = {
    xs: "size-4",
    sm: "size-5",
    md: "size-5.5",
    lg: "size-6.5",
    xl: "size-7.5",
  };

  const COLORS: Record<Color, string> = {
    primary: "text-m3-primary",
    secondary: "text-m3-secondary",
    tertiary: "text-m3-tertiary",
    error: "text-m3-error ring-current",
    plain: "text-m3-on-surface",
    inherit: "ring-current",
  };
</script>

<script lang="ts" generics="T">
  let {
    value,
    el = $bindable(),
    class: className,
    ...restProps
  }: RadioProps<T> = $props();

  const ctx = getRadioContext();
</script>

<input
  bind:this={el}
  type="radio"
  name={ctx.name}
  value={String(value)}
  checked={ctx.value === value}
  class={cn(
    "relative inline-block shrink-0 cursor-pointer appearance-none rounded-full align-middle ring-2 ring-m3-on-surface-variant ring-inset before:absolute before:inset-1/4 before:scale-0 before:rounded-full before:bg-current checked:ring-current checked:before:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current disabled:cursor-not-allowed disabled:opacity-38 motion-safe:checked:before:transition-transform motion-safe:checked:before:duration-300 motion-safe:checked:before:ease-out",
    COLORS[ctx.color],
    SIZES[ctx.size],
    className,
  )}
  {...mergeProps(restProps, { onchange: () => ctx.select(value) })}
/>
