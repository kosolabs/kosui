<script module lang="ts">
  import { Button } from "#lib/button/index.js";
  import { topModal } from "#lib/modal/layers.svelte.js";
  import { X } from "@lucide/svelte";
  import type { Snippet } from "svelte";
  import { prefersReducedMotion } from "svelte/motion";
  import { fly } from "svelte/transition";
  import { Toasts, setToasts, type ToastRequest } from "./toasts.svelte.js";

  export type ToastProviderProps = {
    children: Snippet;
  };

  const DURATION = 5000;
</script>

<script lang="ts">
  let { children }: ToastProviderProps = $props();

  const toasts = setToasts(new Toasts());
  const toast = $derived(toasts.current);
  let home: HTMLDivElement | undefined = $state();
  let container: HTMLDivElement | undefined = $state();
  let frame: HTMLDivElement | undefined = $state();
  let hovered = $state(false);
  let focused = $state(false);
  let timing: { toast?: ToastRequest; remaining: number } = { remaining: 0 };
  let returnFocus: HTMLElement | undefined;

  // A modal makes everything outside it inert, so toasts move into the newest.
  $effect(() => {
    const host = topModal() ?? home;
    if (!host || !container) return;
    host.append(container);
    container.showPopover();
    return () => container?.hidePopover();
  });

  // However a toast goes, focus inside it goes back to where it came from.
  $effect.pre(() => {
    if (!toasts.open || !toast) return;
    return () => {
      if (frame?.contains(document.activeElement)) returnFocus?.focus();
    };
  });

  $effect(() => {
    if (!toasts.open || !toast || timing.toast === toast) return;
    timing = { toast, remaining: toast.duration ?? DURATION };
    showAfterFocus();
    // Removing the last toast can drop focus without a focusout.
    hovered = frame?.matches(":hover") ?? false;
    focused = frame?.contains(document.activeElement) ?? false;
  });

  $effect(() => {
    if (!toasts.open || timing.toast !== toast || hovered || focused) return;
    const entry = timing;
    if (!Number.isFinite(entry.remaining)) return;
    const started = performance.now();
    const timer = setTimeout(() => toasts.settle(undefined), entry.remaining);
    return () => {
      clearTimeout(timer);
      entry.remaining -= performance.now() - started;
    };
  });

  // Showing it again puts it above anything that opened since, and right
  // after the focused control in the tab order.
  function showAfterFocus() {
    if (!container) return;
    const source = document.activeElement;
    container.hidePopover();
    container.showPopover(
      source instanceof HTMLElement && !container.contains(source)
        ? { source }
        : {},
    );
  }

  function onfocusin(event: FocusEvent) {
    focused = true;
    const from = event.relatedTarget;
    if (from instanceof Node && frame?.contains(from)) return;
    returnFocus = from instanceof HTMLElement ? from : undefined;
  }

  function onkeydown(event: KeyboardEvent) {
    if (event.key !== "Escape") return;
    event.preventDefault();
    toasts.settle(false);
  }
</script>

<div bind:this={home} class="contents">
  <div
    bind:this={container}
    popover="manual"
    role="region"
    aria-label="Notifications"
    class="pointer-events-none inset-x-0 top-auto bottom-0 m-0 flex w-full max-w-none justify-center overflow-visible border-0 bg-transparent p-4 pb-[max(1rem,env(safe-area-inset-bottom))]"
  >
    <div role="status" class="sr-only">
      {#key toast}{toasts.open ? toast?.message : ""}{/key}
    </div>
    {#if toasts.open && toast}
      <!-- svelte-ignore a11y_no_static_element_interactions -->
      <div
        bind:this={frame}
        class="pointer-events-auto flex max-w-xl min-w-0 items-center gap-2 rounded-sm bg-m3-inverse-surface py-1 ps-4 pe-1 text-sm text-m3-inverse-on-surface shadow-elevation-3"
        transition:fly={{
          y: 8,
          duration: prefersReducedMotion.current ? 0 : 200,
        }}
        onpointerenter={() => (hovered = true)}
        onpointerleave={() => (hovered = false)}
        {onfocusin}
        onfocusout={() => (focused = false)}
        {onkeydown}
      >
        <span aria-hidden="true" class="min-w-0 grow py-2.5">
          {toast.message}
        </span>
        {#if toast.action}
          <Button
            variant="plain"
            color="inherit"
            class="shrink-0 font-medium text-m3-inverse-primary"
            onclick={() => toasts.settle(true)}
          >
            {toast.action}
          </Button>
        {/if}
        <Button
          variant="plain"
          color="inherit"
          icon={X}
          aria-label="Dismiss"
          class="shrink-0"
          onclick={() => toasts.settle(false)}
        />
      </div>
    {/if}
  </div>
</div>

{@render children()}
