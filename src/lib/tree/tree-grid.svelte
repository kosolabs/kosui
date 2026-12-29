<script module lang="ts">
  import type { SizeProp } from "#lib/base.js";
  import { mergeProps } from "#lib/merge-props.js";
  import { Table } from "#lib/table/index.js";
  import { cn, type ClassName, type ElementRef } from "#lib/utils.js";
  import type { Snippet } from "svelte";
  import type { HTMLTableAttributes } from "svelte/elements";
  import type { OnTreeMove } from "./moves.svelte.js";
  import type { TreeAccessors, TreeMove, TreeRow } from "./rows.js";
  import {
    DROP_INTO,
    DROP_LINE,
    DROP_LINE_SIDES,
    TreeState,
  } from "./state.svelte.js";
  import Toggle from "./toggle.svelte";

  export type TreeGridProps<T> = TreeAccessors<T> & {
    items: readonly T[];
    expanded?: ReadonlySet<string>;
    onMove?: OnTreeMove<T>;
    onCopy?: OnTreeMove<T>;
    canDrop?: (move: TreeMove<T>) => boolean;
    head?: Snippet;
    item: Snippet<[T]>;
    cells?: Snippet<[T]>;
  } & SizeProp &
    ElementRef &
    ClassName &
    Omit<HTMLTableAttributes, "class" | "children">;

  const INDENT_REM = 1.5;

  function indent(level: number) {
    return `${(level - 1) * INDENT_REM}rem`;
  }

  /** Where the first column's content starts, past the cell's padding. */
  function contentStart(row: HTMLTableRowElement) {
    const cell = row.cells[0];
    const padding = parseFloat(getComputedStyle(cell).paddingInlineStart);
    return cell.getBoundingClientRect().left + padding;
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
    head,
    item: itemSnippet,
    cells,
    size = "md",
    el = $bindable(),
    class: className,
    ...restProps
  }: TreeGridProps<T> = $props();

  let body: HTMLTableSectionElement | undefined = $state();

  const tree = new TreeState(() => ({
    items,
    getId,
    getChildren,
    expanded,
    onMove,
    onCopy,
    canDrop,
    elements: () => [...(body?.rows ?? [])],
    label: (row) =>
      (row as HTMLTableRowElement).cells[0].textContent?.trim() ?? "",
    levelAt: (x) => {
      const first = body?.rows[0];
      const start = first ? contentStart(first) : 0;
      const rem = parseFloat(
        getComputedStyle(document.documentElement).fontSize,
      );
      return Math.floor((x - start) / (INDENT_REM * rem)) + 1;
    },
    setExpanded: (keys) => (expanded = new Set(keys)),
  }));
  const moves = tree.moves;

  /**
   * Places a drop line in a row's first cell, since a row can't hold one,
   * from the level's indent to the end of the row.
   */
  function lineBox(row: HTMLTableRowElement | undefined, level: number) {
    if (!row) return {};
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
    const { left, width } = row.getBoundingClientRect();
    const start = contentStart(row) - left + (level - 1) * INDENT_REM * rem;
    return { start: `${start}px`, width: `${width - start}px` };
  }

  function ondragstart(
    event: DragEvent & { currentTarget: HTMLElement },
    row: TreeRow<T>,
  ) {
    const tr = event.currentTarget.parentElement!;
    const rect = tr.getBoundingClientRect();
    event.dataTransfer?.setDragImage(
      tr,
      event.clientX - rect.left,
      event.clientY - rect.top,
    );
    moves.start(event, row);
  }
</script>

<Table
  bind:el
  role="treegrid"
  {size}
  class={className}
  {...mergeProps(restProps, {
    ondragenter: (event: DragEvent) => moves.over(event),
    ondragover: (event: DragEvent) => moves.over(event),
    ondragleave: (event: DragEvent & { currentTarget: HTMLElement }) =>
      moves.leave(event),
    ondrop: (event: DragEvent) => moves.drop(event),
  })}
>
  {#if head}
    <thead><tr>{@render head()}</tr></thead>
  {/if}
  <tbody bind:this={body}>
    {#each tree.rows as row, index (row.key)}
      {const line = $derived(tree.dropLine(index))}
      {const box = $derived(line ? lineBox(body?.rows[index], line.level) : {})}
      <tr
        aria-level={row.level}
        aria-setsize={row.siblings}
        aria-posinset={row.index + 1}
        aria-expanded={row.children.length ? row.expanded : undefined}
        aria-selected={row.key === tree.current}
        tabindex={row === tree.tabbable ? 0 : -1}
        class={cn(
          "relative cursor-default focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-m3-secondary aria-selected:bg-m3-secondary-container aria-selected:text-m3-on-secondary-container",
          moves.isMoving(row) && "opacity-50",
          tree.dropsInto(index) && DROP_INTO,
        )}
        onfocusin={() => (tree.current = row.key)}
        onkeydown={(event) => tree.keydown(event, row)}
        onclick={(event) => tree.click(event, row)}
      >
        <td
          class={cn(
            "relative",
            line && [
              DROP_LINE,
              DROP_LINE_SIDES[line.side],
              "before:w-(--drop-width)",
            ],
          )}
          style:--drop-start={box.start}
          style:--drop-width={box.width}
          draggable={moves.enabled ? "true" : undefined}
          ondragstart={(event) => ondragstart(event, row)}
          ondragend={() => moves.end()}
        >
          <div
            class="flex items-center gap-1"
            style:padding-inline-start={indent(row.level)}
          >
            <Toggle open={row.expanded} leaf={!row.children.length} />
            {@render itemSnippet(row.item)}
          </div>
        </td>
        {@render cells?.(row.item)}
      </tr>
    {/each}
  </tbody>
</Table>
{#if onMove}
  <div role="status" class="sr-only">
    {#key moves.announcement}{moves.announcement.text}{/key}
  </div>
{/if}
