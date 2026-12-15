<script module lang="ts">
  import { baseClasses, type Orientation, type ShapeProp } from "#lib/base.js";
  import { cn, type ClassName, type ElementRef } from "#lib/utils.js";
  import { GripHorizontal, GripVertical } from "@lucide/svelte";
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import {
    FLOATING_TOOLBAR_SNAPS,
    snap,
    step,
    type FloatingToolbarPlace,
  } from "./place.js";

  export type FloatingToolbarProps = {
    place?: FloatingToolbarPlace;
    snaps?: readonly FloatingToolbarPlace[];
    orientation?: Orientation | "auto";
    children: Snippet<[Orientation]>;
  } & ShapeProp &
    ElementRef &
    ClassName &
    Omit<HTMLAttributes<HTMLDivElement>, "children">;

  type GripEvent<E extends Event> = E & {
    currentTarget: EventTarget & HTMLButtonElement;
  };

  type Drag = {
    pointerId: number;
    grab: { x: number; y: number };
    area: DOMRect;
    room: { x: number; y: number };
    place: FloatingToolbarPlace;
  };

  const ARROWS: Record<string, [number, number]> = {
    ArrowLeft: [-1, 0],
    ArrowRight: [1, 0],
    ArrowUp: [0, -1],
    ArrowDown: [0, 1],
  };

  function fraction(offset: number, room: number) {
    return room > 0 ? Math.min(Math.max(offset / room, 0), 1) : 0;
  }
</script>

<script lang="ts">
  let {
    place = $bindable({ x: 0.5, y: 1 }),
    snaps = FLOATING_TOOLBAR_SNAPS,
    shape = "full",
    orientation = "horizontal",
    el = $bindable(),
    class: className,
    children,
    ...restProps
  }: FloatingToolbarProps = $props();

  let area: HTMLDivElement | undefined = $state();
  let drag: Drag | undefined = $state();
  let shown = $derived(drag?.place ?? place);
  let resolved: Orientation = $derived(
    orientation === "auto" ? orientationAt(place) : orientation,
  );

  function orientationAt(place: FloatingToolbarPlace): Orientation {
    return Math.abs(place.x - 0.5) > 0.25 ? "vertical" : "horizontal";
  }

  function onpointerdown(event: GripEvent<PointerEvent>) {
    if (drag || event.button !== 0 || !el || !area) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    const rect = el.getBoundingClientRect();
    const bounds = area.getBoundingClientRect();
    drag = {
      pointerId: event.pointerId,
      grab: { x: event.clientX - rect.left, y: event.clientY - rect.top },
      area: bounds,
      room: {
        x: Math.max(bounds.width - rect.width, 0),
        y: Math.max(bounds.height - rect.height, 0),
      },
      place,
    };
  }

  function onpointermove(event: PointerEvent) {
    if (event.pointerId !== drag?.pointerId) return;
    drag.place = {
      x: fraction(event.clientX - drag.grab.x - drag.area.left, drag.room.x),
      y: fraction(event.clientY - drag.grab.y - drag.area.top, drag.room.y),
    };
  }

  function onpointerup(event: PointerEvent) {
    if (event.pointerId !== drag?.pointerId) return;
    const viewport = document.documentElement;
    place = snap(drag.place, snaps, {
      x: viewport.clientWidth,
      y: viewport.clientHeight,
    });
    drag = undefined;
  }

  function onpointercancel(event: PointerEvent) {
    if (event.pointerId !== drag?.pointerId) return;
    drag = undefined;
  }

  function onkeydown(event: KeyboardEvent) {
    const arrow = ARROWS[event.key];
    if (!arrow) return;
    event.preventDefault();
    place = step(place, snaps, ...arrow);
  }
</script>

<div
  bind:this={area}
  class="pointer-events-none fixed top-[calc(1rem+env(safe-area-inset-top))] right-[calc(1rem+env(safe-area-inset-right))] bottom-[calc(1rem+env(safe-area-inset-bottom))] left-[calc(1rem+env(safe-area-inset-left))] z-10"
>
  <div
    bind:this={el}
    role="toolbar"
    aria-orientation={resolved}
    class={cn(
      "pointer-events-auto absolute flex items-center gap-1 bg-m3-surface-container p-1 shadow-elevation-3",
      baseClasses({ shape }),
      resolved === "vertical" && "flex-col",
      !drag &&
        "transition-[left,top,translate] duration-200 ease-out motion-reduce:transition-none",
      className,
    )}
    style:left="{100 * shown.x}%"
    style:top="{100 * shown.y}%"
    style:translate="{-100 * shown.x}% {-100 * shown.y}%"
    {...restProps}
  >
    <button
      type="button"
      aria-label="Move toolbar"
      aria-keyshortcuts="ArrowUp ArrowDown ArrowLeft ArrowRight"
      class={cn(
        "cursor-grab touch-none p-1 text-m3-on-surface-variant focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-m3-secondary",
        baseClasses({ shape }),
        drag && "cursor-grabbing",
      )}
      {onpointerdown}
      {onpointermove}
      {onpointerup}
      {onpointercancel}
      {onkeydown}
    >
      {#if resolved === "vertical"}
        <GripHorizontal size={20} />
      {:else}
        <GripVertical size={20} />
      {/if}
    </button>
    {@render children(resolved)}
  </div>
</div>
