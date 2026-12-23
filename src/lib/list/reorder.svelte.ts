import { createContext, tick } from "svelte";

export type OnReorder = (from: number, to: number) => void;
export type ListHandle = "leading" | "trailing";

type ReorderProps = { onReorder?: OnReorder; handle: ListHandle };

type Span = { top: number; bottom: number };

type Drag = {
  pointerId: number;
  list: HTMLElement;
  scroller: Element | undefined;
  rows: HTMLElement[];
  spans: Span[];
  from: number;
  to: number;
  offset: number;
  startY: number;
  y: number;
  grabbed: number;
};

const SCROLL_ZONE = 64;
const SCROLL_SPEED = 0.9; // pixels per millisecond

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
    const { rows, spans, from, to, offset } = drag;
    const index = rows.indexOf(row);
    if (index === from) return offset;
    const height = spans[from].bottom - spans[from].top;
    if (from < index && index <= to) return -height;
    if (to <= index && index < from) return height;
    return 0;
  }

  start(
    event: PointerEvent & { currentTarget: HTMLElement },
    row: HTMLElement,
  ) {
    if (this.#drag || event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    const list = row.parentElement!;
    const rows = siblings(row);
    const origin = contentTop(list);
    const spans = rows.map((row) => {
      const { top, bottom } = row.getBoundingClientRect();
      return { top: top - origin, bottom: bottom - origin };
    });
    const from = rows.indexOf(row);
    this.#drag = {
      pointerId: event.pointerId,
      list,
      scroller: findScroller(list),
      rows,
      spans,
      from,
      to: from,
      offset: 0,
      startY: event.clientY,
      y: event.clientY,
      grabbed: event.clientY - origin - spans[from].top,
    };
    this.#followScroll();
  }

  move(event: PointerEvent) {
    if (event.pointerId !== this.#drag?.pointerId) return;
    this.#place(event.clientY);
  }

  async drop(event: PointerEvent, name: string) {
    if (event.pointerId !== this.#drag?.pointerId) return;
    this.#place(event.clientY);
    const { from, to, rows, scroller } = this.#drag;
    const scrollTop = scroller?.scrollTop;
    this.#drag = undefined;
    this.#reorder(from, to, rows.length, name);
    await tick();
    // Moving a row's element takes it out of the list for a moment, and
    // Safari scrolls a list that's at its end up to fit the shorter content.
    if (scrollTop !== undefined)
      scroller!.scrollTo({ top: scrollTop, behavior: "instant" });
  }

  cancel(event: PointerEvent) {
    if (event.pointerId === this.#drag?.pointerId) this.#drag = undefined;
  }

  #place(y: number) {
    const drag = this.#drag!;
    const { list, spans, from, grabbed } = drag;
    const { top, bottom } = spans[from];
    const offset = clamp(
      y - contentTop(list) - grabbed - top,
      spans[0].top - top,
      spans.at(-1)!.bottom - bottom,
    );
    const middle = (span: Span) => (span.top + span.bottom) / 2;
    const passedBelow = spans
      .slice(from + 1)
      .filter((span) => bottom + offset > middle(span)).length;
    const passedAbove = spans
      .slice(0, from)
      .filter((span) => top + offset < middle(span)).length;
    this.#drag = { ...drag, y, offset, to: from + passedBelow - passedAbove };
  }

  #followScroll() {
    let last = performance.now();
    // Safari drops fractions of a pixel, so they wait for a later frame.
    let pending = 0;
    const frame = (now: number) => {
      const drag = this.#drag;
      if (!drag) return;
      if (!drag.rows[drag.from].isConnected) {
        this.#drag = undefined;
        return;
      }
      pending += scrollVelocity(drag) * Math.max(now - last, 0);
      last = now;
      const pixels = Math.trunc(pending);
      pending -= pixels;
      if (pixels) scrollWithinList(drag, pixels);
      this.#place(drag.y);
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }

  step(row: HTMLElement, by: number, name: string) {
    const rows = siblings(row);
    const from = rows.indexOf(row);
    const to = clamp(from + by, 0, rows.length - 1);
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

function scrollVelocity({ scroller, startY, y }: Drag): number {
  if (!scroller) return 0;
  const { top, bottom } = visibleSpan(scroller);
  // A row picked up near an edge scrolls only once it's dragged towards it.
  const upper = Math.min(top + SCROLL_ZONE, startY);
  const lower = Math.max(bottom - SCROLL_ZONE, startY);
  if (y < upper) {
    return -SCROLL_SPEED * clamp((upper - y) / (upper - top), 0, 1);
  }
  if (y > lower) {
    return SCROLL_SPEED * clamp((y - lower) / (bottom - lower), 0, 1);
  }
  return 0;
}

function scrollWithinList({ scroller, list }: Drag, pixels: number) {
  const { top, bottom } = visibleSpan(scroller!);
  const above = Math.max(top - contentTop(list), 0);
  const below = Math.max(contentTop(list) + list.scrollHeight - bottom, 0);
  scroller!.scrollBy({
    top: clamp(pixels, -above, below),
    behavior: "instant",
  });
}

function findScroller(list: HTMLElement): Element | undefined {
  for (
    let el: HTMLElement | null = list;
    el && el !== document.body;
    el = el.parentElement
  ) {
    const { overflowY, position } = getComputedStyle(el);
    const scrolls = overflowY === "auto" || overflowY === "scroll";
    if (scrolls && el.scrollHeight > el.clientHeight) return el;
    // The page doesn't move what's fixed over it, like a modal.
    if (position === "fixed") return undefined;
  }
  return document.scrollingElement ?? undefined;
}

function visibleSpan(scroller: Element): Span {
  const viewport = document.documentElement.clientHeight;
  if (scroller === document.scrollingElement) {
    return { top: 0, bottom: viewport };
  }
  const { top, bottom } = scroller.getBoundingClientRect();
  return { top: Math.max(top, 0), bottom: Math.min(bottom, viewport) };
}

function contentTop(list: HTMLElement): number {
  return list.getBoundingClientRect().top - list.scrollTop;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function siblings(row: HTMLElement): HTMLElement[] {
  return [...row.parentElement!.children] as HTMLElement[];
}

export const [getReorder, setReorder, hasReorder] = createContext<Reorder>();
