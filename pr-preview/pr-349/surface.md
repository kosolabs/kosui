# Surface

> A container that speaks the design language.

A Surface is a `<div>` that speaks the [design language](https://kosui.kosolabs.com/design-language.md): it takes `variant`, `color` and `shape`, and everything else is yours to set with `class`. Cards, panels and labels are surfaces, and so are Alert, Avatar, Chip and Skeleton, which are built on it.

## Examples

### Card

A surface that groups content people navigate to can be a landmark: give it `role="region"` and name it after its heading.

```svelte
<script lang="ts">
  import { Button, Surface } from "kosui";

  const id = $props.id();
</script>

<Surface
  variant="elevated"
  shape="md"
  role="region"
  aria-labelledby="{id}-title"
  class="flex max-w-sm flex-col gap-2 p-4"
>
  <h3 id="{id}-title" class="text-lg font-medium">Weekly report</h3>
  <p class="text-sm">12 tasks done, 3 in progress and 1 blocked.</p>
  <Button variant="tonal" class="self-end">Open report</Button>
</Surface>
```

### Labels

Small surfaces make labels. Layout, padding and text size come from `class`.

```svelte
<script lang="ts">
  import { Surface } from "kosui";
</script>

<div class="flex items-center gap-2">
  <span class="font-medium">Sync engine</span>
  <Surface variant="tonal" color="tertiary" shape="full" class="px-2 text-xs">
    Beta
  </Surface>
  <Surface variant="filled" color="secondary" shape="xs" class="px-1 text-xs">
    +3
  </Surface>
</div>
```

## Accessibility

- A surface is a `<div>` with no role, so on its own it adds nothing for screen readers. Give it a role when it means something, like `role="region"` with `aria-labelledby`.
- The `filled` and `tonal` variants set the text color with the background, from your theme's matching "on" color, so text stays readable.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"elevated" \| "filled" \| "tonal" \| "outlined" \| "plain" \| "text"` |  | The surface's container style. Without one, the surface has no background or outline. |
| `color` | `"primary" \| "secondary" \| "tertiary" \| "error" \| "plain" \| "inherit"` |  | The theme color the surface uses. |
| `shape` | `"none" \| "xs" \| "sm" \| "md" \| "lg" \| "xl" \| "full"` |  | Corner rounding. |
| `el` | `HTMLElement` |  | Bindable. The surface's `<div>`. |
| `class` | `ClassValue` |  | Classes for the surface. Your classes override the surface's. |
| `children` | `Snippet` |  | The surface's content. |

Every other attribute, event handler and attachment passes through to the surface's `<div>`.
