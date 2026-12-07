# Tooltip

> A short label on hover or focus.

Tooltips show a short label or description when someone hovers over or focuses an element. Buttons take one directly with their `tooltip` prop.

## Examples

### Buttons

A string `tooltip` names an icon-only button and describes a button with a label. A snippet `tooltip` can hold richer content.

```svelte
<script lang="ts">
  import { Button, Shortcut, ShortcutHint } from "kosui";
  import { Copy, Send } from "@lucide/svelte";

  const send = new Shortcut({ key: "Enter", shift: true });
</script>

<div class="flex flex-wrap items-center gap-2">
  <Button icon={Copy} variant="plain" tooltip="Copy link" />
  <Button variant="tonal" tooltip="Saves a copy you can edit">Duplicate</Button>
  <Button icon={Send} variant="filled">
    Send
    {#snippet tooltip()}
      <span class="flex items-center gap-2">
        Send now
        <ShortcutHint shortcut={send} />
      </span>
    {/snippet}
  </Button>
</div>
```

### Any element

The `trigger` snippet receives props to spread on any element. Use one that takes keyboard focus, like a `<button>`, so keyboard users can reach the tooltip too.

```svelte
<script lang="ts">
  import { Tooltip } from "kosui";
</script>

<p class="text-sm">
  Shipping takes
  <Tooltip>
    {#snippet trigger(props)}
      <button
        {...props}
        type="button"
        class="cursor-help underline decoration-dotted underline-offset-4"
      >
        3–5 business days
      </button>
    {/snippet}
    Monday to Friday, excluding public holidays
  </Tooltip>
  after your order is confirmed.
</p>
```

### Click to show

With `click`, the trigger toggles the tooltip like a disclosure, with `aria-expanded`, and its content comes next in the tab order, so it can hold a link.

```svelte
<script lang="ts">
  import { Button, Link, Tooltip } from "kosui";
  import { Info } from "@lucide/svelte";
</script>

<div class="flex items-center gap-1 text-sm">
  Estimate: 5 points
  <Tooltip click rich placement="bottom-start">
    {#snippet trigger(props)}
      <Button
        {...props}
        icon={Info}
        variant="plain"
        size="xs"
        aria-label="About estimates"
      />
    {/snippet}
    <p class="max-w-56">
      Points measure effort, not time.
      <Link href="https://en.wikipedia.org/wiki/Story_point">
        Read about story points
      </Link>
    </p>
  </Tooltip>
</div>
```

## Accessibility

- A tooltip shows after a short delay when the pointer rests on its trigger, and right away when the trigger gets keyboard focus. While it's open, the trigger's `aria-describedby` points at it.
- The pointer can move onto a tooltip without it closing, and Escape closes it, as WCAG's Content on Hover or Focus requires.
- Hover works with a mouse or pen on any device, including touchscreen laptops; on touch, a long press shows it.
- Hover tooltips can't be reached with the keyboard, so keep their content to text. For links or actions, use `click`, or a Popover.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `trigger` | `Snippet<[TooltipTriggerProps]>` |  | The element the tooltip belongs to. Spread the props it receives onto that element. |
| `children` | `Snippet` |  | The tooltip's content. |
| `click` | `boolean` | `false` | Show and hide on click instead of hover and focus, like a disclosure. |
| `rich` | `boolean` | `false` | A larger surface for more than a short label. |
| `delay` | `number` | `500` | Milliseconds the pointer rests before it shows. |
| `placement` | `"top" \| "right" \| "bottom" \| "left", optionally with "-start" or "-end"` | `"top"` | Where the tooltip goes. It flips to stay on screen. |
| `open` | `boolean` | `false` | Bindable. Whether the tooltip is showing. |
| `anchorEl` | `HTMLElement` |  | The element to sit next to when there's no trigger snippet; show and hide it yourself with show(), hide() and cancel(). |
| `class` | `ClassValue` |  | Classes for the tooltip. |

Tooltip takes every Popover prop. Every other attribute passes through to the tooltip's `<div>`.
