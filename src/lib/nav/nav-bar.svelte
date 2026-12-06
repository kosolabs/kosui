<script module lang="ts">
  import type { OrientationProp } from "#lib/base.js";
  import { cn, type ClassName, type ElementRef } from "#lib/utils.js";
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  export type NavBarProps = {
    children: Snippet;
  } & OrientationProp &
    ElementRef &
    ClassName &
    Omit<HTMLAttributes<HTMLElement>, "class">;
</script>

<script lang="ts">
  let {
    orientation = "horizontal",
    el = $bindable(),
    class: className,
    children,
    ...restProps
  }: NavBarProps = $props();
</script>

<nav
  bind:this={el}
  class={cn(
    "flex text-m3-on-surface-variant",
    orientation === "horizontal" &&
      "min-h-20 items-stretch justify-around bg-m3-surface-container pb-[env(safe-area-inset-bottom)] [&>a]:flex-1",
    orientation === "vertical" &&
      "w-20 shrink-0 flex-col items-center gap-3 overflow-y-auto bg-m3-surface py-4",
    className,
  )}
  {...restProps}
>
  {@render children()}
</nav>
