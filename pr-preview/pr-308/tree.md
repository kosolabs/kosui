# Tree

> Items inside other items, like folders, opened and closed.

A tree shows items inside other items, like folders or tasks, and lets people open and close each one. Give it the top-level `items`, and `getId` and `getChildren` to find each item's id and children, and render each item with the `item` snippet. Rows with children have a chevron that opens and closes them.

## Examples

### Items with more than one parent

An item can appear in more than one place, like a task two milestones depend on. Each place is its own row, which opens and closes on its own. A row's key is the ids on its path joined with `/`, like `launch/docs`, and `bind:expanded` holds the keys of the open rows, so you can save them or open rows yourself.

```svelte
<script lang="ts">
  import { Tree } from "kosui";

  type Task = { id: string; name: string; children: string[] };

  const tasks: Record<string, Task> = {
    beta: { id: "beta", name: "Beta", children: ["docs", "invites"] },
    launch: { id: "launch", name: "Launch", children: ["docs", "post"] },
    docs: { id: "docs", name: "Write the docs", children: ["api", "guide"] },
    invites: { id: "invites", name: "Send invites", children: [] },
    post: { id: "post", name: "Publish the blog post", children: [] },
    api: { id: "api", name: "API reference", children: [] },
    guide: { id: "guide", name: "Getting started guide", children: [] },
  };

  let expanded: ReadonlySet<string> = $state(new Set(["beta", "launch"]));
</script>

<div class="flex flex-col items-center gap-3">
  <Tree
    aria-label="Milestones"
    class="w-full max-w-xs"
    items={[tasks.beta, tasks.launch]}
    getId={(task) => task.id}
    getChildren={(task) => task.children.map((id) => tasks[id])}
    bind:expanded
  >
    {#snippet item(task)}{task.name}{/snippet}
  </Tree>
  <p class="text-sm" aria-live="polite">
    Expanded: {[...expanded].join(", ") || "None"}
  </p>
</div>
```

## Accessibility

- Tree renders a `<ul role="tree">` of `<li role="treeitem">` rows. Each row has `aria-level`, `aria-setsize` and `aria-posinset`, so screen readers announce where it is, like "level 2, 1 of 2", and a row with children has `aria-expanded`. Name the tree with `aria-label`.
- The tree is one stop in the tab order. The up and down arrows move between the rows you can see, and Home and End go to the first and last. The right arrow opens a closed row, then moves to its first child; the left arrow closes an open row, then moves to its parent. The row you click or move to is selected, as in a file browser, with `aria-selected`. Tab leaves the tree, and coming back returns to that row.
- A row is named by its text, so keep the `item` snippet to text and icons. For buttons or other controls in rows, use a table.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `T[]` |  | The top-level items. |
| `getId` | `(item: T) => string` |  | An item's id, unique among its siblings. A row's key is the ids on its path joined with `/`. |
| `getChildren` | `(item: T) => T[] \| undefined` |  | An item's children. A row with none has no chevron and can't open. |
| `item` | `Snippet<[T]>` |  | Renders an item's row, after its chevron. |
| `expanded` | `ReadonlySet<string>` | `new Set()` | Bindable. The keys of the open rows. A row opens only if its parent is open too. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"sm"` | The height of a row: 28, 36, 44, 52 or 60 pixels. Rows grow to fit what's in them. |
| `el` | `HTMLElement` |  | Bindable. The `<ul>`. |
| `class` | `ClassValue` |  | Classes for the `<ul>`, like a width. Your classes override the tree's. |

Every other attribute, event handler and attachment passes through to the `<ul>`.
