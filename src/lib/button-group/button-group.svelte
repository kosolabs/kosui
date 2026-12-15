<script module lang="ts">
  import {
    defaultColor,
    type ColorProp,
    type OrientationProp,
    type ShapeProp,
    type SizeProp,
  } from "#lib/base.js";
  import {
    setButtonGroupContext,
    type ToggleVariant,
  } from "#lib/button-group/button-group-context.js";
  import { cn, type ClassName } from "#lib/utils.js";
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  export type ButtonGroupProps<T> = {
    value?: T;
    onChange?: (value: T) => void;
    name?: string;
    variant?: ToggleVariant;
    children: Snippet;
    el?: HTMLDivElement;
  } & ClassName &
    ColorProp &
    SizeProp &
    ShapeProp &
    OrientationProp &
    Omit<HTMLAttributes<HTMLDivElement>, "children" | "class">;
</script>

<script lang="ts" generics="T">
  let {
    value = $bindable(),
    onChange,
    name,
    variant = "filled",
    color,
    children,
    el = $bindable(),
    class: className,
    size = "sm",
    shape = "full",
    orientation = "horizontal",
    ...restProps
  }: ButtonGroupProps<T> = $props();

  const id = $props.id();

  setButtonGroupContext({
    get value() {
      return value;
    },
    get name() {
      return name ?? id;
    },
    get variant() {
      return variant;
    },
    get color() {
      return color ?? defaultColor(variant);
    },
    get size() {
      return size;
    },
    get shape() {
      return shape;
    },
    get orientation() {
      return orientation;
    },
    select(selected) {
      value = selected as T;
      onChange?.(selected as T);
    },
  });
</script>

<div
  bind:this={el}
  role="radiogroup"
  aria-orientation={orientation}
  class={cn(
    "flex gap-0.5",
    orientation === "vertical" && "flex-col",
    className,
  )}
  {...restProps}
>
  {@render children()}
</div>
