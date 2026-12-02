# Alert

> A short, important message.

Alerts show a short, important message, like an error or a change people need to know about.

## Examples

### Error

Alerts take any content, so add an icon or an action with `class` for the layout. Screen readers announce an alert as soon as it appears.

```svelte
<script lang="ts">
  import { Alert, Button } from "kosui";
  import { CircleAlert } from "@lucide/svelte";

  let failed = $state(false);
</script>

<div class="flex flex-col items-center gap-3">
  <Button variant="filled" onclick={() => (failed = true)}>Sign in</Button>
  {#if failed}
    <Alert color="error" class="flex items-center gap-3">
      <CircleAlert class="shrink-0" />
      <p class="flex-1">Sign-in failed. Check your connection and try again.</p>
      <Button variant="text" color="error" onclick={() => (failed = false)}>
        Dismiss
      </Button>
    </Alert>
  {/if}
</div>
```

### Status message

For news that shouldn't interrupt, like a confirmation, use `role="status"`: screen readers announce it when they finish what they're reading.

```svelte
<script lang="ts">
  import { Alert, Button } from "kosui";

  let saved = $state(false);
</script>

<div class="flex flex-col items-center gap-3">
  <Button onclick={() => (saved = true)}>Save draft</Button>
  {#if saved}
    <Alert role="status" variant="outlined" color="secondary">
      Draft saved.
    </Alert>
  {/if}
</div>
```

## Accessibility

- An alert has `role="alert"`, so screen readers interrupt what they're reading to announce it when it appears. Use it for errors and other urgent messages.
- For messages that can wait, pass `role="status"`, and screen readers announce it politely.
- Screen readers announce alerts that appear after the page loads. Render an alert when its message becomes true, rather than hiding and showing it with CSS.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"elevated" \| "filled" \| "tonal" \| "outlined" \| "plain" \| "text"` | `"tonal"` | How much attention the alert draws. |
| `color` | `"primary" \| "secondary" \| "tertiary" \| "error" \| "plain" \| "inherit"` | `"primary"` | The theme color the alert uses. |
| `shape` | `"none" \| "xs" \| "sm" \| "md" \| "lg" \| "xl" \| "full"` | `"md"` | Corner rounding. |
| `role` | `string` | `"alert"` | How screen readers announce it. Use "status" for messages that shouldn't interrupt. |
| `el` | `HTMLElement` |  | Bindable. The alert's `<div>`. |
| `class` | `ClassValue` |  | Classes for the alert. Your classes override the alert's. |
| `children` | `Snippet` |  | The message. |

Every other attribute, event handler and attachment passes through to the alert's `<div>`.
