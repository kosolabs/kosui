<script module lang="ts">
  import type { Size, SizeProp } from "#lib/base.js";
  import { mergeProps } from "#lib/merge-props.js";
  import { cn, type ClassName, type ElementRef } from "#lib/utils.js";
  import { ChevronRight } from "@lucide/svelte";
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import { TreeMoves, type OnTreeMove } from "./moves.svelte.js";
  import {
    flatten,
    navigate,
    type TreeAccessors,
    type TreeMove,
    type TreeRow,
  } from "./rows.js";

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
    xs: "min-h-7 text-xs",
    sm: "min-h-9 text-sm",
    md: "min-h-11 text-sm",
    lg: "min-h-13 text-base",
    xl: "min-h-15 text-base",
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

  const rows = $derived(flatten(items, { getId, getChildren }, expanded));
  let current: string | undefined = $state();
  const tabbable = $derived(rows.find((row) => row.key === current) ?? rows[0]);

  const moves = new TreeMoves(() => ({
    items,
    getId,
    getChildren,
    rows,
    expanded,
    onMove,
    onCopy,
    canDrop,
    elements: () => [...(el?.children ?? [])] as HTMLElement[],
    levelAt: (x) => {
      const rem = parseFloat(
        getComputedStyle(document.documentElement).fontSize,
      );
      const start = (el?.getBoundingClientRect().left ?? 0) + START_REM * rem;
      return Math.floor((x - start) / (INDENT_REM * rem)) + 1;
    },
    setExpanded: (keys) => (expanded = new Set(keys)),
    focus,
  }));

  function setExpanded(row: TreeRow<T>, open: boolean) {
    const others = [...expanded].filter((key) => key !== row.key);
    expanded = new Set(open ? [...others, row.key] : others);
  }

  function focus(key: string) {
    const index = rows.findIndex((row) => row.key === key);
    (el?.children[index] as HTMLElement | undefined)?.focus();
  }

  function dropsInto(index: number) {
    const target = moves.target;
    return !!target && "into" in target && target.into === index;
  }

  function dropLine(index: number) {
    const target = moves.target;
    if (!target || "into" in target) return undefined;
    const start = indent(target.level);
    if (target.gap === index) return { side: "before", start };
    const last = index === rows.length - 1;
    if (last && target.gap === rows.length) return { side: "after", start };
  }

  function onkeydown(event: KeyboardEvent, row: TreeRow<T>) {
    if (moves.keydown(event, row)) return;
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
      return;
    }
    const to = navigate(rows, row, event.key);
    if (!to) return;
    event.preventDefault();
    if ("expand" in to) setExpanded(row, to.expand);
    else focus(to.focus.key);
  }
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
  {#each rows as row, index (row.key)}
    {@const line = dropLine(index)}
    <li
      role="treeitem"
      aria-level={row.level}
      aria-setsize={row.siblings}
      aria-posinset={row.index + 1}
      aria-expanded={row.children.length ? row.expanded : undefined}
      aria-selected={row.key === current}
      tabindex={row === tabbable ? 0 : -1}
      draggable={moves.enabled ? "true" : undefined}
      class={cn(
        "relative flex shrink-0 cursor-default items-center gap-1 rounded-sm pe-3 hover:bg-m3-on-surface/8 focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-m3-secondary aria-selected:bg-m3-secondary-container aria-selected:text-m3-on-secondary-container",
        SIZES[size],
        moves.isMoving(row) && "opacity-50",
        dropsInto(index) && "outline-2 -outline-offset-2 outline-m3-primary",
        line &&
          "before:pointer-events-none before:absolute before:start-(--drop-start) before:end-0 before:h-0.5 before:rounded-full before:bg-m3-primary",
        line?.side === "before" ? "before:-top-px" : "before:-bottom-px",
      )}
      style:padding-inline-start={indent(row.level)}
      style:--drop-start={line?.start}
      onfocus={() => (current = row.key)}
      onkeydown={(event) => onkeydown(event, row)}
      ondragstart={(event) =>
        moves.start(event, row, event.currentTarget.textContent?.trim() ?? "")}
      ondragend={() => moves.end()}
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
{#if onMove}
  <div role="status" class="sr-only">
    {#key moves.announcement}{moves.announcement.text}{/key}
  </div>
{/if}
