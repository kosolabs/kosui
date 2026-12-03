<script lang="ts" module>
  import { events } from "#lib/index.js";
  import { mergeProps } from "#lib/merge-props.js";
  import { Shortcut } from "#lib/shortcut/index.js";
  import {
    cn,
    type ClassName,
    type ToggleEventWithTarget,
  } from "#lib/utils.js";
  import type { Snippet } from "svelte";
  import { prefersReducedMotion } from "svelte/motion";
  import type { HTMLAttributes } from "svelte/elements";
  import { scale } from "svelte/transition";

  type Side = "top" | "right" | "bottom" | "left";
  export type PopoverPlacement = Side | `${Side}-start` | `${Side}-end`;

  export type PopoverProps = {
    placement?: PopoverPlacement;
    open?: boolean;
    anchorEl?: HTMLElement;
    onKeydownWhileOpen?: (event: KeyboardEvent) => void;
    children: Snippet;
    el?: HTMLDivElement;
  } & ClassName &
    Omit<HTMLAttributes<HTMLDivElement>, "class">;

  const AREAS: Record<PopoverPlacement, string> = {
    top: "top span-all",
    "top-start": "top span-right",
    "top-end": "top span-left",
    bottom: "bottom span-all",
    "bottom-start": "bottom span-right",
    "bottom-end": "bottom span-left",
    left: "left span-all",
    "left-start": "left span-bottom",
    "left-end": "left span-top",
    right: "right span-all",
    "right-start": "right span-bottom",
    "right-end": "right span-top",
  };

  // As on iOS, macOS and Android, a tap outside a popover only dismisses it:
  // the rest of that tap doesn't reach what's underneath. Taps in the toolbar
  // the popover opened from are the exception, as UIKit passes them through,
  // so one tap on another of its buttons both dismisses and presses it.
  function swallowRestOfTap() {
    const swallow = (event: Event) => {
      event.preventDefault();
      event.stopPropagation();
    };
    const listeners: [string, (event: Event) => void][] = [
      ["pointerup", swallow],
      ["click", (event) => (swallow(event), stop())],
      ["pointercancel", stop],
      ["pointerdown", stop],
      ["keydown", stop],
    ];
    function stop() {
      for (const [type, listener] of listeners) {
        window.removeEventListener(type, listener, true);
      }
    }
    for (const [type, listener] of listeners) {
      window.addEventListener(type, listener, true);
    }
  }
</script>

<script lang="ts">
  let {
    placement = "top",
    open = $bindable(false),
    anchorEl,
    children,
    onKeydownWhileOpen,
    el: popoverEl = $bindable(),
    class: className,
    ...restProps
  }: PopoverProps = $props();

  let side = $derived(placement.split("-")[0] as Side);
  let vertical = $derived(side === "top" || side === "bottom");
  let centered = $derived(!placement.includes("-"));

  function handleEscape(event: KeyboardEvent) {
    if (popoverEl && Shortcut.ESCAPE.matches(event)) {
      open = false;
      anchorEl?.focus();
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }

  function handleClickOutside(event: PointerEvent) {
    const target = event.target;
    if (
      popoverEl &&
      target instanceof Node &&
      !popoverEl.contains(target) &&
      (!anchorEl || !anchorEl.contains(target))
    ) {
      open = false;
      if (restProps.role !== "tooltip" && !inAnchorToolbar(target)) {
        swallowRestOfTap();
      }
    }
  }

  function inAnchorToolbar(target: Node) {
    return !!anchorEl?.closest('[role="toolbar"]')?.contains(target);
  }

  function onbeforetoggle(event: ToggleEventWithTarget<HTMLDivElement>) {
    open = event.newState === "open";
  }

  $effect(() => {
    if (!open || !popoverEl) return;
    if (!popoverEl.matches(":popover-open")) {
      popoverEl.showPopover({ source: anchorEl });
    }
    events.on("keydown", handleEscape);
    events.on("keydown", onKeydownWhileOpen);
    events.on("pointerdown", handleClickOutside);

    return () => {
      events.remove("keydown", handleEscape);
      events.remove("keydown", onKeydownWhileOpen);
      events.remove("pointerdown", handleClickOutside);
    };
  });
</script>

{#if open}
  <div
    bind:this={popoverEl}
    popover="manual"
    class={cn(className)}
    style:position-area={anchorEl && AREAS[placement]}
    style:position-try-fallbacks={anchorEl &&
      (vertical
        ? "flip-block, flip-inline, flip-block flip-inline"
        : "flip-inline, flip-block, flip-block flip-inline")}
    style:inset={anchorEl && "auto"}
    style:margin={anchorEl && (centered ? "6px" : vertical ? "6px 0" : "0 6px")}
    style:justify-self={anchorEl && vertical && centered
      ? "anchor-center"
      : undefined}
    style:align-self={anchorEl && !vertical && centered
      ? "anchor-center"
      : undefined}
    transition:scale={{
      duration: prefersReducedMotion.current ? 0 : 150,
      start: 0.95,
    }}
    {...mergeProps(restProps, { onbeforetoggle })}
  >
    {@render children()}
  </div>
{/if}
