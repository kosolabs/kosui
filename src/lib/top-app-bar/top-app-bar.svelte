<script module lang="ts">
  import { cn, type ClassName, type ElementRef } from "#lib/utils.js";
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  export type TopAppBarProps = {
    leading?: Snippet;
    trailing?: Snippet;
    children: Snippet;
  } & ElementRef &
    ClassName &
    Omit<HTMLAttributes<HTMLElement>, "class">;
</script>

<script lang="ts">
  let {
    leading,
    trailing,
    el = $bindable(),
    class: className,
    children,
    ...restProps
  }: TopAppBarProps = $props();
</script>

<header
  bind:this={el}
  class={cn(
    "sticky top-0 z-10 box-content flex h-16 shrink-0 items-center gap-1 bg-m3-surface px-2 pt-[env(safe-area-inset-top)] pr-[calc(0.5rem+env(safe-area-inset-right))] pl-[calc(0.5rem+env(safe-area-inset-left))] text-m3-on-surface",
    "[animation-duration:auto] [animation-fill-mode:both] [animation-range:0_1rem] [animation-timeline:scroll()] [animation-timing-function:linear] supports-[animation-timeline:scroll()]:[animation-name:m3-scrolled-under]",
    className,
  )}
  {...restProps}
>
  {#if leading}
    <div class="flex shrink-0 items-center">{@render leading()}</div>
  {/if}
  <!-- The padding keeps a linked title's focus ring inside the truncating box -->
  <div class="min-w-0 grow truncate p-2 text-[1.375rem] leading-7">
    {@render children()}
  </div>
  {#if trailing}
    <div class="flex shrink-0 items-center gap-1">{@render trailing()}</div>
  {/if}
</header>

<style>
  @keyframes -global-m3-scrolled-under {
    to {
      background-color: var(--md-sys-color-surface-container);
    }
  }
</style>
