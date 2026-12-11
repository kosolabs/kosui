<script module lang="ts">
  import type { Size, SizeProp } from "#lib/base.js";
  import { cn, type ClassName, type ElementRef } from "#lib/utils.js";
  import type { Snippet } from "svelte";
  import type { HTMLTableAttributes } from "svelte/elements";

  export type TableProps = {
    children: Snippet;
  } & SizeProp &
    ElementRef &
    ClassName &
    Omit<HTMLTableAttributes, "class">;

  const SIZES: Record<Size, string> = {
    xs: "text-xs [:where(&)_:is(td,th)]:h-8 [:where(&)_:is(td,th)]:px-2",
    sm: "text-sm [:where(&)_:is(td,th)]:h-10 [:where(&)_:is(td,th)]:px-3",
    md: "text-sm [:where(&)_:is(td,th)]:h-12 [:where(&)_:is(td,th)]:px-4",
    lg: "text-sm [:where(&)_:is(td,th)]:h-14 [:where(&)_:is(td,th)]:px-4",
    xl: "text-base [:where(&)_:is(td,th)]:h-16 [:where(&)_:is(td,th)]:px-4",
  };
</script>

<script lang="ts">
  let {
    size = "lg",
    el = $bindable(),
    class: className,
    children,
    ...restProps
  }: TableProps = $props();
</script>

<table
  bind:this={el}
  class={cn(
    "border-separate border-spacing-0 overflow-hidden rounded-sm border text-start text-m3-on-surface",
    "[:where(&)_:is(td,th)]:border-b [:where(&)_:is(td,th)]:text-start [:where(&)>:last-child>tr:last-child>*]:border-b-0",
    "[:where(&)_th]:font-medium [:where(&)_thead_th]:text-m3-on-surface-variant",
    "[:where(&)_tbody_tr:hover]:bg-m3-on-surface/8",
    "[:where(&)_caption]:pb-2 [:where(&)_caption]:text-start [:where(&)_caption]:font-medium",
    SIZES[size],
    className,
  )}
  {...restProps}
>
  {@render children()}
</table>
