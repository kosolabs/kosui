<script module lang="ts">
  import { events } from "#lib/index.js";
  import { baseClasses, type ShapeProp } from "#lib/base.js";
  import { mergeProps } from "#lib/merge-props.js";
  import { getToasts, hasToasts } from "#lib/toast/toasts.svelte.js";
  import { cn, type ClassName } from "#lib/utils.js";
  import type { Snippet } from "svelte";
  import type { HTMLDialogAttributes } from "svelte/elements";
  import { prefersReducedMotion } from "svelte/motion";
  import { scale, type TransitionConfig } from "svelte/transition";

  export type ModalProps = {
    el?: HTMLDialogElement;
    onCancel?: () => void;
    transition?: (node: Element) => TransitionConfig;
    children: Snippet;
  } & ClassName &
    ShapeProp &
    Omit<HTMLDialogAttributes, "class">;

  type Layer = { el: HTMLDialogElement; opener?: HTMLElement };

  const layers: Layer[] = [];

  function zoom(node: Element) {
    return scale(node, {
      duration: prefersReducedMotion.current ? 0 : 150,
      start: 0.95,
    });
  }

  function focusedElement() {
    const active = document.activeElement;
    return active instanceof HTMLElement && active !== document.body
      ? active
      : undefined;
  }

  function closeLayer(layer: Layer) {
    const index = layers.indexOf(layer);
    layers.splice(index, 1);
    const above = layers[index];
    if (above) {
      if (!above.opener?.isConnected || layer.el.contains(above.opener)) {
        above.opener = layer.opener;
      }
    } else if (layer.opener?.isConnected) {
      layer.opener.focus();
    }
  }
</script>

<script lang="ts">
  let {
    el = $bindable(),
    open = $bindable(),
    onCancel,
    transition = zoom,
    children,
    shape = "xl",
    class: className,
    ...restProps
  }: ModalProps = $props();

  const toasts = hasToasts() ? getToasts() : undefined;

  function isolateKeys(event: KeyboardEvent) {
    if (open) event.stopImmediatePropagation();
  }

  let pressedBackdrop = false;
  let focused: HTMLElement | undefined;

  function isOnBackdrop(event: MouseEvent) {
    if (!el || event.target !== el) return false;
    const rect = el.getBoundingClientRect();
    return (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    );
  }

  function dismiss() {
    if (!open) return;
    open = false;
    onCancel?.();
  }

  function oncancel(event: Event) {
    event.preventDefault();
    dismiss();
  }

  function onpointerdown(event: PointerEvent) {
    pressedBackdrop = isOnBackdrop(event);
  }

  function onclick(event: MouseEvent) {
    if (pressedBackdrop && isOnBackdrop(event)) dismiss();
  }

  function onfocusin(event: FocusEvent) {
    if (event.target instanceof HTMLElement) focused = event.target;
  }

  // Closing makes the dialog inert, which drops focus, so reopening before
  // it has gone gives focus back.
  function onintrostart() {
    el?.removeAttribute("data-closing");
    if (!el?.contains(document.activeElement)) focused?.focus();
  }

  $effect(() => {
    if (!el) return;
    const layer: Layer = { el, opener: focusedElement() };
    layers.push(layer);
    if (!el.open) el.showModal();
    const removeFromToasts = toasts?.addModal(el);
    events.on("keydown", isolateKeys);

    return () => {
      removeFromToasts?.();
      events.remove("keydown", isolateKeys);
      closeLayer(layer);
    };
  });
</script>

{#if open}
  <dialog
    bind:this={el}
    class={cn(
      "m-auto bg-m3-surface-container-high p-6 text-m3-on-surface shadow-elevation-3 backdrop:bg-black/50 backdrop:backdrop-blur-[2px] data-closing:backdrop:bg-transparent motion-safe:backdrop:transition-colors starting:backdrop:bg-transparent",
      baseClasses({ shape }),
      className,
    )}
    transition:transition
    {...mergeProps(restProps, {
      oncancel,
      onpointerdown,
      onclick,
      onfocusin,
      onintrostart,
      onoutrostart: () => el?.setAttribute("data-closing", ""),
    })}
  >
    {@render children()}
  </dialog>
{/if}
