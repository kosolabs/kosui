# Toast

> A brief message about something that just happened.

A toast is a brief message at the bottom of the screen about something that just happened, like "Message archived". It's Material 3's snackbar. It can offer one action, like Undo, and goes away on its own. It doesn't take focus or block the page, so people can keep working. Put `<ToastProvider>` around your app once, in the root `+layout.svelte`, and call `getToasts().show()` from anywhere inside it.

## Examples

### Undo

`show` returns a promise that resolves with `true` if someone chose the action, `false` if they dismissed the toast, and `undefined` if it timed out. Do the work right away and undo it if asked, rather than waiting for the toast to go.

```svelte
<script lang="ts">
  import { Button, getToasts, List, ListItem } from "kosui";
  import { Trash2 } from "@lucide/svelte";

  const toasts = getToasts();
  let files = $state(["Budget.xlsx", "Roadmap.pdf", "Team photo.jpg"]);

  async function remove(file: string) {
    const index = files.indexOf(file);
    files = files.filter((other) => other !== file);
    const undone = await toasts.show({
      message: `Deleted ${file}`,
      action: "Undo",
    });
    if (undone) files = files.toSpliced(index, 0, file);
  }
</script>

<List aria-label="Files" class="w-full max-w-sm">
  {#each files as file (file)}
    <ListItem>
      {file}
      {#snippet trailing()}
        <Button
          variant="plain"
          icon={Trash2}
          aria-label="Delete {file}"
          onclick={() => remove(file)}
        />
      {/snippet}
    </ListItem>
  {:else}
    <li class="px-4 py-2 text-sm text-m3-on-surface-variant">No files.</li>
  {/each}
</List>
```

### Withdraw

When what a toast offers goes away, abort its `signal`. The toast closes, or never shows if it's still waiting, and `show` resolves `undefined`.

```svelte
<script lang="ts">
  import { Button, getToasts } from "kosui";

  const toasts = getToasts();
  let sharing: AbortController | undefined = $state();
  let status = $state("Nothing shared yet");

  async function share() {
    sharing ??= new AbortController();
    status = "Sam is sharing Roadmap.pdf";
    const opened = await toasts.show({
      message: "Sam shared Roadmap.pdf",
      action: "Open",
      signal: sharing.signal,
    });
    if (opened) status = "Opened Roadmap.pdf";
  }

  function stopSharing() {
    sharing?.abort();
    sharing = undefined;
    status = "Sam stopped sharing Roadmap.pdf";
  }
</script>

<div class="flex flex-col items-center gap-3">
  <div class="flex gap-2">
    <Button variant="filled" onclick={share}>Share as Sam</Button>
    <Button variant="outlined" onclick={stopSharing} disabled={!sharing}>
      Stop sharing
    </Button>
  </div>
  <p class="text-sm" aria-live="polite">{status}</p>
</div>
```

### In a dialog

A toast shown while a Dialog, Drawer or other Modal is open appears inside it, so its action can still be reached: a modal makes the rest of the page inert.

```svelte
<script lang="ts">
  import { Button, Dialog, getToasts, Input } from "kosui";

  const toasts = getToasts();
  let open = $state(false);
  let invited: string[] = $state([]);

  async function invite(
    event: SubmitEvent & { currentTarget: HTMLFormElement },
  ) {
    event.preventDefault();
    const form = event.currentTarget;
    const person = String(new FormData(form).get("email"));
    form.reset();
    invited = [...invited, person];
    const undone = await toasts.show({
      message: `Invited ${person}`,
      action: "Undo",
    });
    if (undone) invited = invited.filter((other) => other !== person);
  }
</script>

<div class="flex flex-col items-center gap-3">
  <Button variant="tonal" onclick={() => (open = true)}>Invite people</Button>
  <p class="text-sm" aria-live="polite">
    {invited.length ? `Invited ${invited.join(", ")}` : "No one invited yet"}
  </p>
</div>

<Dialog bind:open title="Invite people">
  <form class="flex items-end gap-2" onsubmit={invite}>
    <label class="flex grow flex-col gap-1">
      Email
      <Input type="email" name="email" required />
    </label>
    <Button type="submit" variant="tonal">Invite</Button>
  </form>
  {#snippet actions()}
    <Button variant="filled" onclick={() => (open = false)}>Done</Button>
  {/snippet}
</Dialog>
```

## Accessibility

- The message is announced by a `role="status"` live region that's always on the page, so screen readers read it when it changes without moving focus. The action and dismiss buttons aren't part of the announcement.
- Toasts appear in a region named "Notifications", so screen reader users can find one to act on it.
- In the tab order, a toast comes right after whatever had focus when it appeared, so Tab reaches its action from there. When a toast that has focus goes away, focus goes back to where it came from.
- The timer pauses while the pointer is over the toast or focus is inside it, so people have time to read it and reach its action. Escape dismisses it while it has focus.
- Toasts show one at a time; more wait their turn.
- Don't put anything only in a toast that people need later. Anything with an action should also be possible some other way, since a toast can time out before someone reaches it.
- With reduced motion, toasts appear and disappear without sliding.

## API

### ToastProvider

Shows the toasts for everything inside it. Put it around your app once.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `Snippet` |  | Your app. |

### getToasts().show(options)

Shows a toast, after any already showing or waiting. Returns `Promise<boolean | undefined>`: `true` if someone chose the action, `false` if they dismissed the toast, and `undefined` if it timed out or was withdrawn.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `message` | `string` |  | What happened, in a short sentence. |
| `action` | `string` |  | The label of a button, like "Undo" or "Retry". |
| `duration` | `number` | `5000` | How long the toast shows, in milliseconds, not counting while the pointer or focus is on it. `Infinity` keeps it until it's dismissed. |
| `signal` | `AbortSignal` |  | Withdraws the toast when aborted, whether it's showing or waiting. |
