# Menu

> A list of actions or choices from a button.

Menus offer a list of actions or choices from a button. Pass the button as the `trigger` snippet and the items as children.

## Examples

### Checkable items and groups

A `checked` item shows a check mark and tells screen readers whether it's on. Choosing an item closes the menu; add `keepOpen` to items people toggle several of in a row, like the Show options here. `MenuGroup` labels a set of items, and `MenuDivider` separates groups.

```svelte
<script lang="ts">
  import {
    Button,
    Menu,
    MenuDivider,
    MenuGroup,
    MenuItem,
  } from "kosui";
  import { ChevronDown } from "@lucide/svelte";

  type Sort = "name" | "modified" | "size";

  let sort: Sort = $state("name");
  let hidden = $state(false);
  let extensions = $state(true);
</script>

<div class="flex flex-col items-center gap-3">
  <Menu>
    {#snippet trigger(props)}
      <Button {...props} variant="tonal">
        View <ChevronDown size={20} />
      </Button>
    {/snippet}
    <MenuGroup label="Sort by">
      <MenuItem checked={sort === "name"} onSelect={() => (sort = "name")}>
        Name
      </MenuItem>
      <MenuItem
        checked={sort === "modified"}
        onSelect={() => (sort = "modified")}
      >
        Date modified
      </MenuItem>
      <MenuItem checked={sort === "size"} onSelect={() => (sort = "size")}>
        Size
      </MenuItem>
    </MenuGroup>
    <MenuDivider />
    <MenuGroup label="Show">
      <MenuItem checked={hidden} keepOpen onSelect={() => (hidden = !hidden)}>
        Hidden files
      </MenuItem>
      <MenuItem
        checked={extensions}
        keepOpen
        onSelect={() => (extensions = !extensions)}
      >
        File extensions
      </MenuItem>
    </MenuGroup>
  </Menu>
  <p class="text-sm" aria-live="polite">
    Sorted by {sort}{hidden ? ", hidden files shown" : ""}{extensions
      ? ""
      : ", extensions hidden"}
  </p>
</div>
```

### Icon button trigger

The `trigger` snippet receives props to spread on any button, including an icon button named by its tooltip. Disabled items are skipped by the arrow keys.

```svelte
<script lang="ts">
  import { Button, Menu, MenuItem } from "kosui";
  import { EllipsisVertical } from "@lucide/svelte";

  let last = $state("No action yet");
</script>

<div class="flex flex-col items-center gap-3">
  <div class="flex items-center gap-1">
    <span class="text-sm">Quarterly plan</span>
    <Menu placement="bottom-end">
      {#snippet trigger(props)}
        <Button
          {...props}
          variant="plain"
          icon={EllipsisVertical}
          tooltip="More actions"
        />
      {/snippet}
      <MenuItem onSelect={() => (last = "Shared")}>Share</MenuItem>
      <MenuItem onSelect={() => (last = "Archived")}>Archive</MenuItem>
      <MenuItem disabled>Move to…</MenuItem>
    </Menu>
  </div>
  <p class="text-sm" aria-live="polite">{last}</p>
</div>
```

### From actions

`MenuActions` builds items from the same `Action` objects as the command palette, grouped by category, with their shortcuts and a check mark for selected actions.

```svelte
<script lang="ts">
  import { Action, Button, Menu, MenuActions, Shortcut } from "kosui";
  import { Copy, Moon, Scissors, Sun } from "@lucide/svelte";

  let theme = $state("light");
  let last = $state("");

  const actions = [
    new Action({
      id: "cut",
      category: "Edit",
      name: "Cut",
      icon: Scissors,
      shortcut: new Shortcut({ key: "x", mod: true }),
      callback: () => (last = "Cut"),
    }),
    new Action({
      id: "copy",
      category: "Edit",
      name: "Copy",
      icon: Copy,
      shortcut: new Shortcut({ key: "c", mod: true }),
      callback: () => (last = "Copied"),
    }),
    new Action({
      id: "light",
      category: "Theme",
      name: "Light",
      icon: Sun,
      selected: () => theme === "light",
      callback: () => (theme = "light"),
    }),
    new Action({
      id: "dark",
      category: "Theme",
      name: "Dark",
      icon: Moon,
      selected: () => theme === "dark",
      callback: () => (theme = "dark"),
    }),
  ];
</script>

<div class="flex flex-col items-center gap-3">
  <Menu>
    {#snippet trigger(props)}
      <Button {...props}>Actions</Button>
    {/snippet}
    <MenuActions {actions} />
  </Menu>
  <p class="text-sm" aria-live="polite">
    Theme: {theme}{last && ` · ${last}`}
  </p>
</div>
```

## Accessibility

- The trigger gets `aria-haspopup` and `aria-expanded`, and the menu is named by the trigger. Give an icon-only trigger a name, for example with a tooltip.
- Enter, Space or Down Arrow on the trigger opens the menu on its first item, and Up Arrow on its last. A click opens it with focus on the menu, ready for the arrow keys.
- In the menu, the arrow keys, Home and End move between items, skipping disabled ones, and typing a letter jumps to the next item that starts with it. Enter or Space chooses an item.
- Choosing a `keepOpen` item leaves the menu open with focus on the item, so people can toggle several in a row.
- Escape closes the menu and returns focus to the trigger, and Tab closes it and moves on, as in the ARIA menu button pattern.
- Checked items are `menuitemcheckbox` with `aria-checked`, and a `MenuGroup` is a `group` labelled by its heading.

## API

### Menu

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `trigger` | `Snippet<[MenuTriggerProps]>` |  | The button that opens the menu. Spread the props it receives onto it. |
| `children` | `Snippet` |  | Menu items, groups and dividers. |
| `open` | `boolean` | `false` | Bindable. Whether the menu is showing. |
| `placement` | `"top" \| "right" \| "bottom" \| "left", optionally with "-start" or "-end"` | `"bottom-start"` | Where the menu sits next to the trigger. It flips when there isn't room. |
| `shape` | `"none" \| "xs" \| "sm" \| "md" \| "lg" \| "xl" \| "full"` | `"lg"` | The corner radius. The first and last items follow it, inset by the menu's padding, as Material 3's menus do. |
| `el` | `HTMLDivElement` |  | Bindable. The menu element. |

### MenuItem

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `onSelect` | `() => void` |  | Called when the item is chosen, after the menu closes and focus returns to the trigger. With `keepOpen`, the menu stays open and focus stays on the item. |
| `checked` | `boolean` |  | Makes the item checkable, with a check mark when true. Leave it out for plain items. |
| `keepOpen` | `boolean` | `false` | Keeps the menu open when the item is chosen, for checkable items people toggle several of in a row. |
| `color` | `"primary" \| "secondary" \| "tertiary" \| "error" \| "plain" \| "inherit"` | `"plain"` | The text color. Use error for destructive actions. |
| `disabled` | `boolean` | `false` | Shows the item but can't be chosen or focused. |
| `el` | `HTMLButtonElement` |  | Bindable. The item's `<button>`. |

### MenuGroup, MenuDivider and MenuActions

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `MenuGroup label` | `string` |  | The heading shown above the group, which names it. |
| `MenuDivider` | `HTMLAttributes<HTMLHRElement>` |  | A separator line between items or groups. |
| `MenuActions actions` | `Action[]` |  | Renders a group of items for each category, in order, with dividers between them. |

Other attributes and event handlers pass through to each component's element: the menu, the item's `<button>`, the group or the `<hr>`.
