<script module lang="ts">
  import { Badge } from "#lib/badge/index.js";
  import { cn, type ClassName, type ElementRef } from "#lib/utils.js";
  import type { LucideIcon } from "@lucide/svelte";
  import type { Snippet } from "svelte";
  import type { HTMLAnchorAttributes } from "svelte/elements";

  export type NavBarItemProps = {
    href: string;
    icon: LucideIcon;
    current?: boolean;
    badge?: string | Snippet;
    children: Snippet;
  } & ElementRef &
    ClassName &
    Omit<HTMLAnchorAttributes, "href" | "class">;
</script>

<script lang="ts">
  let {
    href,
    icon: Icon,
    current = false,
    badge,
    el = $bindable(),
    class: className,
    children,
    ...restProps
  }: NavBarItemProps = $props();
</script>

<!-- eslint-disable svelte/no-navigation-without-resolve -->
<a
  bind:this={el}
  {href}
  aria-current={current ? "page" : undefined}
  class={cn(
    "group flex min-w-0 flex-col items-center justify-center gap-1 py-1 text-xs font-medium outline-none aria-[current=page]:text-m3-on-surface",
    className,
  )}
  {...restProps}
>
  <span
    class="relative isolate flex h-8 w-14 items-center justify-center rounded-full group-focus-visible:outline-3 group-focus-visible:outline-offset-2 group-focus-visible:outline-m3-secondary group-aria-[current=page]:text-m3-on-secondary-container before:absolute before:inset-0 before:-z-10 before:scale-x-50 before:rounded-full before:bg-m3-secondary-container before:opacity-0 group-aria-[current=page]:before:scale-x-100 group-aria-[current=page]:before:opacity-100 after:absolute after:inset-0 after:rounded-full group-hover:after:bg-m3-on-surface/8 motion-safe:before:transition-[opacity,scale] motion-safe:before:duration-200 motion-safe:before:ease-out"
  >
    {#if badge}
      <Badge content={badge}><Icon class="size-6" /></Badge>
    {:else}
      <Icon class="size-6" />
    {/if}
  </span>
  <span class="max-w-full truncate">{@render children()}</span>
</a>
<!-- eslint-enable svelte/no-navigation-without-resolve -->
