<script module lang="ts">
  import type {
    ColorProp,
    OrientationProp,
    ShapeProp,
    SizeProp,
  } from "#lib/base.js";
  import { setToggleContext } from "#lib/toggle/toggle-context.js";
  import { cn, type ClassName } from "#lib/utils.js";
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  export type ToggleGroupProps<T> = {
    value?: T;
    onChange?: (value: T) => void;
    name?: string;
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
    children,
    el = $bindable(),
    class: className,
    color = "secondary",
    size = "sm",
    shape = "full",
    orientation = "horizontal",
    ...restProps
  }: ToggleGroupProps<T> = $props();

  const id = $props.id();

  setToggleContext({
    get value() {
      return value;
    },
    get name() {
      return name ?? id;
    },
    get color() {
      return color;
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
  class={cn("flex", orientation === "vertical" && "flex-col", className)}
  {...restProps}
>
  {@render children()}
</div>
