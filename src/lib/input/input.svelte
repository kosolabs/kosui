<script lang="ts" module>
  import type { ColorProp, ShapeProp, SizeProp } from "#lib/base.js";
  import {
    FIELD_SIZES,
    fieldClasses,
    type InputVariant,
  } from "#lib/input/field.js";
  import { cn, type ClassName } from "#lib/utils.js";
  import type { HTMLInputAttributes } from "svelte/elements";

  export type InputProps = {
    variant?: InputVariant;
    el?: HTMLInputElement;
  } & ClassName &
    ColorProp &
    SizeProp &
    ShapeProp &
    Omit<HTMLInputAttributes, "size" | "class">;
</script>

<script lang="ts">
  let {
    value = $bindable(),
    el = $bindable(),
    class: className,
    variant = "outlined",
    color = "primary",
    size = "md",
    shape = "xs",
    ...restProps
  }: InputProps = $props();
</script>

<input
  bind:value
  bind:this={el}
  class={cn(
    fieldClasses({ variant, color, shape }),
    FIELD_SIZES[size],
    className,
  )}
  {...restProps}
/>
