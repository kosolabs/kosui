# Input

> A single line of text, like a name or a search.

Inputs let people type a single line of text, like a name, an email address or a search.

## Examples

### Form field

Name an input with a `<label>`, and connect a hint with `aria-describedby`. Native validation, like `required` and `type="email"`, shows in the error color once someone has edited the field or tried to submit.

```svelte
<script lang="ts">
  import { Button, Input } from "kosui";

  const id = $props.id();
  let email = $state("");
  let subscribed = $state("");
</script>

<form
  class="flex w-full max-w-sm flex-col gap-1"
  onsubmit={(event) => {
    event.preventDefault();
    subscribed = email;
  }}
>
  <label for="{id}-email" class="text-sm font-medium">Email</label>
  <Input
    id="{id}-email"
    type="email"
    autocomplete="email"
    required
    aria-describedby="{id}-hint"
    bind:value={email}
  />
  <p id="{id}-hint" class="text-xs text-m3-on-surface-variant">
    We'll send the newsletter here.
  </p>
  <Button type="submit" variant="filled" class="mt-2 self-start">
    Subscribe
  </Button>
  <p class="text-sm" aria-live="polite">
    {subscribed ? `Subscribed ${subscribed}.` : "Not subscribed yet."}
  </p>
</form>
```

### Checked by your app

For errors your app finds, like a username that's taken, set `aria-invalid="true"` and point `aria-describedby` at the message.

```svelte
<script lang="ts">
  import { Input } from "kosui";

  const TAKEN = ["ada", "grace", "linus"];

  const id = $props.id();
  let username = $state("ada");
  let taken = $derived(TAKEN.includes(username.trim().toLowerCase()));
</script>

<div class="flex w-full max-w-sm flex-col gap-1">
  <label for="{id}-username" class="text-sm font-medium">Username</label>
  <Input
    id="{id}-username"
    autocomplete="username"
    aria-invalid={taken}
    aria-describedby="{id}-message"
    bind:value={username}
  />
  <p
    id="{id}-message"
    class={["text-xs", taken ? "text-m3-error" : "text-m3-on-surface-variant"]}
  >
    {taken ? `${username} is taken. Try another.` : "Letters and numbers only."}
  </p>
</div>
```

### Search

Without a visible label, name the input with `aria-label`. A placeholder isn't a name: it disappears as soon as someone types.

```svelte
<script lang="ts">
  import { Input } from "kosui";

  const TASKS = [
    "Write the release notes",
    "Review the design language",
    "Fix the flaky badge test",
    "Plan the input audit",
  ];

  let query = $state("");
  let matches = $derived(
    TASKS.filter((task) => task.toLowerCase().includes(query.toLowerCase())),
  );
</script>

<div class="flex w-full max-w-sm flex-col gap-3">
  <Input
    type="search"
    variant="filled"
    aria-label="Search tasks"
    placeholder="Search tasks"
    bind:value={query}
  />
  <ul class="flex flex-col gap-1 text-sm">
    {#each matches as task (task)}
      <li>{task}</li>
    {:else}
      <li class="text-m3-on-surface-variant">No tasks match.</li>
    {/each}
  </ul>
</div>
```

## Accessibility

- Input renders a native `<input>`. Give it a name with a `<label>` or `aria-label`; a placeholder isn't one.
- Focus draws a 2-pixel outline in the input's color, in every variant and color.
- At rest, the outlined variant's outline and the filled variant's bottom line contrast at least 3:1 with the input's background.
- Invalid inputs turn the error color: after someone edits a field that fails native validation, or whenever `aria-invalid` is `"true"`. Describe the error in text too, and connect it with `aria-describedby`.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string \| number` |  | Bindable. The input's value. |
| `variant` | `"outlined" \| "filled" \| "plain"` | `"outlined"` | An outline, a fill with a bottom line, or no container for inputs that sit in their own surface. |
| `color` | `"primary" \| "secondary" \| "tertiary" \| "error" \| "plain" \| "inherit"` | `"primary"` | The color of the focus outline. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | The row height: 32, 40, 48, 56 or 64 pixels. Text is 16 pixels up to `md`, so iOS doesn't zoom in on focus. Inputs line up with buttons of the same size. |
| `shape` | `"none" \| "xs" \| "sm" \| "md" \| "lg" \| "xl" \| "full"` | `"xs"` | Corner rounding. |
| `el` | `HTMLInputElement` |  | Bindable. The `<input>`. |
| `class` | `ClassValue` |  | Classes for the input. Your classes override the input's. |

Every other attribute, event handler and attachment passes through to the `<input>`, including `type`, `required`, `disabled` and `autocomplete`.
