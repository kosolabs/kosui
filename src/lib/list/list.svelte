<script module lang="ts">
  import { cn, type ClassName, type ElementRef } from "#lib/utils.js";
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import {
    Reorder,
    setReorder,
    type ListHandle,
    type OnReorder,
  } from "./reorder.svelte.js";

  export type ListProps = {
    onReorder?: OnReorder;
    handle?: ListHandle;
    children: Snippet;
  } & ElementRef &
    ClassName &
    Omit<HTMLAttributes<HTMLUListElement>, "class">;
</script>

<script lang="ts">
  let {
    onReorder,
    handle = "trailing",
    el = $bindable(),
    class: className,
    children,
    ...restProps
  }: ListProps = $props();

  const reorder = setReorder(new Reorder(() => ({ onReorder, handle })));
</script>

<!-- Safari drops the list role from a list without bullets unless it's explicit -->
<ul
  bind:this={el}
  role="list"
  class={cn(
    "flex flex-col py-2 text-m3-on-surface",
    reorder.dragging && "select-none",
    className,
  )}
  {...restProps}
>
  {@render children()}
</ul>
{#if onReorder}
  <div role="status" class="sr-only">
    {#key reorder.announcement}{reorder.announcement.text}{/key}
  </div>
{/if}
