# Skeleton

> A placeholder in the shape of loading content.

Skeletons stand in for content while it loads, in roughly its shape, so the page doesn't jump when the content arrives.

## Examples

### Loading a profile

Mark the loading region with `aria-busy`, and swap the skeletons for the content when it arrives.

```svelte
<script lang="ts">
  import { Avatar, Button, Skeleton } from "kosui";

  let loading = $state(true);

  function reload() {
    loading = true;
    setTimeout(() => (loading = false), 2000);
  }

  reload();
</script>

<div class="flex flex-col items-center gap-4">
  <div
    aria-busy={loading}
    aria-label="Profile"
    role="region"
    class="flex w-72 items-center gap-3"
  >
    {#if loading}
      <Skeleton shape="full" class="size-10 shrink-0" />
      <div class="flex flex-1 flex-col gap-1 text-sm">
        <Skeleton class="w-2/3" />
        <Skeleton class="w-full" />
      </div>
    {:else}
      <Avatar class="shrink-0">AL</Avatar>
      <div class="flex flex-col gap-1 text-sm">
        <span class="font-medium">Ada Lovelace</span>
        <span class="text-m3-on-surface-variant">ada@example.com</span>
      </div>
    {/if}
  </div>
  <Button variant="text" onclick={reload} disabled={loading}>Reload</Button>
</div>
```

### Sized by content

Children set a skeleton's size without being shown or read, so a skeleton can match a button or a heading exactly.

```svelte
<script lang="ts">
  import { Button, Skeleton } from "kosui";
</script>

<div class="flex items-center gap-2">
  <Skeleton class="w-fit">
    <Button>Save changes</Button>
  </Skeleton>
  <Skeleton class="w-fit text-2xl">Ada Lovelace</Skeleton>
</div>
```

## Accessibility

- Skeletons are hidden from screen readers. Children only set the size; they're invisible and aren't read.
- Set `aria-busy="true"` on the region that's loading, and `false` once the content is in, so screen readers wait for the real content.
- The pulse stops for people who ask for reduced motion in their system settings.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `shape` | `"none" \| "xs" \| "sm" \| "md" \| "lg" \| "xl" \| "full"` | `"xs"` | Corner rounding. |
| `variant` | `"elevated" \| "filled" \| "tonal" \| "outlined" \| "plain" \| "text"` |  | A container style in place of the default surface background. |
| `color` | `"primary" \| "secondary" \| "tertiary" \| "error" \| "plain" \| "inherit"` |  | The theme color a variant uses. |
| `el` | `HTMLElement` |  | Bindable. The skeleton's `<div>`. |
| `class` | `ClassValue` |  | Classes for the skeleton, like its width and height. Without a height, it's one line of text tall. |
| `children` | `Snippet` |  | Content that sets the skeleton's size. It's invisible and isn't read. |

Every other attribute, event handler and attachment passes through to the skeleton's `<div>`.
