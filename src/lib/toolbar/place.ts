/**
 * Where a floating toolbar sits in the room the window leaves it, from 0 to 1
 * across and down, so it keeps its corner when the window changes shape.
 */
export type FloatingToolbarPlace = { x: number; y: number };

/** The corners and the middle of each edge. */
export const FLOATING_TOOLBAR_SNAPS: readonly FloatingToolbarPlace[] = [
  { x: 0, y: 0 },
  { x: 0.5, y: 0 },
  { x: 1, y: 0 },
  { x: 0, y: 0.5 },
  { x: 1, y: 0.5 },
  { x: 0, y: 1 },
  { x: 0.5, y: 1 },
  { x: 1, y: 1 },
];

/** How far an arrow key moves a toolbar that doesn't snap. */
const FREE_STEP = 0.1;

/**
 * The snap nearest a place, across the viewport in pixels. It ignores the
 * toolbar's size, which changes when `auto` turns it on landing. Without
 * snaps, the place.
 */
export function snap(
  place: FloatingToolbarPlace,
  snaps: readonly FloatingToolbarPlace[],
  viewport: { x: number; y: number },
): FloatingToolbarPlace {
  const distance = (to: FloatingToolbarPlace) =>
    Math.hypot((to.x - place.x) * viewport.x, (to.y - place.y) * viewport.y);
  const nearest = snaps.reduce<FloatingToolbarPlace | undefined>(
    (best, to) => (!best || distance(to) < distance(best) ? to : best),
    undefined,
  );
  return { ...(nearest ?? place) };
}

/**
 * Where an arrow key moves a toolbar, with `dx` and `dy` of -1, 0 or 1: the
 * snap ahead that's most nearly straight on, or a step's worth without snaps.
 */
export function step(
  place: FloatingToolbarPlace,
  snaps: readonly FloatingToolbarPlace[],
  dx: number,
  dy: number,
): FloatingToolbarPlace {
  if (snaps.length === 0) {
    const move = (fraction: number, direction: number) =>
      Math.min(Math.max(fraction + direction * FREE_STEP, 0), 1);
    return { x: move(place.x, dx), y: move(place.y, dy) };
  }
  const ahead = (to: FloatingToolbarPlace) =>
    (to.x - place.x) * dx + (to.y - place.y) * dy;
  const aside = (to: FloatingToolbarPlace) =>
    Math.abs((to.x - place.x) * dy) + Math.abs((to.y - place.y) * dx);
  const cost = (to: FloatingToolbarPlace) => ahead(to) + 2 * aside(to);
  const next = snaps
    .filter((to) => ahead(to) > 1e-6)
    .reduce<FloatingToolbarPlace | undefined>(
      (best, to) => (!best || cost(to) < cost(best) ? to : best),
      undefined,
    );
  return { ...(next ?? place) };
}
