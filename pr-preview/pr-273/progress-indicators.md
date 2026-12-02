# Progress

> Show that something is loading, and how far along.

Circular progress shows that something is loading: how far along it is when you know, or a spinner when you don't.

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

## Accessibility

- The ring is a progress bar named "Loading". Pass `aria-label` to say what's loading.
- With `progress`, screen readers announce its value as a percentage. A spinner has no value.
- When nearby text says what's loading, pass `aria-hidden="true"` so it isn't announced twice. Inside a button, this keeps the spinner out of the button's name.

## API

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
