# Nav Item

> Links in a sidebar or drawer, with the current page.

Nav items are the links in a navigation list, like a sidebar or a [Drawer](https://kosui.kosolabs.com/drawer.md). The current page gets a filled indicator. `NavGroup` labels a group of them.

## Examples

### Groups

`NavGroup` puts a label above related items and names the group for screen readers.

```svelte
<script lang="ts">
  import { NavGroup, NavItem } from "kosui";

  const GROUPS = [
    { label: "Workspace", items: ["Overview", "Projects", "Members"] },
    { label: "Account", items: ["Profile", "Billing"] },
  ];

  let current = $state("Projects");
</script>

<nav aria-label="Settings" class="flex w-56 flex-col">
  {#each GROUPS as group (group.label)}
    <NavGroup label={group.label}>
      {#each group.items as item (item)}
        <NavItem
          href="#{item.toLowerCase()}"
          current={current === item}
          size="sm"
          onclick={(event) => {
            event.preventDefault();
            current = item;
          }}
        >
          {item}
        </NavItem>
      {/each}
    </NavGroup>
  {/each}
</nav>
```

### Counts

Children can hold more than a label. Push a count to the end with `ml-auto`, and add visually hidden text so it reads as more than a number.

```svelte
<script lang="ts">
  import { NavItem } from "kosui";
  import { Inbox, Send, Star } from "@lucide/svelte";

  const FOLDERS = [
    { name: "Inbox", icon: Inbox, unread: 12 },
    { name: "Starred", icon: Star, unread: 0 },
    { name: "Sent", icon: Send, unread: 0 },
  ];

  let current = $state("Inbox");
</script>

<nav aria-label="Mail" class="flex w-64 flex-col gap-0.5">
  {#each FOLDERS as folder (folder.name)}
    <NavItem
      href="#{folder.name.toLowerCase()}"
      icon={folder.icon}
      current={current === folder.name}
      onclick={(event) => {
        event.preventDefault();
        current = folder.name;
      }}
    >
      {folder.name}
      {#if folder.unread}
        <span class="ml-auto text-xs">
          {folder.unread}
          <span class="sr-only">unread</span>
        </span>
      {/if}
    </NavItem>
  {/each}
</nav>
```

## Accessibility

- Put nav items in a `<nav>` with an `aria-label`, so screen readers list it as a navigation landmark.
- The current item gets `aria-current="page"`, which screen readers announce, as well as the filled indicator.
- A `NavGroup` is a `group` named by its label. Icons are decorative.

## API

### NavItem

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `href` | `string` |  | Where the item links. |
| `current` | `boolean` | `false` | Whether the item is the current page. In SvelteKit, compare href with page.url.pathname. |
| `icon` | `LucideIcon` |  | An icon before the label. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"lg"` | The item's height, from the shared size scale. |
| `shape` | `"none" \| "xs" \| "sm" \| "md" \| "lg" \| "xl" \| "full"` | `"full"` | The corner radius of the indicator. |
| `el` | `HTMLElement` |  | Bindable. The `<a>`. |
| `children` | `Snippet` |  | The label, and anything after it. |

Other attributes pass through to the `<a>`.

### NavGroup

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` |  | The group's label. |
| `el` | `HTMLElement` |  | Bindable. The group's `<div>`. |
| `children` | `Snippet` |  | The group's nav items. |
