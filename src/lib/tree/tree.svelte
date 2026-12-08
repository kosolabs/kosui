<script module lang="ts">
  import type { Size, SizeProp } from "#lib/base.js";
  import { cn, type ClassName, type ElementRef } from "#lib/utils.js";
  import { ChevronRight } from "@lucide/svelte";
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import {
    flatten,
    navigate,
    type TreeAccessors,
    type TreeRow,
  } from "./rows.js";

  export type TreeProps<T> = TreeAccessors<T> & {
    items: readonly T[];
    expanded?: ReadonlySet<string>;
    item: Snippet<[T]>;
  } & SizeProp &
    ElementRef &
    ClassName &
    Omit<HTMLAttributes<HTMLUListElement>, "class" | "children">;

  const SIZES: Record<Size, string> = {
    xs: "min-h-7 text-xs",
    sm: "min-h-9 text-sm",
    md: "min-h-11 text-sm",
    lg: "min-h-13 text-base",
    xl: "min-h-15 text-base",
  };
</script>

<script lang="ts" generics="T">
  let {
    items,
    getId,
    getChildren,
    expanded = $bindable(new Set()),
    item: itemSnippet,
    size = "sm",
    el = $bindable(),
    class: className,
    ...restProps
  }: TreeProps<T> = $props();

  const rows = $derived(flatten(items, { getId, getChildren }, expanded));
  let current: string | undefined = $state();
  const tabbable = $derived(rows.find((row) => row.key === current) ?? rows[0]);

  function setExpanded(row: TreeRow<T>, open: boolean) {
    const others = [...expanded].filter((key) => key !== row.key);
    expanded = new Set(open ? [...others, row.key] : others);
  }

  function onkeydown(event: KeyboardEvent, row: TreeRow<T>) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
      return;
    }
    const to = navigate(rows, row, event.key);
    if (!to) return;
    event.preventDefault();
    if ("expand" in to) {
      setExpanded(row, to.expand);
    } else {
      (el?.children[rows.indexOf(to.focus)] as HTMLElement).focus();
    }
  }
</script>

<!-- Rows are flat, with aria-level, as a treegrid's table rows must be -->
<ul
  bind:this={el}
  role="tree"
  class={cn("flex flex-col py-2 text-m3-on-surface", className)}
  {...restProps}
>
  {#each rows as row (row.key)}
    <li
      role="treeitem"
      aria-level={row.level}
      aria-setsize={row.siblings}
      aria-posinset={row.index + 1}
      aria-expanded={row.children.length ? row.expanded : undefined}
      aria-selected={row.key === current}
      tabindex={row === tabbable ? 0 : -1}
      class={cn(
        "flex shrink-0 cursor-default items-center gap-1 rounded-sm pe-3 hover:bg-m3-on-surface/8 focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-m3-secondary aria-selected:bg-m3-secondary-container aria-selected:text-m3-on-secondary-container",
        SIZES[size],
      )}
      style:padding-inline-start="{(row.level - 1) * 1.5 + 0.25}rem"
      onfocus={() => (current = row.key)}
      onkeydown={(event) => onkeydown(event, row)}
      onclick={(event) => {
        if ((event.target as Element).closest("[data-toggle]")) {
          setExpanded(row, !row.expanded);
        }
      }}
    >
      <span
        data-toggle={row.children.length ? "" : undefined}
        class={cn(
          "flex size-6 shrink-0 items-center justify-center text-m3-on-surface-variant",
          !row.children.length && "invisible",
        )}
      >
        <ChevronRight
          size={18}
          class={cn(
            "transition-transform motion-reduce:transition-none",
            row.expanded && "rotate-90",
          )}
        />
      </span>
      {@render itemSnippet(row.item)}
    </li>
  {/each}
</ul>
