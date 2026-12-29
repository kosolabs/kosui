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
  import { pageItems, type PageItem } from "./page-items.js";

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
    xs: "h-8 min-w-8 px-1 text-xs",
    sm: "h-10 min-w-10 px-1.5 text-sm",
    md: "h-12 min-w-12 px-2 text-base",
    lg: "h-14 min-w-14 px-2.5 text-lg",
    xl: "h-16 min-w-16 px-3 text-xl",
  };

  const ICON_SIZES: Record<Size, number> = {
    xs: 20,
    sm: 24,
    md: 24,
    lg: 28,
    xl: 32,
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

  let items = $derived(pageItems(page, count, 3));
  let phoneItems = $derived(pageItems(page, count, 2));
  let slot = $derived(
    cn(
      "inline-flex items-center justify-center tabular-nums select-none",
      SIZES[size],
      baseClasses({ shape }),
    ),
  );
</script>

{#snippet item(to: number, label: string, disabled: boolean, Icon?: LucideIcon)}
  {const current = $derived(!Icon && to === page)}
  {const classes = $derived(
    cn(
      slot,
      "transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-m3-secondary",
      current
        ? CURRENT[color]
        : [
            color !== "inherit" && "text-m3-on-surface",
            "hover:bg-current/10 disabled:cursor-not-allowed disabled:opacity-38 aria-disabled:cursor-not-allowed aria-disabled:opacity-38 disabled:hover:bg-transparent aria-disabled:hover:bg-transparent",
          ],
    ),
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

{#snippet list(items: PageItem[], display: string)}
  <ul class={cn("flex-wrap items-center gap-1", display)}>
    {@render item(page - 1, "Previous page", page <= 1, ChevronLeft)}
    {#each items as to, index (index)}
      {#if to === "ellipsis"}
        <li class={cn(slot, "min-w-0 px-0")}>…</li>
      {:else}
        {@render item(to, `Page ${to}`, false)}
      {/if}
    {/each}
    {@render item(page + 1, "Next page", page >= count, ChevronRight)}
  </ul>
{/snippet}

<nav bind:this={el} aria-label={ariaLabel} {...restProps}>
  {@render list(items, "flex max-sm:hidden")}
  {@render list(phoneItems, "hidden max-sm:flex")}
</nav>
