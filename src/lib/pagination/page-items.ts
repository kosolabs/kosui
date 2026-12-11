export type PageItem = number | "ellipsis";

export function pageItems(
  page: number,
  count: number,
  edge: number,
): PageItem[] {
  if (count <= edge * 2 - 1) {
    return range(1, count);
  }
  if (page <= edge) {
    return [...range(1, edge), "ellipsis", count];
  }
  if (page > count - edge) {
    return [1, "ellipsis", ...range(count - edge + 1, count)];
  }
  return [1, "ellipsis", page, "ellipsis", count];
}

function range(from: number, to: number): number[] {
  return Array.from({ length: to - from + 1 }, (_, index) => from + index);
}
