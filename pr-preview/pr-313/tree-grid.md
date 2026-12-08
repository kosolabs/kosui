# Tree Grid

> A tree with columns, whose rows open and close.

A tree grid is a [Tree](https://kosui.kosolabs.com/tree.md) with columns: a table whose rows open and close, like tasks with owners and estimates. It takes the same `items`, `getId`, `getChildren`, `expanded`, `onMove`, `onCopy` and `canDrop` as Tree. The `item` snippet fills the first column, after the chevron, and `cells` adds each row's other `<td>`s. Use it instead of a Tree when rows need more than a name, or hold buttons and other controls.

## Moving rows

With `onMove`, drag a row by its first column, or move it with Alt and the arrow keys, as in a [Tree](/tree#moving-rows). Only the first column starts a drag, so the other cells can hold text people select and fields they type in.

## Examples

## Accessibility

- TreeGrid renders a `<table role="treegrid">`. Its rows have `aria-level`, `aria-setsize` and `aria-posinset`, a row with children has `aria-expanded`, and its cells are grid cells. Name it with `aria-label` or a `<caption>`, and give it column headers with `head`.
- The tree grid is one stop in the tab order, and its rows take the same keys as a [Tree](https://kosui.kosolabs.com/tree.md)'s: the up and down arrows, Home, End, the right arrow to open a row or go to its first child, and the left arrow to close it or go to its parent. The row you click or move to is selected, with `aria-selected`.
- Tab moves from a row to the controls in its cells, which keep their own keys: the arrows in a text field move its cursor, not the selected row. Name each control after its row, like "Write the docs done".
- With `onMove`, Alt and the arrows move the selected row, and the tree grid announces where it went, as a [Tree](https://kosui.kosolabs.com/tree.md) does.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `T[]` |  | The top-level items. |
| `getId` | `(item: T) => string` |  | An item's id, unique among its siblings. A row's key is the ids on its path joined with `/`. |
| `getChildren` | `(item: T) => T[] \| undefined` |  | An item's children. |
| `expanded` | `ReadonlySet<string>` | `new Set()` | Bindable. The keys of the open rows. |
| `onMove` | `(move: TreeMove<T>) => void` |  | Makes rows movable, as in a [Tree](https://kosui.kosolabs.com/tree.md). |
| `onCopy` | `(move: TreeMove<T>) => void` |  | Lets people hold Alt while they drop to add the item in a second place. |
| `canDrop` | `(move: TreeMove<T>) => boolean` |  | Return `false` to refuse a move or copy. |
| `head` | `Snippet` |  | The header row's `<th>`s, the first for the tree column. |
| `item` | `Snippet<[T]>` |  | Fills a row's first cell, after its chevron. |
| `cells` | `Snippet<[T]>` |  | A row's other `<td>`s. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | The height of a row: 28, 36, 44, 52 or 60 pixels. Rows grow to fit what's in them. |
| `el` | `HTMLElement` |  | Bindable. The `<table>`. |
| `class` | `ClassValue` |  | Classes for the `<table>`, like a width. Your classes override the tree grid's. |

Every other attribute, event handler and attachment passes through to the `<table>`.
