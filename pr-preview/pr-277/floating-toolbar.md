# Floating Toolbar

> Tools that float above the page and can be dragged aside.

A floating toolbar holds an app's tools above its content, like the pens in a drawing app. It's Material 3's floating toolbar, and like the tool palette on an iPad, people can drag it by its grip. When they let go, it snaps to the nearest corner or the middle of an edge, so it doesn't settle over their work. It stays 16 pixels inside the window, and keeps its corner when the window changes shape, like when a tablet turns.

## Examples

### Keep its place

`place` is where the toolbar sits, from 0 to 1 across and down the room the window leaves it, so `{ x: 0.5, y: 1 }` is the bottom center. It changes when a drag ends or an arrow key moves the toolbar, not on every move, so bind it with a getter and setter to save it, here in `localStorage`. To show or hide the toolbar, render it or don't.

```svelte
<script lang="ts">
  import { Button, FloatingToolbar, Switch } from "kosui";
  import { Eraser, Highlighter, Pen } from "@lucide/svelte";

  const KEY = "kosui-example.palette";

  let place = $state(
    JSON.parse(localStorage.getItem(KEY) ?? "null") ?? { x: 1, y: 0.5 },
  );
  let shown = $state(false);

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
  <FloatingToolbar aria-label="Palette" bind:place={() => place, keep}>
    <Button variant="plain" icon={Pen} tooltip="Pen" />
    <Button variant="plain" icon={Highlighter} tooltip="Highlighter" />
    <Button variant="plain" icon={Eraser} tooltip="Eraser" />
  </FloatingToolbar>
{/if}
```

## Accessibility

- FloatingToolbar is a `role="toolbar"`. Give it a name with `aria-label`, like "Ink" or "Formatting".
- The grip is a button named "Move toolbar". With it focused, the arrow keys move the toolbar to the next corner or middle of an edge, so it can be moved without a mouse.
- Tab moves to the grip and then to each control in order.
- Only the grip drags the toolbar, and only with the pointer that pressed it, so a pen or another finger keeps working on the page underneath.
- With reduced motion, the toolbar snaps into place without sliding.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `Snippet` |  | The toolbar's controls, after the grip. |
| `place` | `{ x: number; y: number }` | `{ x: 0.5, y: 1 }` | Bindable. Where the toolbar sits, from 0 to 1 across and down the room the window leaves it. Dragging and the arrow keys set it to a corner or the middle of an edge. |
| `shape` | `"none" \| "xs" \| "sm" \| "md" \| "lg" \| "xl" \| "full"` | `"full"` | The toolbar's corner radius. The default is Material 3's floating toolbar shape. |
| `el` | `HTMLElement` |  | Bindable. The toolbar's `<div>`. |
| `class` | `ClassValue` |  | Classes for the toolbar's `<div>`. |

Every other attribute, event handler and attachment passes through to the toolbar's `<div>`.
