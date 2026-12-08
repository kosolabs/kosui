import { createContext } from "svelte";

export type OnReorder = (from: number, to: number) => void;
export type ListHandle = "leading" | "trailing";

type ReorderProps = { onReorder?: OnReorder; handle: ListHandle };

type Drag = {
  pointerId: number;
  rows: HTMLElement[];
  rects: DOMRect[];
  from: number;
  to: number;
  startY: number;
  dy: number;
};

export class Reorder {
  #props: () => ReorderProps;
  #drag: Drag | undefined = $state.raw();
  announcement = $state.raw({ text: "" });

  constructor(props: () => ReorderProps) {
    this.#props = props;
  }

  get handle() {
    return this.#props().handle;
  }

  get dragging() {
    return this.#drag !== undefined;
  }

  isDragged(row: HTMLElement | undefined) {
    return !!row && this.#drag?.rows[this.#drag.from] === row;
  }

  offset(row: HTMLElement | undefined): number | undefined {
    const drag = this.#drag;
    if (!drag || !row) return undefined;
    const { rows, rects, from, to, dy } = drag;
    const index = rows.indexOf(row);
    if (index === from) return dy;
    const height = rects[from].height;
    if (from < index && index <= to) return -height;
    if (to <= index && index < from) return height;
    return 0;
  }

  start(event: PointerEvent, row: HTMLElement) {
    if (this.#drag || event.button !== 0) return;
    (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
    const rows = siblings(row);
    const from = rows.indexOf(row);
    this.#drag = {
      pointerId: event.pointerId,
      rows,
      rects: rows.map((row) => row.getBoundingClientRect()),
      from,
      to: from,
      startY: event.clientY,
      dy: 0,
    };
  }

  move(event: PointerEvent) {
    const drag = this.#drag;
    if (event.pointerId !== drag?.pointerId) return;
    const { rects, from, startY } = drag;
    const dragged = rects[from];
    const dy = Math.min(
      Math.max(event.clientY - startY, rects[0].top - dragged.top),
      rects.at(-1)!.bottom - dragged.bottom,
    );
    const middle = (rect: DOMRect) => rect.top + rect.height / 2;
    const passedBelow = rects
      .slice(from + 1)
      .filter((rect) => dragged.bottom + dy > middle(rect)).length;
    const passedAbove = rects
      .slice(0, from)
      .filter((rect) => dragged.top + dy < middle(rect)).length;
    this.#drag = { ...drag, dy, to: from + passedBelow - passedAbove };
  }

  end(event: PointerEvent, name: string) {
    const drag = this.#drag;
    if (event.pointerId !== drag?.pointerId) return;
    this.#drag = undefined;
    if (event.type === "pointerup") {
      this.#reorder(drag.from, drag.to, drag.rows.length, name);
    }
  }

  step(row: HTMLElement, by: number, name: string) {
    const rows = siblings(row);
    const from = rows.indexOf(row);
    const to = Math.min(Math.max(from + by, 0), rows.length - 1);
    this.#reorder(from, to, rows.length, name);
  }

  #reorder(from: number, to: number, count: number, name: string) {
    if (from === to) return;
    this.#props().onReorder?.(from, to);
    this.announcement = {
      text: `${name} moved to position ${to + 1} of ${count}`,
    };
  }
}

function siblings(row: HTMLElement): HTMLElement[] {
  return [...row.parentElement!.children] as HTMLElement[];
}

export const [getReorder, setReorder, hasReorder] = createContext<Reorder>();
