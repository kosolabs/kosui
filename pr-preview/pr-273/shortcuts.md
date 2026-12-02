# Shortcut

> Keyboard shortcuts that work on every platform.

A `Shortcut` is a key combination. It matches keyboard events and shows itself the way each platform writes it, and `ShortcutHint` displays it as keys. Use `mod` for the primary modifier: ⌘ on Apple devices and Ctrl everywhere else.

## Examples

### Handling a shortcut

`matches` checks a keyboard event, so a component can handle its own shortcuts in `onkeydown`. Show the shortcut next to the control it triggers so people can discover it.

```svelte
<script lang="ts">
  import { Button, Shortcut, ShortcutHint, Textarea } from "kosui";

  const send = new Shortcut({ key: "Enter", mod: true });
  let message = $state("");
  let sent = $state("");

  function submit() {
    sent = message;
    message = "";
  }
</script>

<div class="flex w-full max-w-md flex-col gap-2">
  <Textarea
    bind:value={message}
    aria-label="Message"
    placeholder="Write a message"
    onkeydown={(event) => {
      if (send.matches(event)) {
        event.preventDefault();
        submit();
      }
    }}
  />
  <div class="flex items-center justify-between gap-2">
    <p class="text-sm" aria-live="polite">{sent && `Sent: ${sent}`}</p>
    <Button variant="filled" onclick={submit}>
      Send <ShortcutHint shortcut={send} />
    </Button>
  </div>
</div>
```

### Recording a shortcut

`Shortcut.fromEvent` turns a key press into a shortcut, for settings that let people choose their own. Escape cancels.

```svelte
<script lang="ts">
  import { Button, events, Shortcut, ShortcutHint } from "kosui";

  const MODIFIERS = ["Alt", "Control", "Meta", "Shift"];

  let shortcut = $state(new Shortcut({ key: "k", mod: true }));
  let recording = $state(false);

  function onkeydown(event: KeyboardEvent) {
    if (MODIFIERS.includes(event.key)) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    if (event.key !== "Escape") {
      shortcut = Shortcut.fromEvent(event);
    }
    recording = false;
  }

  $effect(() => {
    if (recording) return events.on("keydown", onkeydown);
  });
</script>

<div class="flex w-full max-w-sm items-center gap-3">
  <span class="flex-1 text-sm">Search shortcut</span>
  <span class="text-sm text-m3-on-surface-variant" aria-live="polite">
    {#if recording}
      Press keys…
    {:else}
      <ShortcutHint {shortcut} />
    {/if}
  </span>
  <Button variant="outlined" onclick={() => (recording = !recording)}>
    {recording ? "Cancel" : "Change"}
  </Button>
</div>
```

For shortcuts that work anywhere in the app, register them as actions with the [Command Palette](https://kosui.kosolabs.com/command.md).

## Accessibility

- `ShortcutHint` renders `<kbd>` keys that are hidden from screen readers, plus visually hidden text like “Command+K” or “Ctrl+K”, so the keys are read by name rather than as symbols.
- Prefer shortcuts with a modifier. Single-key shortcuts like `?` collide with typing and with screen reader keys, so WCAG asks that people can turn them off or that they work only while the relevant control has focus. The Command Palette skips them while someone is typing in a field.
- Use `mod` rather than `meta` for app shortcuts. On Windows and Linux, `meta` is the Windows key, which the operating system reserves.
- Letters match whatever their case. When a key types a character outside ASCII, like Option+L (¬) on a Mac or Ctrl+K on a Russian layout, the physical key is matched instead. For shifted symbols, give the symbol and `shift`, like `{ key: "?", shift: true }`.

## API

### Shortcut

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `key` | `string` |  | The key's KeyboardEvent.key value, like k, ?, Enter or ArrowUp. |
| `mod` | `boolean` | `false` | ⌘ on Apple devices and Ctrl everywhere else. |
| `ctrl` | `boolean` | `false` | Control. |
| `alt` | `boolean` | `false` | Alt, or Option on Apple devices. |
| `shift` | `boolean` | `false` | Shift. |
| `meta` | `boolean` | `false` | ⌘ on Apple devices and the Windows key elsewhere. |

### Methods

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `matches` | `(event: KeyboardEvent) => boolean` |  | Whether a key press is this shortcut. |
| `equals` | `(other: Shortcut) => boolean` |  | Whether two shortcuts are the same keys on this platform. |
| `keys` | `() => string[]` |  | The keys to display, like ["⌘", "K"] or ["Ctrl", "K"]. |
| `toString` | `() => string` |  | The shortcut as text, like Command+K or Ctrl+K. |
| `Shortcut.fromEvent` | `(event: KeyboardEvent) => Shortcut` |  | The shortcut a key press makes. |
| `Shortcut.isChar` | `(event: KeyboardEvent) => boolean` |  | Whether a key press types a character, with no Ctrl, Alt or ⌘. |
| `Shortcut.ENTER, ESCAPE, …` | `Shortcut` |  | Common keys: ARROW_UP, ARROW_DOWN, ARROW_LEFT, ARROW_RIGHT, HOME, END, ENTER, ESCAPE, SPACE, TAB_FORWARD and TAB_BACKWARD. |

### ShortcutHint

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `shortcut` | `Shortcut` |  | The shortcut to show. |
| `el` | `HTMLElement` |  | Bindable. The outer <kbd>. |

Other attributes are passed to the outer `<kbd>`. Keys inherit the font size, so set `class="text-base"` to make them larger.
