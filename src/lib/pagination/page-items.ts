export type PageItem = number | "ellipsis";

const MAX_ITEMS = 5;

export function pageItems(page: number, count: number): PageItem[] {
  if (count <= MAX_ITEMS) {
    return range(1, count);
  }
  if (page <= 3) {
    return [1, 2, 3, "ellipsis", count];
  }
  if (page >= count - 2) {
    return [1, "ellipsis", count - 2, count - 1, count];
  }
  return [1, "ellipsis", page, "ellipsis", count];
}

function range(from: number, to: number): number[] {
  return Array.from({ length: to - from + 1 }, (_, index) => from + index);
}
