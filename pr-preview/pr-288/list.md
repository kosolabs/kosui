# List

> Rows of related items, like files or people.

A list shows rows of related items, like files, people or settings. It's Material 3's list: each `ListItem` has a headline, optional supporting text under it, and content before and after, like an icon, an [Avatar](https://kosui.kosolabs.com/avatar.md), a button or a [Switch](https://kosui.kosolabs.com/switch.md). A row with an `href` is a link.

## Examples

### Links with actions

With `href`, the headline, supporting text and leading content are one link. Trailing content stays outside the link, so it can hold buttons; name each after its row, like "Delete Clair de lune". Draw lines between rows with `divide-y` on the list.

```svelte
<script lang="ts">
  import { Button, List, ListItem } from "kosui";
  import { Pencil, Trash2 } from "@lucide/svelte";

  let pieces = $state([
    { id: "1", title: "Clair de lune", composer: "Claude Debussy" },
    { id: "2", title: "Gymnopédie No. 1", composer: "Erik Satie" },
    { id: "3", title: "Spiegel im Spiegel", composer: "Arvo Pärt" },
  ]);

  function remove(id: string) {
    pieces = pieces.filter((piece) => piece.id !== id);
  }
</script>

<List
  aria-label="Pieces"
  class="w-full max-w-md divide-y overflow-hidden rounded-md border py-0"
>
  {#each pieces as piece (piece.id)}
    <ListItem href="#piece-{piece.id}" supporting={piece.composer}>
      {piece.title}
      {#snippet trailing()}
        <Button
          variant="plain"
          icon={Pencil}
          aria-label="Rename {piece.title}"
        />
        <Button
          variant="plain"
          icon={Trash2}
          aria-label="Delete {piece.title}"
          onclick={() => remove(piece.id)}
        />
      {/snippet}
    </ListItem>
  {:else}
    <li class="p-4 text-sm text-m3-on-surface-variant">No pieces left.</li>
  {/each}
</List>
```

### People

Leading content sits before the text, like an avatar. Trailing content can be text too, like a role.

```svelte
<script lang="ts">
  import { Avatar, List, ListItem } from "kosui";

  const PEOPLE = [
    { name: "Ada Lovelace", email: "ada@example.com", role: "Owner" },
    { name: "Grace Hopper", email: "grace@example.com", role: "Editor" },
    { name: "Alan Turing", email: "alan@example.com", role: "Viewer" },
  ];

  const initials = (name: string) =>
    name
      .split(" ")
      .map((word) => word[0])
      .join("");
</script>

<List aria-label="Members" class="w-full max-w-sm">
  {#each PEOPLE as person (person.email)}
    <ListItem supporting={person.email}>
      {#snippet leading()}
        <Avatar size="md">{initials(person.name)}</Avatar>
      {/snippet}
      {person.name}
      {#snippet trailing()}{person.role}{/snippet}
    </ListItem>
  {/each}
</List>
```

### Settings

A control in a row needs a name. Here each switch is named by its row's headline with `aria-labelledby`.

```svelte
<script lang="ts">
  import { List, ListItem, Switch } from "kosui";
  import { Bell, Moon, Wifi } from "@lucide/svelte";

  const id = $props.id();
  let settings = $state([
    {
      key: "wifi",
      name: "Wi-Fi",
      detail: "Home network",
      icon: Wifi,
      on: true,
    },
    {
      key: "notifications",
      name: "Notifications",
      detail: "Sounds and banners",
      icon: Bell,
      on: false,
    },
    {
      key: "dark",
      name: "Dark theme",
      detail: "After sunset",
      icon: Moon,
      on: false,
    },
  ]);
</script>

<List aria-label="Settings" class="w-full max-w-sm divide-y">
  {#each settings as setting (setting.key)}
    <ListItem supporting={setting.detail}>
      {#snippet leading()}<setting.icon />{/snippet}
      <span id="{id}-{setting.key}">{setting.name}</span>
      {#snippet trailing()}
        <Switch
          bind:checked={setting.on}
          aria-labelledby="{id}-{setting.key}"
        />
      {/snippet}
    </ListItem>
  {/each}
</List>
```

## Accessibility

- List renders a native `<ul>` with `role="list"`, which Safari otherwise drops from a list without bullets. Screen readers announce how many items it has. Name it with `aria-label` when there's more than one list on the page.
- Each `ListItem` is an `<li>`. With `href`, its headline, supporting text and leading content are one `<a>`, so the link's name is the headline and supporting text.
- Trailing content isn't part of the link, so buttons and switches there are reached with Tab after it, and never nested inside it.
- Icons in leading content are decorative; the headline names the row.

## API

### List

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `Snippet` |  | The list's `ListItem`s. |
| `el` | `HTMLElement` |  | Bindable. The `<ul>`. |
| `class` | `ClassValue` |  | Classes for the list, like `divide-y` for lines between rows. Your classes override the list's. |

Every other attribute, event handler and attachment passes through to the `<ul>`.

### ListItem

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `Snippet` |  | The headline. |
| `supporting` | `string \| Snippet` |  | Text under the headline, like a date or an email. |
| `leading` | `Snippet` |  | Content before the text, like an icon or an avatar. |
| `trailing` | `Snippet` |  | Content after the text, like a count, a button or a switch. It isn't part of the link. |
| `href` | `string` |  | Makes the headline, supporting text and leading content a link. |
| `el` | `HTMLElement` |  | Bindable. The `<li>`. |
| `class` | `ClassValue` |  | Classes for the `<li>`. Your classes override the item's. |

Every other attribute, event handler and attachment passes through to the `<li>`.
