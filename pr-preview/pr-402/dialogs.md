# Dialog

> Alerts, confirmations and prompts.

Dialogs ask a question or confirm an action before the page continues. Each has a title, a message and a row of actions. Call `getDialogs()` for an alert, a confirmation or a prompt, or render a `Dialog` for anything else.

## Examples

### Alert, confirm and prompt

Put `<DialogProvider>` around your app once, in the root `+layout.svelte`. Then `getDialogs()` returns `alert`, `confirm` and `prompt`, which work like the browser's own and return a promise with the answer.

```svelte
<script lang="ts">
  import { Button, getDialogs } from "kosui";
  import { Trash2 } from "@lucide/svelte";

  const dialogs = getDialogs();
  let project = $state("Quarterly plan");
  let status = $state("");

  async function remove() {
    const confirmed = await dialogs.confirm({
      icon: Trash2,
      title: "Delete project?",
      message: `${project} and its tasks will be deleted for everyone.`,
      acceptText: "Delete",
    });
    status = confirmed ? `Deleted ${project}` : "Kept";
  }

  async function rename() {
    const name = await dialogs.prompt({
      title: "Rename project",
      message: "Name",
      input: { value: project, required: true },
      acceptText: "Rename",
    });
    if (name) project = name;
  }

  async function share() {
    await dialogs.alert({
      title: "Link copied",
      message: "Anyone with the link can view this project.",
    });
    status = "Shared";
  }
</script>

<div class="flex flex-col items-center gap-3">
  <div class="flex flex-wrap justify-center gap-2">
    <Button variant="tonal" onclick={rename}>Rename</Button>
    <Button variant="tonal" onclick={share}>Share</Button>
    <Button variant="tonal" color="error" onclick={remove}>Delete</Button>
  </div>
  <p class="text-sm" aria-live="polite">
    Project: {project}{status && ` · ${status}`}
  </p>
</div>
```

### Choose between options

`show` takes any list of actions and resolves with the value of the one chosen, or `undefined` if the dialog is dismissed.

```svelte
<script lang="ts">
  import { Button, getDialogs } from "kosui";

  type Speed = "standard" | "express";

  const dialogs = getDialogs();
  let speed: Speed | undefined = $state();

  async function choose() {
    speed = await dialogs.show<Speed>({
      title: "Choose shipping",
      message: "Standard arrives in 5–7 days. Express arrives tomorrow.",
      actions: [
        { text: "Standard", value: "standard", variant: "plain" },
        { text: "Express", value: "express", variant: "filled", default: true },
      ],
    });
  }
</script>

<div class="flex flex-col items-center gap-3">
  <Button variant="tonal" onclick={choose}>Ship order</Button>
  <p class="text-sm" aria-live="polite">Shipping: {speed ?? "not chosen"}</p>
</div>
```

### Dialog with a form

A `Dialog` can hold a form, with its submit button among the actions. Here, cancelling with unsaved changes asks for confirmation in a second dialog on top of the first.

```svelte
<script lang="ts">
  import { Button, Dialog, Input } from "kosui";

  const id = $props.id();
  let open = $state(false);
  let confirming = $state(false);
  let name = $state("Ada Lovelace");
  let draft = $state("");
</script>

<div class="flex flex-col items-center gap-3">
  <Button
    variant="tonal"
    onclick={() => {
      draft = name;
      open = true;
    }}
  >
    Edit profile
  </Button>
  <p class="text-sm" aria-live="polite">Name: {name}</p>
</div>

<Dialog bind:open title="Edit profile">
  <form
    id="{id}-form"
    onsubmit={(event) => {
      event.preventDefault();
      name = draft;
      open = false;
    }}
  >
    <label class="flex flex-col gap-1">
      Name
      <Input bind:value={draft} required />
    </label>
  </form>
  {#snippet actions()}
    <Button
      variant="plain"
      onclick={() => {
        if (draft === name) open = false;
        else confirming = true;
      }}
    >
      Cancel
    </Button>
    <Button type="submit" form="{id}-form" variant="filled">Save</Button>
  {/snippet}
</Dialog>

<Dialog
  bind:open={confirming}
  title="Discard changes?"
  onSelect={(discard) => {
    if (discard) open = false;
  }}
>
  Your edits to the profile will be lost.
  {#snippet actions(select)}
    <Button variant="plain" onclick={() => select(false)}>Keep editing</Button>
    <Button variant="filled" onclick={() => select(true)}>Discard</Button>
  {/snippet}
</Dialog>
```

## Accessibility

- The `title` renders as a heading and names the dialog. Give a dialog without a title an `aria-label`. Alerts, confirmations and prompts also use their message as the description.
- Focus moves to the action marked as the default, or the first field or action, and returns to the button that opened the dialog when it closes, even when dialogs close together.
- Escape, a click on the backdrop, and Android's back gesture dismiss a dialog: `onSelect` gets `undefined`, `confirm` resolves `false`, and `prompt` resolves `undefined`.
- A prompt's field is a form: Enter submits it, and its validation, like `required`, applies.
- Dialog is built on Modal, so the page behind it is inert and nothing animates when reduced motion is requested.

## API

### Dialog

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | `false` | Bindable. Whether the dialog is showing. |
| `title` | `string` |  | The heading, which also names the dialog. |
| `icon` | `LucideIcon` |  | An icon above the title, which centers the title. |
| `actions` | `Snippet<[select: (value: T \| undefined) => void]>` |  | The buttons along the bottom. Call select to close the dialog with a value. |
| `onSelect` | `(value: T \| undefined) => void` |  | Called when the dialog closes through select, or with undefined when it's dismissed. |
| `shape` | `"none" \| "xs" \| "sm" \| "md" \| "lg" \| "xl" \| "full"` | `"xl"` | The corner radius. |
| `el` | `HTMLDialogElement` |  | Bindable. The `<dialog>`. |
| `children` | `Snippet` |  | The message or other content. |

Every other Modal prop, attribute and event handler passes through to the `<dialog>`.

### getDialogs()

Each method takes an `icon`, a `title` and a `message` (a string or snippet), plus the options below. A request made while a dialog is showing waits for it to close.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `alert` | `({ acceptText? }) => Promise<void>` |  | Shows a message with an OK button. |
| `confirm` | `({ cancelText?, acceptText? }) => Promise<boolean>` |  | Asks to go ahead. Resolves true for OK, false for Cancel or dismissal. |
| `prompt` | `({ input?, cancelText?, acceptText? }) => Promise<string \| undefined>` |  | Asks for a value. input takes Input props, like value, type and required. Resolves undefined when cancelled. |
| `show` | `<T>({ actions: DialogAction<T>[] }) => Promise<T \| undefined>` |  | Offers any actions, each { text, value, default?, variant?, color?, shape? }. default gives it focus. |
