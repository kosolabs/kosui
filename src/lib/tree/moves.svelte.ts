import { tick } from "svelte";
import {
  descendants,
  gapLevels,
  keepsShape,
  shift,
  slotOf,
  toMove,
  type DropTarget,
  type Slot,
  type TreeAccessors,
  type TreeMove,
  type TreeRow,
} from "./rows.js";

export type OnTreeMove<T> = (move: TreeMove<T>) => void;

export type TreeMovesProps<T> = TreeAccessors<T> & {
  items: readonly T[];
  rows: TreeRow<T>[];
  expanded: ReadonlySet<string>;
  onMove?: OnTreeMove<T>;
  onCopy?: OnTreeMove<T>;
  canDrop?: (move: TreeMove<T>) => boolean;
  /** The tree's rows, in order. */
  elements: () => HTMLElement[];
  /** A row element's name, for announcements and the drag's text. */
  label: (element: HTMLElement) => string;
  /** The level whose content starts at or before a client x. */
  levelAt: (x: number) => number;
  setExpanded: (keys: string[]) => void;
  focus: (key: string) => void;
};

type Drag<T> = {
  row: TreeRow<T>;
  below: Set<T>;
  lifted: boolean;
  copy: boolean;
  target?: DropTarget;
};

const OPEN_DELAY = 500;

export class TreeMoves<T> {
  #props: () => TreeMovesProps<T>;
  #drag: Drag<T> | undefined = $state.raw();
  #lifting: ReturnType<typeof setTimeout> | undefined;
  #opening: ReturnType<typeof setTimeout> | undefined;
  announcement = $state.raw({ text: "" });

  constructor(props: () => TreeMovesProps<T>) {
    this.#props = props;
  }

  get enabled() {
    return !!this.#props().onMove;
  }

  /** Where a drag would drop, once the row is lifted. */
  get target(): DropTarget | undefined {
    return this.#drag?.lifted ? this.#drag.target : undefined;
  }

  isMoving(row: TreeRow<T>) {
    const drag = this.#drag;
    return !!drag?.lifted && !drag.copy && drag.row.key === row.key;
  }

