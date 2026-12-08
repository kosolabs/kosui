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
