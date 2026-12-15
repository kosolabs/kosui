import { createContext } from "svelte";

export type OnReorder = (from: number, to: number) => void;
export type ListHandle = "leading" | "trailing";

type ReorderProps = { onReorder?: OnReorder; handle: ListHandle };

type Span = { top: number; bottom: number };

type Drag = {
  rows: HTMLElement[];
  spans: Span[];
  from: number;
  to: number;
  name: string;
};

export class Reorder {
  #props: () => ReorderProps;
  #drag: Drag | undefined = $state.raw();
  #lifted = $state(false);
  #lifting: ReturnType<typeof setTimeout> | undefined;
  announcement = $state.raw({ text: "" });

  constructor(props: () => ReorderProps) {
    this.#props = props;
  }

  get handle() {
    return this.#props().handle;
  }

  get dragging() {
    return this.#lifted;
  }

  isDragged(row: HTMLElement | undefined) {
    return this.#lifted && !!row && this.#drag?.rows[this.#drag.from] === row;
  }

  offset(row: HTMLElement | undefined): number | undefined {
    const drag = this.#drag;
    if (!this.#lifted || !drag || !row) return undefined;
    const { rows, spans, from, to } = drag;
    const index = rows.indexOf(row);
    if (index === from) {
      return to > from
        ? spans[to].bottom - spans[from].bottom
        : spans[to].top - spans[from].top;
    }
    const height = spans[from].bottom - spans[from].top;
    if (from < index && index <= to) return -height;
    if (to <= index && index < from) return height;
    return 0;
  }

  start(event: DragEvent, row: HTMLElement, name: string) {
    const transfer = event.dataTransfer;
    if (!transfer) return;
    const rect = row.getBoundingClientRect();
    transfer.setData("text/plain", name);
    transfer.effectAllowed = "move";
    // iOS draws a transparent drag image as black, so the row borrows the
    // background it sits on until the browser has captured it.
    row.style.backgroundColor = backdrop(row);
    transfer.setDragImage(
      row,
      event.clientX - rect.left,
      event.clientY - rect.top,
    );
    const rows = siblings(row);
    const listTop = row.parentElement!.getBoundingClientRect().top;
    const spans = rows.map((row) => {
      const { top, bottom } = row.getBoundingClientRect();
      return { top: top - listTop, bottom: bottom - listTop };
    });
    const from = rows.indexOf(row);
    this.#drag = { rows, spans, from, to: from, name };
    // The browser draws the drag image after this event, so restyling the
    // row now would show up in the image.
    this.#lifting = setTimeout(() => {
      row.style.backgroundColor = "";
      this.#lifted = true;
    });
  }

  over(event: DragEvent & { currentTarget: HTMLElement }) {
    const drag = this.#drag;
    if (!drag || !event.dataTransfer) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
    const y = event.clientY - event.currentTarget.getBoundingClientRect().top;
    const to = drag.spans.filter(
      (span, index) => index !== drag.from && (span.top + span.bottom) / 2 < y,
    ).length;
    if (to !== drag.to) this.#drag = { ...drag, to };
  }

  drop(event: DragEvent) {
    const drag = this.#drag;
    if (!drag) return;
    event.preventDefault();
    this.end();
    this.#reorder(drag.from, drag.to, drag.rows.length, drag.name);
  }

  end() {
    clearTimeout(this.#lifting);
    this.#lifted = false;
    this.#drag = undefined;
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

function backdrop(element: HTMLElement): string {
  for (let el: Element | null = element; el; el = el.parentElement) {
    const color = getComputedStyle(el).backgroundColor;
    if (!isTranslucent(color)) return color;
  }
  return "Canvas";
}

function isTranslucent(color: string): boolean {
  // Browsers serialize an opaque color without an alpha channel.
  return color.startsWith("rgba(") || color.includes("/");
}

function siblings(row: HTMLElement): HTMLElement[] {
  return [...row.parentElement!.children] as HTMLElement[];
}

export const [getReorder, setReorder, hasReorder] = createContext<Reorder>();
