# Badge

> A count or status on the corner of an element.

Badges show a count or status on the corner of another element, like unread messages on an inbox button.

## Examples

### Unread count

Put the count in the button's name, so screen readers announce it with the button, and hide the badge itself with `aria-hidden`. An empty `content` hides the badge.

```svelte
<script lang="ts">
  import { Badge, Button } from "kosui";
  import { Inbox } from "@lucide/svelte";

  let unread = $state(3);
</script>

<div class="flex items-center gap-4">
  <Badge content={unread ? String(unread) : ""} aria-hidden="true">
    <Button
      variant="plain"
      icon={Inbox}
      aria-label={unread ? `Inbox, ${unread} unread` : "Inbox"}
      onclick={() => (unread = 0)}
    />
  </Badge>
  <Button variant="text" onclick={() => unread++}>Receive a message</Button>
</div>
```

### Status on an avatar

Pass a `content` snippet to show an icon instead of text.

```svelte
<script lang="ts">
  import { Avatar, Badge } from "kosui";
  import { Crown } from "@lucide/svelte";
</script>

<Badge variant="filled" color="tertiary" class="px-0.5" title="Premium member">
  <Avatar>AL</Avatar>
  {#snippet content()}
    <Crown size={12} aria-hidden="true" />
  {/snippet}
</Badge>
```

## Accessibility

- A badge is separate text after its element, so a screen reader reads it apart from the element it labels. Put what the badge says in the element's name, like `aria-label="Inbox, 3 unread"`, and give the badge `aria-hidden="true"`.
- Don't rely on the badge's color alone to carry meaning; say it in the element's name too.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `content` | `string \| Snippet` |  | What the badge shows. When empty, the badge isn't rendered. |
| `variant` | `"elevated" \| "filled" \| "tonal" \| "outlined" \| "plain" \| "text"` | `"filled"` | How much attention the badge draws. |
| `color` | `"primary" \| "secondary" \| "tertiary" \| "error" \| "plain" \| "inherit"` | `"error"` | The theme color the badge uses. |
| `verticalAlignment` | `"top" \| "bottom"` | `"top"` | Which edge of the element the badge sits on. |
| `horizontalAlignment` | `"left" \| "right"` | `"right"` | Which side of the element the badge sits on. |
| `el` | `HTMLElement` |  | Bindable. The badge's `<span>`. |
| `class` | `ClassValue` |  | Classes for the badge. Your classes override the badge's. |
| `children` | `Snippet` |  | The element the badge sits on. |

Every other attribute, event handler and attachment passes through to the badge's `<span>`.
