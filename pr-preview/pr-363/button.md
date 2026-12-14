# Button

> Take an action, like saving or deleting.

Buttons let people take an action, like saving a form, opening a dialog or deleting an item. Give a button an `href` when navigation should look like a button; for links in text, use a [Link](https://kosui.kosolabs.com/links.md).

## Choosing a variant

Variants set how much attention a button draws. Give each view one clearly most important action, and step down in emphasis from there.

| Variant | Use it for |
| --- | --- |
| `filled` | The main action in a view, like Save or Submit. Use one per view. |
| `tonal` | Secondary actions that still need weight, often next to a filled button. |
| `elevated` | Like tonal, with a shadow that separates it from busy or patterned backgrounds. |
| `outlined` | The default. Medium emphasis for actions that matter but aren't the main one. |
| `plain` | Low emphasis with no container until hover. Good for Cancel, toolbars and icon buttons. |
| `text` | The lightest touch: text with a faint tint on hover, for actions inside dense layouts. |

## Choosing a color

Colors come from your theme. Each variant starts with Material 3's color for it; reach for the others to separate kinds of actions, not for decoration.

| Color | Use it for |
| --- | --- |
| `primary` | The default, for most actions. |
| `secondary` | Less prominent actions, in your theme's secondary color. |
| `tertiary` | Contrasting accents, in your theme's tertiary color. |
| `error` | Destructive actions, like Delete. |
| `plain` | Neutral actions that shouldn't draw the eye, like toolbar icons. |
| `inherit` | Matches the surrounding text color, for buttons inside colored content. |

## Examples

### Dialog actions

Pair one filled button for the action with a plain button to back out.

```svelte
<script lang="ts">
  import { Button } from "kosui";
</script>

<div class="flex justify-end gap-2">
  <Button variant="plain">Cancel</Button>
  <Button variant="filled">Save</Button>
</div>
```

### Destructive action

Use the error color, and say exactly what will be deleted.

```svelte
<script lang="ts">
  import { Button } from "kosui";
  import { Trash2 } from "@lucide/svelte";
</script>

<Button variant="filled" color="error" icon={Trash2}>Delete project</Button>
```

### Icon buttons

Icon-only buttons need a name. A string `tooltip` provides one, and shows it on hover and keyboard focus.

```svelte
<script lang="ts">
  import { Button } from "kosui";
  import { Bold, Italic, Underline } from "@lucide/svelte";
</script>

<div role="group" aria-label="Text style" class="flex gap-1">
  <Button variant="plain" icon={Bold} tooltip="Bold" />
  <Button variant="plain" icon={Italic} tooltip="Italic" />
  <Button variant="plain" icon={Underline} tooltip="Underline" />
</div>
```

### Submitting a form

Buttons default to `type="button"`, unlike HTML. Set `type="submit"` on the button that submits a form.

```svelte
<script lang="ts">
  import { Button, Input } from "kosui";

  let email = $state("");
  let subscribed = $state("");

  function subscribe(event: SubmitEvent) {
    event.preventDefault();
    subscribed = email;
  }
</script>

<form class="flex flex-col items-center gap-3" onsubmit={subscribe}>
  <div class="flex flex-wrap justify-center gap-2">
    <Input
      type="email"
      aria-label="Email"
      placeholder="you@example.com"
      required
      bind:value={email}
    />
    <Button type="submit" variant="filled">Subscribe</Button>
  </div>
  <p class="text-sm" aria-live="polite">
    {subscribed ? `Subscribed ${subscribed}` : "Not subscribed yet"}
  </p>
</form>
```

### Showing progress

Compose a `CircularProgress` inside the label. Keeping the button enabled and ignoring repeat presses keeps keyboard focus in place, which disabling it would lose.

```svelte
<script lang="ts">
  import { Button, CircularProgress } from "kosui";

  let saving = $state(false);

  async function save() {
    if (saving) return;
    saving = true;
    await new Promise((resolve) => setTimeout(resolve, 1500));
    saving = false;
  }
</script>

<Button variant="filled" aria-busy={saving} onclick={save}>
  {#if saving}
    <CircularProgress size="xs" color="inherit" aria-hidden="true" />
  {/if}
  {saving ? "Saving…" : "Save"}
</Button>
```

### Navigating

With an `href`, Button renders a link. Use it for navigation that should stand out, like a call to action. It keeps link semantics: Enter follows it, and it appears in a screen reader's list of links.

```svelte
<script lang="ts">
  import { Button } from "kosui";
</script>

<Button href="https://svelte.dev/docs/svelte" variant="filled">
  Get started
</Button>
```

## Accessibility

- Button renders a native `<button>`, so Enter and Space activate it and it works inside forms. With an `href`, it renders a native `<a>` instead.
- A focus ring appears for keyboard focus only, not after a mouse click.
- `disabled` removes the button from the tab order.
- Give every icon-only button a name, with a string `tooltip` or an `aria-label`.
- A `tooltip` appears on hover and keyboard focus, and screen readers announce it as the button's description.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"elevated" \| "filled" \| "tonal" \| "outlined" \| "plain" \| "text"` | `"outlined"` | How much attention the button draws. |
| `color` | `"primary" \| "secondary" \| "tertiary" \| "error" \| "plain" \| "inherit"` |  | The theme color the button uses. Each variant defaults to Material 3's: `"secondary"` for tonal, `"plain"` for outlined and plain, and `"primary"` for the rest. |
| `shape` | `"none" \| "xs" \| "sm" \| "md" \| "lg" \| "xl" \| "full"` | `"full"` | Corner rounding. |
| `href` | `string` |  | Renders an `<a>` that navigates there, instead of a `<button>`. |
| `icon` | `LucideIcon` |  | An icon shown before the label. |
| `badge` | `string \| Snippet` |  | A [Badge](https://kosui.kosolabs.com/badge.md) on the icon's corner, like a count. Needs an `icon`. Put the count in the button's name too, like `aria-label="Inbox, 3 unread"`. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"sm"` | The row height: 32, 40, 48, 56 or 64 pixels, with text and icon to match. Buttons, inputs and other controls of the same size line up. Icon-only buttons are square. |
| `tooltip` | `string \| Snippet` |  | Shown on hover and keyboard focus. A string tooltip also names an icon-only button. |
| `type` | `"button" \| "submit" \| "reset"` | `"button"` | Unlike HTML, defaults to `button`. Set `submit` to submit a form. Not used with `href`. |
| `el` | `HTMLElement` |  | Bindable. The rendered `<button>`, or `<a>` with `href`. |
| `class` | `ClassValue` |  | Strings, arrays or objects, like Svelte's `class` attribute. Your classes override the button's. |
| `children` | `Snippet` |  | The label. |

Every other attribute of the rendered element (`<button>`, or `<a>` with `href`), every event handler and every attachment passes through to it.

## Advanced

### Reaching the element

Attachments passed to Button reach its `<button>`. Use `{@attach}` to run code with the element, or `bind:el` to keep a reference to it.

```svelte
<script lang="ts">
  import { Button } from "kosui";

  let width = $state(0);

  function measure(node: HTMLElement) {
    const observer = new ResizeObserver(() => (width = node.offsetWidth));
    observer.observe(node);
    return () => observer.disconnect();
  }
</script>

<Button {@attach measure}>Measure me</Button>
<p class="w-full text-center text-sm">This button is {width}px wide.</p>
```

### Wrapping Button

To make your own button, spread the remaining props onto Button. Labels, handlers, classes and attachments all pass through, and your defaults can still be overridden.

```svelte
<script lang="ts">
  import { Button, type ButtonProps } from "kosui";

  let { el = $bindable(), ...props }: ButtonProps = $props();
</script>

<Button bind:el variant="filled" {...props} />
```
