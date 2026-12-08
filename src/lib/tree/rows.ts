export type TreeAccessors<T> = {
  getId: (item: T) => string;
  getChildren: (item: T) => readonly T[] | undefined;
};

export type TreeRow<T> = {
  item: T;
  /** The ids on the row's path from the top, joined with `/`. */
  key: string;
  level: number;
  parent: TreeRow<T> | undefined;
  /** The row's index among its parent's children. */
  index: number;
  siblings: number;
  children: readonly T[];
  expanded: boolean;
};

/** The rows a person can see: each item, then its children if it's expanded. */
export function flatten<T>(
  items: readonly T[],
  { getId, getChildren }: TreeAccessors<T>,
  expanded: ReadonlySet<string>,
): TreeRow<T>[] {
  const rows: TreeRow<T>[] = [];
  const visit = (items: readonly T[], parent: TreeRow<T> | undefined) => {
    items.forEach((item, index) => {
      const id = getId(item);
      const key = parent ? `${parent.key}/${id}` : id;
      const children = getChildren(item) ?? [];
      const row: TreeRow<T> = {
        item,
        key,
        level: parent ? parent.level + 1 : 1,
        parent,
        index,
        siblings: items.length,
        children,
        expanded: children.length > 0 && expanded.has(key),
      };
      rows.push(row);
      if (row.expanded) visit(children, row);
    });
  };
  visit(items, undefined);
  return rows;
}

/**
 * Where the arrow keys, Home and End go from a row, as the ARIA tree pattern
 * describes: another row to focus, or the row itself to expand or collapse.
 */
export function navigate<T>(
  rows: readonly TreeRow<T>[],
  row: TreeRow<T>,
  key: string,
): { focus: TreeRow<T> } | { expand: boolean } | undefined {
  const index = rows.indexOf(row);
  switch (key) {
    case "ArrowDown":
      return index < rows.length - 1 ? { focus: rows[index + 1] } : undefined;
    case "ArrowUp":
      return index > 0 ? { focus: rows[index - 1] } : undefined;
    case "Home":
      return { focus: rows[0] };
    case "End":
      return { focus: rows[rows.length - 1] };
    case "ArrowRight":
      if (!row.children.length) return undefined;
      return row.expanded ? { focus: rows[index + 1] } : { expand: true };
    case "ArrowLeft":
      if (row.expanded) return { expand: false };
      return row.parent ? { focus: row.parent } : undefined;
  }
}

export type TreePlace<T> = { parent: T | undefined; index: number };

/** `to.index` is where the item ends up among `to.parent`'s children. */
export type TreeMove<T> = { item: T; from: TreePlace<T>; to: TreePlace<T> };

/** A place among a row's children, counted before anything moves. */
export type Slot<T> = { parent: TreeRow<T> | undefined; index: number };

/** Inside a row, or in the gap before `rows[gap]` at a level. */
export type DropTarget = { into: number } | { gap: number; level: number };

/** The levels a row dropped in the gap before `rows[gap]` can take. */
export function gapLevels<T>(
  rows: readonly TreeRow<T>[],
  gap: number,
): [min: number, max: number] {
  const above = rows[gap - 1];
  const min = rows[gap]?.level ?? 1;
  return [min, above ? Math.max(above.level, min) : 1];
}

export function slotOf<T>(
  rows: readonly TreeRow<T>[],
  target: DropTarget,
): Slot<T> {
  if ("into" in target) return { parent: rows[target.into], index: 0 };
  let above = rows[target.gap - 1];
  if (!above) return { parent: undefined, index: 0 };
  if (target.level > above.level) return { parent: above, index: 0 };
  while (above.level > target.level) above = above.parent!;
  return { parent: above.parent, index: above.index + 1 };
}

/** Where Alt and an arrow key moves a row, as an outliner does. */
export function shift<T>(
  rows: readonly TreeRow<T>[],
  row: TreeRow<T>,
  key: string,
): Slot<T> | undefined {
  const sibling = (by: number) =>
    rows.find((r) => r.parent === row.parent && r.index === row.index + by);
  const parent = row.parent;
  switch (key) {
    case "ArrowDown": {
      const next = sibling(1);
      if (next?.expanded) return { parent: next, index: 0 };
      if (next) return { parent, index: next.index + 1 };
      return parent && { parent: parent.parent, index: parent.index + 1 };
    }
    case "ArrowUp": {
      const previous = sibling(-1);
      if (previous?.expanded) {
        return { parent: previous, index: previous.children.length };
      }
      if (previous) return { parent, index: previous.index };
      return parent && { parent: parent.parent, index: parent.index };
    }
    case "ArrowRight": {
      const previous = sibling(-1);
      return previous && { parent: previous, index: previous.children.length };
    }
    case "ArrowLeft":
      return parent && { parent: parent.parent, index: parent.index + 1 };
  }
}

/** The move that puts a row in a slot, or nothing if it would stay put. */
export function toMove<T>(
  row: TreeRow<T>,
  slot: Slot<T>,
  copy: boolean,
): TreeMove<T> | undefined {
  const from = { parent: row.parent?.item, index: row.index };
  const parent = slot.parent?.item;
  const sameList = !copy && parent === from.parent;
  const index =
    sameList && row.index < slot.index ? slot.index - 1 : slot.index;
  if (sameList && index === row.index) return undefined;
  return { item: row.item, from, to: { parent, index } };
}

/** Everything under an item, through every path. */
export function descendants<T>(
  item: T,
  getChildren: TreeAccessors<T>["getChildren"],
): Set<T> {
  const found = new Set<T>();
  const visit = (item: T) => {
    for (const child of getChildren(item) ?? []) {
      if (found.has(child)) continue;
      found.add(child);
      visit(child);
    }
  };
  visit(item);
  return found;
}

/**
 * Whether a move keeps the tree a tree: the item doesn't go inside itself,
 * and its new siblings don't already have its id.
 */
export function keepsShape<T>(
  move: TreeMove<T>,
  copy: boolean,
  items: readonly T[],
  { getId, getChildren }: TreeAccessors<T>,
  below: Set<T>,
): boolean {
  const { item, from, to } = move;
  if (to.parent !== undefined && (to.parent === item || below.has(to.parent))) {
    return false;
  }
  const siblings = to.parent === undefined ? items : getChildren(to.parent);
  const id = getId(item);
  const sameIds = (siblings ?? []).filter((s) => getId(s) === id).length;
  return sameIds === (!copy && to.parent === from.parent ? 1 : 0);
}
