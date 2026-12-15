# Floating Toolbar

> Tools that float above the page and can be dragged aside.

A floating toolbar holds an app's tools above its content, like the pens in a drawing app. It's Material 3's floating toolbar, and like the tool palette on an iPad, people can drag it by its grip. When they let go, it snaps to the nearest corner or the middle of an edge, so it doesn't settle over their work. The app can choose other places to snap to, or turn snapping off. It stays 16 pixels inside the window, and keeps its corner when the window changes shape, like when a tablet turns. When a page sets `viewport-fit=cover`, it stays clear of the notch and the home indicator.

## Examples

### An ink palette

`place` is where the toolbar sits, from 0 to 1 across and down the room the window leaves it, so `{ x: 0.5, y: 1 }` is the bottom center. It changes when a drag ends or an arrow key moves the toolbar, not on every move, so bind it with a getter and setter to save it, here in `localStorage`. To show or hide the toolbar, render it or don't. This palette leaves out the snaps along the top, so it never covers the site's header. With `orientation="auto"`, it's vertical anywhere on the left or right side. The `children` snippet receives the orientation, so the Button Group inside can turn with it.

```svelte
<script lang="ts">
  import {
    Button,
    FLOATING_TOOLBAR_SNAPS,
    FloatingToolbar,
    Switch,
    ToggleButton,
    ButtonGroup,
  } from "kosui";
  import { Eraser, Highlighter, Pen, Undo2 } from "@lucide/svelte";

  const KEY = "kosui-example.palette";
  const BELOW_THE_HEADER = FLOATING_TOOLBAR_SNAPS.filter(({ y }) => y > 0);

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
    snaps={BELOW_THE_HEADER}
    bind:place={() => place, keep}
  >
    {#snippet children(orientation)}
      <ButtonGroup bind:value={tool} {orientation} aria-label="Tool">
        <ToggleButton value="pen" aria-label="Pen">
          <Pen size={18} />
        </ToggleButton>
        <ToggleButton value="highlighter" aria-label="Highlighter">
          <Highlighter size={18} />
        </ToggleButton>
        <ToggleButton value="eraser" aria-label="Eraser">
          <Eraser size={18} />
        </ToggleButton>
      </ButtonGroup>
      <Button variant="plain" icon={Undo2} tooltip="Undo" />
    {/snippet}
  </FloatingToolbar>
{/if}
```

## Accessibility

- FloatingToolbar is a `role="toolbar"`. Give it a name with `aria-label`, like "Ink" or "Formatting".
- The grip is a button named "Move toolbar". With it focused, the arrow keys move the toolbar to the next snap in that direction, or a tenth of the way across without snaps, so it can be moved without a mouse.
- Tab moves to the grip and then to each control in order.
- The toolbar's `aria-orientation` says whether it's a row or a column, including when `auto` turns it.
- Only the grip drags the toolbar, and only with the pointer that pressed it, so a pen or another finger keeps working on the page underneath.
- With reduced motion, the toolbar snaps into place without sliding.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `Snippet<[orientation]>` |  | The toolbar's controls, after the grip. It receives the toolbar's orientation, `"horizontal"` or `"vertical"`, to pass to controls like Button Group. |
| `place` | `{ x: number; y: number }` | `{ x: 0.5, y: 1 }` | Bindable. Where the toolbar sits, from 0 to 1 across and down the room the window leaves it. Dragging and the arrow keys set it. |
| `snaps` | `{ x: number; y: number }[]` | `FLOATING_TOOLBAR_SNAPS` | The places the toolbar snaps to when it's dropped, as `place` values. The default, exported as `FLOATING_TOOLBAR_SNAPS`, is the four corners and the middle of each edge; filter it to keep the toolbar off something. Pass `[]` to turn snapping off, so the toolbar stays where it's dropped. |
| `shape` | `"none" \| "xs" \| "sm" \| "md" \| "lg" \| "xl" \| "full"` | `"full"` | The toolbar's corner radius. The default is Material 3's floating toolbar shape. |
| `orientation` | `"horizontal" \| "vertical" \| "auto"` | `"horizontal"` | Whether the controls sit in a row or a column. With `auto`, the toolbar is a column on the left and right sides, corners included, and a row in the middle of the top and bottom. It turns when it's dropped or moved, not while it's dragged. |
| `el` | `HTMLElement` |  | Bindable. The toolbar's `<div>`. |
| `class` | `ClassValue` |  | Classes for the toolbar's `<div>`. |

Every other attribute, event handler and attachment passes through to the toolbar's `<div>`.
