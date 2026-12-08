<script module lang="ts">
  import { mergeProps } from "#lib/merge-props.js";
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
  class={cn("flex flex-col py-2 text-m3-on-surface", className)}
  {...mergeProps(restProps, {
    ondragenter: (event: DragEvent & { currentTarget: HTMLElement }) =>
      reorder.over(event),
    ondragover: (event: DragEvent & { currentTarget: HTMLElement }) =>
      reorder.over(event),
    ondrop: (event: DragEvent) => reorder.drop(event),
  })}
>
  {@render children()}
</ul>
{#if onReorder}
  <div role="status" class="sr-only">
    {#key reorder.announcement}{reorder.announcement.text}{/key}
  </div>
{/if}
