<script lang="ts" module>
  import type { Size, SizeProp } from "#lib/base.js";
  import { cn, type ClassName } from "#lib/utils.js";
  import { ChevronDown } from "@lucide/svelte";
  import type { Snippet } from "svelte";
  import type { HTMLDetailsAttributes } from "svelte/elements";

  export type DisclosureProps = {
    open?: boolean;
    summary: Snippet;
    children: Snippet;
    el?: HTMLDetailsElement;
  } & ClassName &
    SizeProp &
    Omit<HTMLDetailsAttributes, "open" | "children" | "class">;

  const SIZES: Record<Size, string> = {
    xs: "[--inset:--spacing(3)] [&>summary]:min-h-8 [&>summary]:py-1 [&>summary]:text-xs",
    sm: "[--inset:--spacing(4)] [&>summary]:min-h-10 [&>summary]:py-1.5 [&>summary]:text-sm",
    md: "[--inset:--spacing(4)] [&>summary]:min-h-12 [&>summary]:py-1.5 [&>summary]:text-sm",
    lg: "[--inset:--spacing(5)] [&>summary]:min-h-14 [&>summary]:py-1.5 [&>summary]:text-base",
    xl: "[--inset:--spacing(6)] [&>summary]:min-h-16 [&>summary]:py-1.5 [&>summary]:text-lg",
  };
</script>

<script lang="ts">
  let {
    open = $bindable(false),
    summary,
    children,
    el = $bindable(),
    class: className,
    size = "md",
    ...restProps
  }: DisclosureProps = $props();
</script>

<details
  bind:this={el}
  bind:open
  class={cn(SIZES[size], className)}
  {...restProps}
>
  <summary
    class="flex cursor-pointer list-none items-center gap-4 px-(--inset) font-medium select-none hover:bg-m3-on-surface/8 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-current [&::-webkit-details-marker]:hidden"
  >
    <span class="flex flex-1 items-center gap-2">
      {@render summary()}
    </span>
    <ChevronDown
      aria-hidden="true"
      class="size-[1.5em] shrink-0 text-m3-on-surface-variant motion-safe:transition-transform"
    />
  </summary>
  <div class="px-(--inset) pt-1 pb-4">
    {@render children()}
  </div>
</details>

<style>
  details {
    interpolate-size: allow-keywords;
  }

  details[open] > summary > :global(svg) {
    rotate: 180deg;
  }

  details::details-content {
    block-size: 0;
    overflow-y: clip;
  }

  details[open]::details-content {
    block-size: auto;
  }

  @media (prefers-reduced-motion: no-preference) {
    details::details-content {
      transition:
        block-size 200ms,
        content-visibility 200ms allow-discrete;
    }
  }
</style>
