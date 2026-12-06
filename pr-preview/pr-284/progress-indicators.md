# Progress

> Show that something is loading, and how far along.

Progress indicators show that something is loading: how far along it is when you know, or an endless animation when you don't. A ring fits in a small space, like a button. A bar spans the width of what's loading, like a card or a page.

## Examples

### Upload

Name the ring after what's loading, and show the percentage inside it.

```svelte
<script lang="ts">
  import { Button, CircularProgress } from "kosui";

  let progress: number | undefined = $state();

  function upload() {
    progress = 0;
    const timer = setInterval(() => {
      progress = Math.min((progress ?? 0) + 0.1, 1);
      if (progress === 1) clearInterval(timer);
    }, 300);
  }
</script>

<div class="flex flex-col items-center gap-3">
  <Button onclick={upload} disabled={progress !== undefined && progress < 1}>
    Upload report.pdf
  </Button>
  <CircularProgress
    progress={progress ?? 0}
    size="lg"
    aria-label="report.pdf upload"
  >
    {Math.round((progress ?? 0) * 100)}%
  </CircularProgress>
</div>
```

### Next to a message

When text already says what's happening, hide the spinner from screen readers and put the text in a `role="status"` region.

```svelte
<script lang="ts">
  import { CircularProgress } from "kosui";
</script>

<div role="status" class="flex items-center gap-2">
  <CircularProgress aria-hidden="true" />
  Loading tasks…
</div>
```

### Copying files

Name the bar after the text that counts what's done, with `aria-labelledby`.

```svelte
<script lang="ts">
  import { Button, LinearProgress } from "kosui";

  const TOTAL = 12;
  const id = $props.id();
  let copied = $state(0);

  function copy() {
    copied = 0;
    const timer = setInterval(() => {
      copied += 1;
      if (copied === TOTAL) clearInterval(timer);
    }, 250);
  }
</script>

<div class="flex w-full max-w-sm flex-col items-center gap-3">
  <Button onclick={copy} disabled={copied > 0 && copied < TOTAL}>
    Copy files
  </Button>
  <LinearProgress progress={copied / TOTAL} aria-labelledby={id} />
  <p {id} class="text-sm">Copied {copied} of {TOTAL} files</p>
</div>
```

## Accessibility

- Both indicators are progress bars named "Loading". Pass `aria-label` to say what's loading, or `aria-labelledby` to name one after text on the page.
- With `progress`, screen readers announce its value as a percentage. An indeterminate indicator has no value.
- When nearby text says what's loading, pass `aria-hidden="true"` so it isn't announced twice. Inside a button, this keeps the spinner out of the button's name.
- When someone asks for reduced motion, an indeterminate bar pulses in place instead of sliding.

## API

### CircularProgress

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `progress` | `number` |  | How far along it is, from 0 to 1. Leave it out for a spinner. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"sm"` | 16, 24, 32, 40 or 48 pixels, to fit inside a row of the same size. For a larger ring, use a size class, like `size-24`. |
| `color` | `"primary" \| "secondary" \| "tertiary" \| "error" \| "plain" \| "inherit"` | `"primary"` | The theme color of the ring, its track and its text. Use inherit inside buttons. |
| `aria-label` | `string` | `"Loading"` | What's loading, for screen readers. |
| `el` | `SVGSVGElement` |  | Bindable. The ring's `<svg>`. |
| `class` | `ClassValue` |  | Classes for the ring. Your classes override its own. |
| `children` | `Snippet` |  | Text in the middle, like a percentage. Screen readers announce the value instead. |

Every other attribute, event handler and attachment passes through to the ring's `<svg>`.

### LinearProgress

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `progress` | `number` |  | How far along it is, from 0 to 1. Leave it out for an indeterminate bar. |
| `color` | `"primary" \| "secondary" \| "tertiary" \| "error" \| "plain" \| "inherit"` | `"primary"` | The theme color of the bar and its track. |
| `aria-label` | `string` | `"Loading"` | What's loading, for screen readers. |
| `el` | `HTMLProgressElement` |  | Bindable. The bar's `<progress>`. |
| `class` | `ClassValue` |  | Classes for the bar, 4px tall and as wide as its container. Your classes override its own, like `h-2` for a thicker bar. |

Every other attribute, event handler and attachment passes through to the bar's `<progress>`.
