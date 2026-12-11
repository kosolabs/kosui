# Avatar

> A person's picture, initials or icon.

Avatars show a person's picture, with initials or an icon when there's no picture or it fails to load.

## Examples

### Next to a name

When the person's name is right beside the avatar, leave out `alt` so screen readers don't read the name twice.

```svelte
<script lang="ts">
  import { Avatar } from "kosui";
  import { asset } from "$app/paths";
</script>

<div class="flex items-center gap-3">
  <Avatar src={asset("avatar-example.svg")} />
  <div class="flex flex-col">
    <span class="text-sm font-medium">Ada Lovelace</span>
    <span class="text-sm text-m3-on-surface-variant">ada@example.com</span>
  </div>
</div>
```

## Accessibility

- With `alt`, the avatar is an image named by it, whether it shows the picture or the fallback.
- Without `alt`, the avatar is decorative: the picture is hidden from screen readers, and fallback text is read as text.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `src` | `string` |  | The picture's URL. It's cropped to fill the avatar. When it's empty or fails to load, the avatar shows its children. |
| `alt` | `string` |  | The person's name, announced for the picture and the fallback alike. |
| `variant` | `"elevated" \| "filled" \| "tonal" \| "outlined" \| "plain" \| "text"` | `"tonal"` | The fallback's background style. |
| `color` | `"primary" \| "secondary" \| "tertiary" \| "error" \| "plain" \| "inherit"` | `"secondary"` | The theme color the fallback uses. |
| `shape` | `"none" \| "xs" \| "sm" \| "md" \| "lg" \| "xl" \| "full"` | `"full"` | Corner rounding. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"sm"` | The row height, on Button's scale: 32, 40, 48, 56 or 64 pixels. Fallback text scales with it. |
| `el` | `HTMLElement` |  | Bindable. The avatar's `<div>`. |
| `class` | `ClassValue` |  | Classes for the avatar. For a one-off size, use a height or size class like `size-16`. |
| `children` | `Snippet` |  | The fallback, like initials or an icon. |

Every other attribute, event handler and attachment passes through to the avatar's `<div>`.
