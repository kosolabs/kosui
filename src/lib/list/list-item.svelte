<script module lang="ts">
  import { cn, type ClassName, type ElementRef } from "#lib/utils.js";
  import type { Snippet } from "svelte";
  import type { HTMLLiAttributes } from "svelte/elements";

  export type ListItemProps = {
    href?: string;
    supporting?: string | Snippet;
    leading?: Snippet;
    trailing?: Snippet;
    children: Snippet;
  } & ElementRef &
    ClassName &
    Omit<HTMLLiAttributes, "class">;
</script>

<script lang="ts">
  let {
    href,
    supporting,
    leading,
    trailing,
    el = $bindable(),
    class: className,
    children,
    ...restProps
  }: ListItemProps = $props();
</script>

<li
  bind:this={el}
  class={cn(
    "flex min-h-14 items-center has-[>a:hover]:bg-m3-on-surface/8",
    className,
  )}
  {...restProps}
>
  <!-- eslint-disable svelte/no-navigation-without-resolve -->
  <svelte:element
    this={href ? "a" : "div"}
    {href}
    class="flex min-w-0 grow items-center gap-4 self-stretch px-4 py-2 focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-m3-secondary"
  >
    {#if leading}
      <span class="flex shrink-0 items-center text-m3-on-surface-variant">
        {@render leading()}
      </span>
    {/if}
    <span class="flex min-w-0 grow flex-col">
      <span class="text-base">{@render children()}</span>
      {#if typeof supporting === "function"}
        <span class="text-sm text-m3-on-surface-variant">
          {@render supporting()}
        </span>
      {:else if supporting}
        <span class="text-sm text-m3-on-surface-variant">{supporting}</span>
      {/if}
    </span>
  </svelte:element>
  <!-- eslint-enable svelte/no-navigation-without-resolve -->
  {#if trailing}
    <span
      class="flex shrink-0 items-center gap-1 pe-4 text-sm text-m3-on-surface-variant"
    >
      {@render trailing()}
    </span>
  {/if}
</li>
