import { TreeMoves, type TreeMovesProps } from "./moves.svelte.js";
import { flatten, navigate, type TreeRow } from "./rows.js";

export type TreeStateProps<T> = Omit<TreeMovesProps<T>, "rows" | "focus">;

export const DROP_LINE =
  "before:pointer-events-none before:absolute before:start-(--drop-start) before:h-0.5 before:rounded-full before:bg-m3-primary";
export const DROP_LINE_SIDES = {
  before: "before:-top-px",
  after: "before:-bottom-px",
};
export const DROP_INTO = "outline-2 -outline-offset-2 outline-m3-primary";

/** What Tree and TreeGrid share: their rows, focus, keys and moves. */
export class TreeState<T> {
  #props: () => TreeStateProps<T>;
  rows = $derived.by(() => {
    const { items, getId, getChildren, expanded } = this.#props();
    return flatten(items, { getId, getChildren }, expanded);
  });
  /** The key of the selected row, which has focus or last had it. */
  current: string | undefined = $state();
  tabbable = $derived(
    this.rows.find((row) => row.key === this.current) ?? this.rows[0],
  );
  moves: TreeMoves<T>;

  constructor(props: () => TreeStateProps<T>) {
    this.#props = props;
    this.moves = new TreeMoves(() => ({
      ...this.#props(),
      rows: this.rows,
      focus: (key) => this.focus(key),
    }));
  }

  toggle(row: TreeRow<T>, open = !row.expanded) {
    const { expanded, setExpanded } = this.#props();
    const others = [...expanded].filter((key) => key !== row.key);
    setExpanded(open ? [...others, row.key] : others);
  }

  /** Opens or closes a row when its chevron is clicked. */
  click(event: MouseEvent, row: TreeRow<T>) {
    if ((event.target as Element).closest("[data-toggle]")) this.toggle(row);
  }

  focus(key: string) {
    const index = this.rows.findIndex((row) => row.key === key);
    this.#props().elements()[index]?.focus();
  }

  /** Handles keys pressed on a row itself, not on a control inside it. */
  keydown(event: KeyboardEvent, row: TreeRow<T>) {
    if (event.target !== event.currentTarget) return;
    if (this.moves.keydown(event, row)) return;
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
      return;
    }
    const to = navigate(this.rows, row, event.key);
    if (!to) return;
    event.preventDefault();
    if ("expand" in to) this.toggle(row, to.expand);
    else this.focus(to.focus.key);
  }

  dropsInto(index: number) {
    const target = this.moves.target;
    return !!target && "into" in target && target.into === index;
  }

  /** Where to draw the line for a drop between rows, and at what level. */
  dropLine(index: number) {
    const target = this.moves.target;
    if (!target || "into" in target) return undefined;
    const { level } = target;
    if (target.gap === index) return { side: "before" as const, level };
    const last = index === this.rows.length - 1;
    if (last && target.gap === this.rows.length) {
      return { side: "after" as const, level };
    }
  }
}
