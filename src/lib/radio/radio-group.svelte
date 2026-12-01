<script module lang="ts">
  import type { ColorProp, SizeProp } from "#lib/base.js";
  import { setRadioContext } from "#lib/radio/radio-context.js";
  import { cn, type ClassName } from "#lib/utils.js";
  import type { Snippet } from "svelte";
  import type { HTMLFieldsetAttributes } from "svelte/elements";

  export type RadioGroupProps<T> = {
    value?: T;
    onChange?: (value: T) => void;
    name?: string;
    children: Snippet;
    el?: HTMLFieldSetElement;
  } & ClassName &
    ColorProp &
    SizeProp &
    Omit<HTMLFieldsetAttributes, "children" | "class">;
</script>

<script lang="ts" generics="T">
  let {
    value = $bindable(),
    onChange,
    name,
    children,
    el = $bindable(),
    class: className,
    color = "primary",
    size = "sm",
    ...restProps
  }: RadioGroupProps<T> = $props();

  const id = $props.id();

  setRadioContext({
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
    select(selected) {
      value = selected as T;
      onChange?.(selected as T);
    },
  });
</script>

<fieldset
  bind:this={el}
  role="radiogroup"
  class={cn("flex flex-col gap-3", className)}
  {...restProps}
>
  {@render children()}
</fieldset>
