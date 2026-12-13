<script module lang="ts">
  import type { Color, Size } from "#lib/base.js";
  import { mergeProps } from "#lib/merge-props.js";
  import { getTabsContext } from "#lib/tabs/tabs-context.js";
  import { cn, type ClassName } from "#lib/utils.js";
  import type { Snippet } from "svelte";
  import type { HTMLButtonAttributes } from "svelte/elements";

  export type TabProps<T> = {
    value: T;
    children: Snippet;
    el?: HTMLButtonElement;
  } & ClassName &
    Omit<HTMLButtonAttributes, "value" | "type" | "children" | "class">;

  const SIZES: Record<Size, string> = {
    xs: "h-8 px-3 text-xs",
    sm: "h-10 px-4 text-sm",
    md: "h-12 px-4 text-sm",
    lg: "h-14 px-5 text-base",
    xl: "h-16 px-6 text-lg",
  };

  const LABELS: Record<Color, string> = {
    primary: "aria-selected:text-m3-primary",
    secondary: "aria-selected:text-m3-secondary",
    tertiary: "aria-selected:text-m3-tertiary",
    error: "aria-selected:text-m3-error",
    plain: "aria-selected:text-m3-on-surface",
    inherit: "text-current/70 aria-selected:text-inherit",
  };

  const INDICATORS: Record<Color, string> = {
    primary: "bg-m3-primary",
    secondary: "bg-m3-secondary",
    tertiary: "bg-m3-tertiary",
    error: "bg-m3-error",
    plain: "bg-m3-on-surface",
    inherit: "bg-current",
  };
</script>

<script lang="ts" generics="T">
  let {
    value,
    children,
    el = $bindable(),
    class: className,
    ...restProps
  }: TabProps<T> = $props();

  const ctx = getTabsContext();
  const selected = $derived(ctx.value === value);
  const primary = $derived(ctx.level === "primary");
  const { leave, arrive } = ctx.indicator;
</script>

<button
  bind:this={el}
  type="button"
  role="tab"
  id={ctx.tabId(value)}
  aria-selected={selected}
  aria-controls={ctx.panelId(value)}
  tabindex={selected ? 0 : -1}
  class={cn(
    "relative flex flex-1 shrink-0 cursor-pointer justify-center font-medium whitespace-nowrap text-m3-on-surface-variant select-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-current enabled:hover:bg-current/8 disabled:cursor-not-allowed disabled:opacity-38",
    SIZES[ctx.size],
    primary || ctx.color === "inherit"
      ? LABELS[ctx.color]
      : "aria-selected:text-m3-on-surface",
    className,
  )}
  {...mergeProps(restProps, { onclick: () => ctx.select(value) })}
>
  <span class={cn("flex items-center gap-2", primary && "relative")}>
    {@render children()}
    {#if selected}
      <span
        class={cn(
          "indicator absolute inset-x-0 bottom-0",
          primary ? "h-[3px] rounded-t-full" : "h-0.5",
          INDICATORS[ctx.color],
        )}
        in:arrive
        out:leave
      ></span>
    {/if}
  </span>
</button>
