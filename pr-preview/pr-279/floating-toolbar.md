# Floating Toolbar

> Tools that float above the page and can be dragged aside.

A floating toolbar holds an app's tools above its content, like the pens in a drawing app. It's Material 3's floating toolbar, and like the tool palette on an iPad, people can drag it by its grip. When they let go, it snaps to the nearest corner or the middle of an edge, so it doesn't settle over their work. It stays 16 pixels inside the window, and keeps its corner when the window changes shape, like when a tablet turns.

## Examples

### An ink palette

`place` is where the toolbar sits, from 0 to 1 across and down the room the window leaves it, so `{ x: 0.5, y: 1 }` is the bottom center. It changes when a drag ends or an arrow key moves the toolbar, not on every move, so bind it with a getter and setter to save it, here in `localStorage`. To show or hide the toolbar, render it or don't. With `orientation="auto"`, the palette turns vertical in the middle of the left or right edge. The `children` snippet receives the orientation, so the Toggle Group inside can turn with it.

```svelte
<script lang="ts">
  import {
    Button,
    FloatingToolbar,
    Switch,
    ToggleButton,
    ToggleGroup,
  } from "kosui";
  import { Eraser, Highlighter, Pen, Undo2 } from "@lucide/svelte";

  const KEY = "kosui-example.palette";

  let place = $state(
    JSON.parse(localStorage.getItem(KEY) ?? "null") ?? { x: 1, y: 0.5 },
  );
  let shown = $state(false);
  let tool = $state("pen");

  function keep(to: { x: number; y: number }) {
    place = to;
    localStorage.setItem(KEY, JSON.stringify(to));
  }
</script>

<div class="flex flex-col items-center gap-4">
  <label class="flex items-center gap-3 text-sm">
    <Switch bind:checked={shown} />
    Show the palette
  </label>
  <p class="text-sm" aria-live="polite">
    Kept place: x {place.x}, y {place.y}
  </p>
</div>

{#if shown}
  <FloatingToolbar
    aria-label="Palette"
    orientation="auto"
    bind:place={() => place, keep}
  >
    {#snippet children(orientation)}
      <ToggleGroup bind:value={tool} {orientation} aria-label="Tool">
        <ToggleButton value="pen" aria-label="Pen">
          <Pen size={18} />
        </ToggleButton>
        <ToggleButton value="highlighter" aria-label="Highlighter">
          <Highlighter size={18} />
        </ToggleButton>
        <ToggleButton value="eraser" aria-label="Eraser">
          <Eraser size={18} />
        </ToggleButton>
      </ToggleGroup>
      <Button variant="plain" icon={Undo2} tooltip="Undo" />
    {/snippet}
  </FloatingToolbar>
{/if}
```

## Accessibility

- FloatingToolbar is a `role="toolbar"`. Give it a name with `aria-label`, like "Ink" or "Formatting".
- The grip is a button named "Move toolbar". With it focused, the arrow keys move the toolbar to the next corner or middle of an edge, so it can be moved without a mouse.
- Tab moves to the grip and then to each control in order.
- The toolbar's `aria-orientation` says whether it's a row or a column, including when `auto` turns it.
- Only the grip drags the toolbar, and only with the pointer that pressed it, so a pen or another finger keeps working on the page underneath.
- With reduced motion, the toolbar snaps into place without sliding.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `Snippet<[orientation]>` |  | The toolbar's controls, after the grip. It receives the toolbar's orientation, `"horizontal"` or `"vertical"`, to pass to controls like Toggle Group. |
| `place` | `{ x: number; y: number }` | `{ x: 0.5, y: 1 }` | Bindable. Where the toolbar sits, from 0 to 1 across and down the room the window leaves it. Dragging and the arrow keys set it to a corner or the middle of an edge. |
| `shape` | `"none" \| "xs" \| "sm" \| "md" \| "lg" \| "xl" \| "full"` | `"full"` | The toolbar's corner radius. The default is Material 3's floating toolbar shape. |
| `orientation` | `"horizontal" \| "vertical" \| "auto"` | `"horizontal"` | Whether the controls sit in a row or a column. With `auto`, the toolbar is a column in the middle of the left or right edge and a row everywhere else, and turns when it's dropped there. |
| `el` | `HTMLElement` |  | Bindable. The toolbar's `<div>`. |
| `class` | `ClassValue` |  | Classes for the toolbar's `<div>`. |

Every other attribute, event handler and attachment passes through to the toolbar's `<div>`.
