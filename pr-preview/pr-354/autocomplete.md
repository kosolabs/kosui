# Autocomplete

> Suggestions that appear while typing.

Autocomplete suggests values as someone types into a text field. Pass the suggestions that match what's typed as `options`; the list opens while typing and closes when there are none.

## Examples

### Objects and custom options

Options can be any type. `getOptionLabel` turns one into the text that fills the field, and the `option` snippet renders it in the list. `onSelect` receives the chosen option.

```svelte
<script lang="ts">
  import { Autocomplete } from "kosui";

  type Person = { name: string; email: string };

  const people: Person[] = [
    { name: "Ada Lovelace", email: "ada@example.com" },
    { name: "Alan Turing", email: "alan@example.com" },
    { name: "Grace Hopper", email: "grace@example.com" },
    { name: "Katherine Johnson", email: "katherine@example.com" },
    { name: "Margaret Hamilton", email: "margaret@example.com" },
  ];

  let query = $state("");
  let assignee: Person | undefined = $state();

  const matches = $derived(
    people.filter(({ name, email }) =>
      `${name} ${email}`.toLowerCase().includes(query.trim().toLowerCase()),
    ),
  );
</script>

<div class="flex w-full max-w-sm flex-col gap-2">
  <label class="flex flex-col gap-1 text-sm">
    Assignee
    <Autocomplete
      bind:value={query}
      options={matches}
      getOptionLabel={(person) => person.name}
      onSelect={(person) => (assignee = person)}
    >
      {#snippet option(person)}
        <span class="flex flex-col">
          {person.name}
          <span class="text-xs text-m3-on-surface-variant">{person.email}</span>
        </span>
      {/snippet}
    </Autocomplete>
  </label>
  <p class="text-sm">Assigned to {assignee?.email ?? "nobody"}</p>
</div>
```

### Search as you type

Options can come from a server. The list opens when results arrive, and Enter submits the form unless a suggestion is highlighted.

```svelte
<script lang="ts">
  import { Autocomplete } from "kosui";
  import { COUNTRIES } from "../countries.js";

  let query = $state("");
  let results: string[] = $state([]);
  let submitted = $state("");

  async function search(text: string): Promise<string[]> {
    await new Promise((resolve) => setTimeout(resolve, 300));
    const words = text.trim().toLowerCase();
    return words
      ? COUNTRIES.filter((name) => name.toLowerCase().includes(words))
      : [];
  }

  $effect(() => {
    const text = query;
    let current = true;
    search(text).then((found) => {
      if (current) results = found;
    });
    return () => (current = false);
  });
</script>

<form
  class="flex w-full max-w-sm flex-col gap-2"
  onsubmit={(event) => {
    event.preventDefault();
    submitted = query;
  }}
>
  <Autocomplete
    bind:value={query}
    options={results}
    type="search"
    aria-label="Search countries"
    placeholder="Search countries"
  />
  <p class="text-sm">Searched for: {submitted || "nothing yet"}</p>
</form>
```

## Accessibility

- The field is a `combobox` with `aria-expanded` and `aria-controls` pointing at a `listbox` of options, as in the ARIA combobox pattern. Label it with a `<label>` or `aria-label`.
- Focus stays in the field. Down and Up Arrow highlight options, and `aria-activedescendant` tells screen readers which one is highlighted.
- Enter or a click chooses the highlighted option, fills the field with its label and closes the list. With nothing highlighted, Enter submits the form.
- Escape closes the list without changing the field, and Tab or leaving the field closes it too.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `T[]` |  | The suggestions to show, already filtered by what's typed. The list closes when it's empty. |
| `value` | `string` | `""` | Bindable. The field's text, set to an option's label when it's chosen. |
| `getOptionLabel` | `(option: T) => string` | `String` | The text for an option. |
| `option` | `Snippet<[T]>` |  | Renders an option in the list. Defaults to its label. |
| `onSelect` | `(option: T) => void` |  | Called when an option is chosen. |
| `el` | `HTMLInputElement` |  | Bindable. The `<input>`. |

Autocomplete takes every Input prop, like `variant`, `size`, `shape` and `placeholder`, and passes other attributes and event handlers to the `<input>`.
