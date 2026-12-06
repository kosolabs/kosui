<script module lang="ts">
  import { cn, type ClassName, type ElementRef } from "#lib/utils.js";
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  export type ListProps = {
    children: Snippet;
  } & ElementRef &
    ClassName &
    Omit<HTMLAttributes<HTMLUListElement>, "class">;
</script>

<script lang="ts">
  let {
    el = $bindable(),
    class: className,
    children,
    ...restProps
  }: ListProps = $props();
</script>

<!-- Safari drops the list role from a list without bullets unless it's explicit -->
<ul
  bind:this={el}
  role="list"
  class={cn("flex flex-col py-2 text-m3-on-surface", className)}
  {...restProps}
>
  {@render children()}
</ul>
