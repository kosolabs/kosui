# Toast

> A brief message about something that just happened.

A toast is a brief message at the bottom of the screen about something that just happened, like "Message archived". It's Material 3's snackbar. It can offer one action, like Undo, and goes away on its own. It doesn't take focus or block the page, so people can keep working. Put `<ToastProvider>` around your app once, in the root `+layout.svelte`, and call `getToasts().show()` from anywhere inside it.

## Examples

### Undo

`show` returns a promise that resolves with `true` if someone chose the action, and `false` if the toast timed out or was dismissed. Do the work right away and undo it if asked, rather than waiting for the toast to go.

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

## Accessibility

- The message is announced by a `role="status"` live region that's always on the page, so screen readers read it when it changes without moving focus. The action and dismiss buttons aren't part of the announcement.
- Toasts appear in a region named "Notifications", so screen reader users can find one to act on it.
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

Shows a toast, after any already showing or waiting. Returns `Promise<boolean>`: `true` if someone chose the action.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `message` | `string` |  | What happened, in a short sentence. |
| `action` | `string` |  | The label of a button, like "Undo" or "Retry". |
| `duration` | `number` | `5000` | How long the toast shows, in milliseconds, not counting while the pointer or focus is on it. `Infinity` keeps it until it's dismissed. |
