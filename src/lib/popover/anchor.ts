import type { Attachment } from "svelte/attachments";

/** Where a popover sits along one axis: outside an edge of its anchor, or lined up with it. */
export type Align = "before" | "start" | "center" | "end" | "after";

const GAP = 6;

const FLIPPED: Record<Align, Align> = {
  before: "after",
  after: "before",
  start: "end",
  end: "start",
  center: "center",
};

type Range = { start: number; end: number };

/** Lines `size` up with `anchor`, flipping it or sliding it to stay in the viewport. */
export function place(
  align: Align,
  anchor: Range,
  size: number,
  viewport: number,
) {
  const offsets: Record<Align, number> = {
    before: anchor.start - GAP - size,
    start: anchor.start,
    center: (anchor.start + anchor.end - size) / 2,
    end: anchor.end - size,
    after: anchor.end + GAP,
  };
  const margin = align === "center" ? GAP : 0;
  const fits = (offset: number) => offset >= 0 && offset + size <= viewport;
  const offset =
    [offsets[align], offsets[FLIPPED[align]]].find(fits) ?? offsets[align];
  return Math.max(margin, Math.min(offset, viewport - size - margin));
}

export function supportsAnchorPositioning() {
  return CSS.supports("position-area", "top");
}

/** Keeps a popover beside `anchor` in browsers without CSS anchor positioning. */
export function polyfillAnchor(
  anchor: HTMLElement,
  x: Align,
  y: Align,
): Attachment<HTMLElement> {
  return (popover) => {
    let frame: number;

    // `translate` leaves the popover its full width to lay out in, and
    // `transform` to its transition.
    function follow() {
      const { left, right, top, bottom, width } =
        anchor.getBoundingClientRect();
      const { clientWidth, clientHeight } = document.documentElement;
      const { offsetWidth, offsetHeight } = popover;
      const dx = place(
        x,
        { start: left, end: right },
        offsetWidth,
        clientWidth,
      );
      const dy = place(
        y,
        { start: top, end: bottom },
        offsetHeight,
        clientHeight,
      );
      popover.style.translate = `${dx}px ${dy}px`;
      popover.style.setProperty("--anchor-width", `${width}px`);
      frame = requestAnimationFrame(follow);
    }

    popover.style.inset = "0 auto auto 0";
    popover.style.margin = "0";
    follow();
    return () => cancelAnimationFrame(frame);
  };
}
