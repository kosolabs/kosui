# Command Palette

> Search every action and run one from the keyboard.

A command palette searches every action in the app and runs one from the keyboard. Register `Action`s in a `Registry`, and `CommandPalette` lists them by category and runs their keyboard shortcuts. Search matches the start of any word in an action's id, category, name or description, ignoring case and accents.

## Examples

### Registering actions

`register` returns a function that unregisters, so return it from an `$effect` to offer an action only while a component or condition is active. Create one `Registry` for the app and share it through context. `categories` keeps File first, whichever component registers last.

```svelte
<script lang="ts">
  import { Action, Button, CommandPalette, Registry } from "kosui";
  import { Archive, FilePlus, Search } from "@lucide/svelte";

  const registry = new Registry();
  let open = $state(false);
  let showArchive = $state(false);
  let log = $state("No command run yet");

  $effect(() =>
    registry.register(
      new Action({
        id: "find",
        category: "Edit",
        name: "Find",
        icon: Search,
        callback: () => (log = "Finding"),
      }),
      new Action({
        id: "new-file",
        category: "File",
        name: "New file",
        icon: FilePlus,
        callback: () => (log = "Created a file"),
      }),
    ),
  );

  $effect(() => {
    if (!showArchive) return;
    return registry.register(
      new Action({
        id: "archive",
        category: "File",
        name: "Archive",
        icon: Archive,
        callback: () => (log = "Archived"),
      }),
    );
  });
</script>

<div class="flex flex-col items-center gap-3">
  <div class="flex flex-wrap justify-center gap-3">
    <Button variant="tonal" onclick={() => (open = true)}>Commands</Button>
    <Button variant="plain" onclick={() => (showArchive = !showArchive)}>
      {showArchive ? "Hide" : "Show"} archive
    </Button>
  </div>
  <p class="text-sm" aria-live="polite">{log}</p>
</div>

<CommandPalette bind:open {registry} categories={["File", "Edit"]} />
```

## Accessibility

- The palette is a modal dialog named by `label`. Its search field is a `combobox` that controls a `listbox` of actions, in a labelled `group` for each category, and the first match is highlighted.
- Down and Up Arrow move the highlight and wrap, Enter or a click runs it, and Escape closes the palette and returns focus to where it was.
- Actions with a `selected` state show a check mark and set `aria-checked`. Disabled actions are left out.
- Shortcuts without Ctrl, Alt or Command don't run while someone is typing in a text field, so a shortcut like `?` doesn't interrupt typing.

## API

### CommandPalette

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `registry` | `Registry` |  | The actions to list. Their shortcuts run whenever the palette is mounted. |
| `categories` | `string[]` | `[]` | Categories to list first, in order. The rest follow in the registry's order, and actions without a category come before them all. |
| `open` | `boolean` | `false` | Bindable. Whether the palette is showing. |
| `query` | `string` | `""` | Bindable. The search text, cleared when the palette closes. |
| `label` | `string` | `"Command palette"` | The dialog's accessible name. |
| `placeholder` | `string` | `"Search commands"` | The search field's placeholder and name. |

### Action

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` |  | Unique id. |
| `callback` | `() => void` |  | Runs the action, after the palette closes. |
| `name` | `string` | `id` | The label in the palette and menus. |
| `category` | `string` |  | The heading the action is listed under, in the palette and in MenuActions. Matched by search. |
| `description` | `string` | `name` | Matched by search and shown as a tooltip. |
| `icon` | `LucideIcon` | `CircleSlash` | Shown before the name. |
| `shortcut` | `Shortcut` |  | A key combination that runs the action. |
| `enabled` | `() => boolean` |  | When false, the action is hidden and its shortcut off. |
| `selected` | `() => boolean` |  | Makes the action checkable, with a check when true. |

### Registry

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `register` | `(...actions: Action[]) => () => void` |  | Adds actions and returns a function that removes them. Ids and shortcuts must be unique. |
| `unregister` | `(...actions: Action[]) => void` |  | Removes actions. |
| `call` | `(id: string) => void` |  | Runs an action by id. |
| `actions` | `Action[]` |  | Every registered action, newest first. |