  start(event: DragEvent, row: TreeRow<T>) {
    const transfer = event.dataTransfer;
    if (!transfer || !this.enabled) return;
    const { onCopy, getChildren } = this.#props();
    transfer.setData("text/plain", this.#name(row));
    transfer.effectAllowed = onCopy ? "copyMove" : "move";
    this.#drag = {
      row,
      below: descendants(row.item, getChildren),
      lifted: false,
      copy: false,
    };
    // The browser draws the drag image after this event, so restyling the
    // row now would show up in the image.
    this.#lifting = setTimeout(() => {
      if (this.#drag) this.#drag = { ...this.#drag, lifted: true };
    });
  }

  over(event: DragEvent) {
    const drag = this.#drag;
    if (!drag || !event.dataTransfer) return;
    const { copy, target } = this.#aim(event, drag);
    if (target) event.preventDefault();
    event.dataTransfer.dropEffect = target ? (copy ? "copy" : "move") : "none";
    if (!sameTarget(target, drag.target) || copy !== drag.copy) {
      this.#drag = { ...drag, copy, target };
      this.#openLater(target);
    }
  }

  leave(event: DragEvent & { currentTarget: HTMLElement }) {
    const drag = this.#drag;
    if (!drag || event.currentTarget.contains(event.relatedTarget as Node)) {
      return;
    }
    this.#drag = { ...drag, target: undefined };
    this.#openLater(undefined);
  }

  drop(event: DragEvent) {
    const drag = this.#drag;
    if (!drag) return;
    const { copy, target } = this.#aim(event, drag);
    if (!target) return;
    event.preventDefault();
    this.end();
    this.#commit(drag.row, slotOf(this.#props().rows, target), copy);
  }

  end() {
    clearTimeout(this.#lifting);
    this.#openLater(undefined);
    this.#drag = undefined;
  }

  /** Moves a row with Alt and an arrow key. Returns whether it was one. */
  keydown(event: KeyboardEvent, row: TreeRow<T>): boolean {
    if (!this.enabled || !event.altKey) return false;
    if (event.ctrlKey || event.metaKey || event.shiftKey) return false;
    const slot = shift(this.#props().rows, row, event.key);
    if (!slot && !event.key.startsWith("Arrow")) return false;
    event.preventDefault();
    if (slot) this.#commit(row, slot, false);
    return true;
  }

  #aim(event: DragEvent, drag: Drag<T>) {
    const copy = !!this.#props().onCopy && (event.altKey || event.ctrlKey);
    const target = this.#targetAt(event.clientX, event.clientY, drag, copy);
    return { copy, target };
  }

  #targetAt(
    x: number,
    y: number,
    drag: Drag<T>,
    copy: boolean,
  ): DropTarget | undefined {
    const { rows, elements } = this.#props();
    const rects = elements().map((element) => element.getBoundingClientRect());
    const over = rects.findIndex((rect) => y < rect.bottom);
    if (over === -1) return this.#gap(rows.length, x, drag, copy);
    const { top, height } = rects[over];
    const fraction = (y - top) / height;
    if (fraction > 0.25 && fraction < 0.75) {
      const into = { into: over };
      if (this.#allows(drag, into, copy)) return into;
    }
    return this.#gap(fraction < 0.5 ? over : over + 1, x, drag, copy);
  }

  #gap(gap: number, x: number, drag: Drag<T>, copy: boolean) {
    const [min, max] = gapLevels(this.#props().rows, gap);
    const level = Math.min(Math.max(this.#props().levelAt(x), min), max);
    const target = { gap, level };
    return this.#allows(drag, target, copy) ? target : undefined;
  }

  #allows(drag: Drag<T>, target: DropTarget, copy: boolean) {
    const { rows } = this.#props();
    const move = toMove(drag.row, slotOf(rows, target), copy);
    return !!move && this.#valid(move, copy, drag.below);
  }

  #valid(move: TreeMove<T>, copy: boolean, below: Set<T>) {
    const { items, getId, getChildren, canDrop } = this.#props();
    return (
      keepsShape(move, copy, items, { getId, getChildren }, below) &&
      canDrop?.(move) !== false
    );
  }

  #openLater(target: DropTarget | undefined) {
    clearTimeout(this.#opening);
    if (!target || !("into" in target)) return;
    const row = this.#props().rows[target.into];
    if (row.expanded || !row.children.length) return;
    this.#opening = setTimeout(() => {
      const { expanded, setExpanded } = this.#props();
      setExpanded([...expanded, row.key]);
    }, OPEN_DELAY);
  }

  async #commit(row: TreeRow<T>, slot: Slot<T>, copy: boolean) {
    const props = this.#props();
    const move = toMove(row, slot, copy);
    const below = descendants(row.item, props.getChildren);
    if (!move || !this.#valid(move, copy, below)) return;
    const name = this.#name(row);
    (copy ? props.onCopy : props.onMove)?.(move);

    const id = props.getId(row.item);
    const key = slot.parent ? `${slot.parent.key}/${id}` : id;
    const moved = (k: string) => k === row.key || k.startsWith(`${row.key}/`);
    const expanded = [...props.expanded].map((k) =>
      !copy && moved(k) ? key + k.slice(row.key.length) : k,
    );
    if (slot.parent) expanded.push(slot.parent.key);
    props.setExpanded(expanded);

    await tick();
    const placed = this.#props().rows.find((r) => r.key === key);
    if (!placed) return;
    this.#props().focus(key);
    this.announcement = {
      text: `${name} ${copy ? "copied" : "moved"} to position ${placed.index + 1} of ${placed.siblings}, level ${placed.level}`,
    };
  }

  #name(row: TreeRow<T>) {
    const { rows, elements, label } = this.#props();
    const element = elements()[rows.findIndex((r) => r.key === row.key)];
    return element ? label(element) : "";
  }
}

function sameTarget(a: DropTarget | undefined, b: DropTarget | undefined) {
  return JSON.stringify(a) === JSON.stringify(b);
}
