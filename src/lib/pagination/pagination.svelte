<script module lang="ts">
  import {
    baseClasses,
    type Color,
    type ColorProp,
    type ShapeProp,
    type Size,
    type SizeProp,
  } from "#lib/base.js";
  import { cn, type ClassName, type ElementRef } from "#lib/utils.js";
  import { ChevronLeft, ChevronRight, type LucideIcon } from "@lucide/svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import { pageItems } from "./page-items.js";

  export type PaginationProps = {
    page?: number;
    count: number;
    href?: (page: number) => string;
  } & ColorProp &
    SizeProp &
    ShapeProp &
    ElementRef &
    ClassName &
    HTMLAttributes<HTMLElement>;

  const SIZES: Record<Size, string> = {
    xs: "h-7 min-w-7 px-1 text-xs",
    sm: "h-9 min-w-9 px-1.5 text-sm",
    md: "h-11 min-w-11 px-2 text-base",
    lg: "h-13 min-w-13 px-2.5 text-lg",
    xl: "h-15 min-w-15 px-3 text-xl",
  };

  const ICON_SIZES: Record<Size, number> = {
    xs: 14,
    sm: 16,
    md: 20,
    lg: 22,
    xl: 24,
  };

  const CURRENT: Record<Color, string> = {
    primary: "bg-m3-primary text-m3-on-primary",
    secondary: "bg-m3-secondary text-m3-on-secondary",
    tertiary: "bg-m3-tertiary text-m3-on-tertiary",
    error: "bg-m3-error text-m3-on-error",
    plain:
      "text-m3-on-surface bg-current/10 shadow-[inset_0_0_0_2px_currentColor]",
    inherit: "bg-current/10 shadow-[inset_0_0_0_2px_currentColor]",
  };
</script>

<script lang="ts">
  let {
    page = $bindable(1),
    count,
    href,
    color = "primary",
    size = "sm",
    shape = "full",
    el = $bindable(),
    "aria-label": ariaLabel = "Pagination",
    ...restProps
  }: PaginationProps = $props();

  let items = $derived(pageItems(page, count));
  let slot = $derived(
    cn(
      "inline-flex items-center justify-center tabular-nums select-none",
      SIZES[size],
      baseClasses({ shape }),
    ),
  );
</script>

{#snippet item(to: number, label: string, disabled: boolean, Icon?: LucideIcon)}
  {@const current = !Icon && to === page}
  {@const classes = cn(
    slot,
    "transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-m3-secondary",
    current
      ? CURRENT[color]
      : [
          color !== "inherit" && "text-m3-on-surface",
          "hover:bg-current/10 disabled:cursor-not-allowed disabled:opacity-38 aria-disabled:cursor-not-allowed aria-disabled:opacity-38 disabled:hover:bg-transparent aria-disabled:hover:bg-transparent",
        ],
  )}
  {#snippet content()}
    {#if Icon}
      <Icon size={ICON_SIZES[size]} />
    {:else}
      {to}
    {/if}
  {/snippet}
  <li>
    {#if href}
      <!-- eslint-disable svelte/no-navigation-without-resolve -->
      <a
        href={disabled ? undefined : href(to)}
        role={disabled ? "link" : undefined}
        aria-disabled={disabled || undefined}
        aria-label={label}
        aria-current={current ? "page" : undefined}
        class={classes}
      >
        {@render content()}
      </a>
      <!-- eslint-enable svelte/no-navigation-without-resolve -->
    {:else}
      <button
        type="button"
        {disabled}
        aria-label={label}
        aria-current={current ? "page" : undefined}
        class={classes}
        onclick={() => (page = to)}
      >
        {@render content()}
      </button>
    {/if}
  </li>
{/snippet}

<nav bind:this={el} aria-label={ariaLabel} {...restProps}>
  <ul class="flex flex-wrap items-center gap-1">
    {@render item(page - 1, "Previous page", page <= 1, ChevronLeft)}
    {#each items as to, index (index)}
      {#if to === "ellipsis"}
        <li class={slot}>…</li>
      {:else}
        {@render item(to, `Page ${to}`, false)}
      {/if}
    {/each}
    {@render item(page + 1, "Next page", page >= count, ChevronRight)}
  </ul>
</nav>
