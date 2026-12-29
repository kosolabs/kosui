<script module lang="ts">
  import type { Size, SizeProp } from "#lib/base.js";
  import { mergeProps } from "#lib/merge-props.js";
  import { cn, type ClassName, type ElementRef } from "#lib/utils.js";
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import type { OnTreeMove } from "./moves.svelte.js";
  import type { TreeAccessors, TreeMove } from "./rows.js";
  import {
    DROP_INTO,
    DROP_LINE,
    DROP_LINE_SIDES,
    TreeState,
  } from "./state.svelte.js";
  import Toggle from "./toggle.svelte";

  export type TreeProps<T> = TreeAccessors<T> & {
    items: readonly T[];
    expanded?: ReadonlySet<string>;
    onMove?: OnTreeMove<T>;
    onCopy?: OnTreeMove<T>;
    canDrop?: (move: TreeMove<T>) => boolean;
    item: Snippet<[T]>;
  } & SizeProp &
    ElementRef &
    ClassName &
    Omit<HTMLAttributes<HTMLUListElement>, "class" | "children">;

  const SIZES: Record<Size, string> = {
    xs: "min-h-8 text-xs",
    sm: "min-h-10 text-sm",
    md: "min-h-12 text-sm",
    lg: "min-h-14 text-base",
    xl: "min-h-16 text-base",
  };

  const INDENT_REM = 1.5;
  const START_REM = 0.25;

  function indent(level: number) {
    return `${(level - 1) * INDENT_REM + START_REM}rem`;
  }
</script>

<script lang="ts" generics="T">
  let {
    items,
    getId,
    getChildren,
    expanded = $bindable(new Set()),
    onMove,
    onCopy,
    canDrop,
    item: itemSnippet,
    size = "sm",
    el = $bindable(),
    class: className,
    ...restProps
  }: TreeProps<T> = $props();

  const tree = new TreeState(() => ({
    items,
    getId,
    getChildren,
    expanded,
    onMove,
    onCopy,
    canDrop,
    elements: () => [...(el?.children ?? [])] as HTMLElement[],
    label: (element) => element.textContent?.trim() ?? "",
    levelAt: (x) => {
      const rem = parseFloat(
        getComputedStyle(document.documentElement).fontSize,
      );
      const start = (el?.getBoundingClientRect().left ?? 0) + START_REM * rem;
      return Math.floor((x - start) / (INDENT_REM * rem)) + 1;
    },
    setExpanded: (keys) => (expanded = new Set(keys)),
  }));
  const moves = tree.moves;
</script>

<!-- Rows are flat, with aria-level, as a treegrid's table rows must be -->
<ul
  bind:this={el}
  role="tree"
  class={cn("flex flex-col py-2 text-m3-on-surface", className)}
  {...mergeProps(restProps, {
    ondragenter: (event: DragEvent) => moves.over(event),
    ondragover: (event: DragEvent) => moves.over(event),
    ondragleave: (event: DragEvent & { currentTarget: HTMLElement }) =>
      moves.leave(event),
    ondrop: (event: DragEvent) => moves.drop(event),
  })}
>
  {#each tree.rows as row, index (row.key)}
    {const line = $derived(tree.dropLine(index))}
    <li
      role="treeitem"
      aria-level={row.level}
      aria-setsize={row.siblings}
      aria-posinset={row.index + 1}
      aria-expanded={row.children.length ? row.expanded : undefined}
      aria-selected={row.key === tree.current}
      tabindex={row === tree.tabbable ? 0 : -1}
      draggable={moves.enabled ? "true" : undefined}
      class={cn(
        "relative flex shrink-0 cursor-default items-center gap-1 rounded-sm pe-3 hover:bg-m3-on-surface/8 focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-m3-secondary aria-selected:bg-m3-secondary-container aria-selected:text-m3-on-secondary-container",
        SIZES[size],
        moves.isMoving(row) && "opacity-50",
        tree.dropsInto(index) && DROP_INTO,
        line && [DROP_LINE, DROP_LINE_SIDES[line.side], "before:end-0"],
      )}
      style:padding-inline-start={indent(row.level)}
      style:--drop-start={line && indent(line.level)}
      onfocus={() => (tree.current = row.key)}
      onkeydown={(event) => tree.keydown(event, row)}
      onclick={(event) => tree.click(event, row)}
      ondragstart={(event) => moves.start(event, row)}
      ondragend={() => moves.end()}
    >
      <Toggle open={row.expanded} leaf={!row.children.length} />
      {@render itemSnippet(row.item)}
    </li>
  {/each}
</ul>
{#if onMove}
  <div role="status" class="sr-only">
    {#key moves.announcement}{moves.announcement.text}{/key}
  </div>
{/if}
