<script module lang="ts">
  import { events } from "#lib/index.js";
  import { baseClasses, type ShapeProp } from "#lib/base.js";
  import { Modal } from "#lib/modal/index.js";
  import { Shortcut } from "#lib/shortcut/index.js";
  import { cn, type ClassName, type ElementRef } from "#lib/utils.js";
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import { prefersReducedMotion } from "svelte/motion";
  import { MediaQuery } from "svelte/reactivity";
  import { fly } from "svelte/transition";

  export type SheetSide = "start" | "end" | "bottom";

  export type SheetProps = {
    open?: boolean;
    side?: SheetSide;
    modal?: boolean;
    onCancel?: () => void;
    children: Snippet;
  } & ElementRef &
    ClassName &
    ShapeProp &
    Omit<HTMLAttributes<HTMLElement>, "class">;

  const compact = new MediaQuery("width < 600px");

  // Transparent borders keep the content clear of the screen's safe areas,
  // leaving the padding to the sheet's class.
  const EDGE_CLASSES: Record<SheetSide, string> = {
    start:
      "my-0 ms-0 me-auto h-full max-h-none w-80 rounded-s-none border-t-[length:env(safe-area-inset-top)] border-b-[length:env(safe-area-inset-bottom)] border-l-[length:env(safe-area-inset-left)] rtl:border-l-0 rtl:border-r-[length:env(safe-area-inset-right)]",
    end: "my-0 ms-auto me-0 h-full max-h-none w-80 rounded-e-none border-t-[length:env(safe-area-inset-top)] border-b-[length:env(safe-area-inset-bottom)] border-r-[length:env(safe-area-inset-right)] rtl:border-r-0 rtl:border-l-[length:env(safe-area-inset-left)]",
    bottom:
      "mx-auto mt-auto mb-0 max-h-1/2 w-full max-w-160 rounded-b-none border-r-[length:env(safe-area-inset-right)] border-b-[length:env(safe-area-inset-bottom)] border-l-[length:env(safe-area-inset-left)]",
  };

  function focusedElement() {
    const active = document.activeElement;
    return active instanceof HTMLElement && active !== document.body
      ? active
      : undefined;
  }
</script>

<script lang="ts">
  let {
    el = $bindable(),
    open = $bindable(),
    side = "end",
    modal = false,
    onCancel,
    shape,
    class: className,
    children,
    ...restProps
  }: SheetProps = $props();

  let edge: SheetSide = $derived(compact.current ? "bottom" : side);

  let classes = $derived(
    cn(
      "overflow-y-auto border-transparent outline-none bg-m3-surface-container-low p-6 text-m3-on-surface shadow-elevation-1",
      baseClasses({ shape: shape ?? (edge === "bottom" ? "xl" : "lg") }),
      EDGE_CLASSES[edge],
      modal && edge === "bottom" && "max-h-[calc(100%-4.5rem)]",
      className,
    ),
  );

  function slide(node: Element) {
    const duration = prefersReducedMotion.current ? 0 : 200;
    if (edge === "bottom")
      return fly(node, { y: "100%", opacity: 1, duration });
    const rtl = getComputedStyle(node).direction === "rtl";
    const fromLeft = (edge === "start") !== rtl;
    return fly(node, { x: fromLeft ? "-100%" : "100%", opacity: 1, duration });
  }

  function closeOnEscape(event: KeyboardEvent) {
    if (
      el &&
      event.target instanceof Node &&
      el.contains(event.target) &&
      Shortcut.ESCAPE.matches(event)
    ) {
      event.preventDefault();
      event.stopImmediatePropagation();
      open = false;
      onCancel?.();
    }
  }

  $effect(() => {
    if (!el) return;
    if (modal) {
      el.focus();
      return;
    }
    const sheet = el;
    const opener = focusedElement();
    if (!sheet.matches(":popover-open")) sheet.showPopover({ source: opener });
    events.on("keydown", closeOnEscape);

    return () => {
      events.remove("keydown", closeOnEscape);
      const active = focusedElement();
      if (!active || sheet.contains(active)) opener?.focus();
    };
  });
</script>

{#if modal}
  <Modal
    bind:el={() => el as HTMLDialogElement, (dialog) => (el = dialog)}
    tabindex={-1}
    bind:open
    {onCancel}
    transition={slide}
    class={classes}
    {...restProps}
  >
    {@render children()}
  </Modal>
{:else if open}
  <div
    bind:this={el}
    role="dialog"
    popover="manual"
    class={classes}
    transition:slide
    {...restProps}
  >
    {@render children()}
  </div>
{/if}
