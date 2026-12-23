<script module lang="ts">
  import { cn, type ClassName, type ElementRef } from "#lib/utils.js";
  import { GripVertical } from "@lucide/svelte";
  import { tick, type Snippet } from "svelte";
  import type {
    HTMLAnchorAttributes,
    HTMLLiAttributes,
    MouseEventHandler,
  } from "svelte/elements";
  import { getReorder, hasReorder, type Reorder } from "./reorder.svelte.js";

  type LinkAttributes = Pick<
    HTMLAnchorAttributes,
    | "href"
    | "target"
    | "rel"
    | "download"
    | "hreflang"
    | "ping"
    | "referrerpolicy"
  >;

  export type ListItemProps = {
    onclick?: MouseEventHandler<HTMLButtonElement>;
    supporting?: string | Snippet;
    leading?: Snippet;
    trailing?: Snippet;
    reorderable?: boolean;
    children: Snippet;
  } & ElementRef &
    ClassName &
    LinkAttributes &
    Omit<HTMLLiAttributes, "class" | "onclick">;

  const STEPS: Record<string, number> = { ArrowUp: -1, ArrowDown: 1 };
</script>

<script lang="ts">
  let {
    href,
    target,
    rel,
    download,
    hreflang,
    ping,
    referrerpolicy,
    onclick,
    supporting,
    leading,
    trailing,
    reorderable = false,
    el = $bindable(),
    class: className,
    children,
    ...restProps
  }: ListItemProps = $props();

  const id = $props.id();
  const reorder = hasReorder() ? getReorder() : undefined;
  let handle: HTMLButtonElement | undefined = $state();
  let headline: HTMLElement | undefined = $state();
  let offset = $derived(reorder?.offset(el));
  let dragged = $derived(reorder?.isDragged(el));
  let side = $derived(reorderable ? reorder?.handle : undefined);

  function name() {
    return headline?.textContent?.trim() ?? "";
  }

  async function onkeydown(event: KeyboardEvent) {
    const by = STEPS[event.key];
    if (!by || !el) return;
    event.preventDefault();
    reorder?.step(el, by, name());
    await tick();
    handle?.focus();
  }
</script>

{#snippet grip(reorder: Reorder)}
  <button
    bind:this={handle}
    type="button"
    id="{id}-handle"
    aria-label="Move"
    aria-labelledby="{id}-handle {id}-headline"
    aria-keyshortcuts="ArrowUp ArrowDown"
    class={cn(
      "shrink-0 cursor-grab touch-none rounded-full p-2 text-m3-on-surface-variant select-none hover:bg-m3-on-surface/8 focus-visible:outline-3 focus-visible:outline-m3-secondary",
      side === "leading" ? "ms-2" : "me-2",
      dragged && "cursor-grabbing",
    )}
    onpointerdown={(event) => el && reorder.start(event, el)}
    onpointermove={(event) => reorder.move(event)}
    onpointerup={(event) => reorder.drop(event, name())}
    onpointercancel={(event) => reorder.cancel(event)}
    {onkeydown}
  >
    <GripVertical size={24} />
  </button>
{/snippet}

<li
  bind:this={el}
  class={cn(
    "flex items-center has-[>a:hover,>button:not([aria-keyshortcuts]):hover]:bg-m3-on-surface/8",
    supporting ? "min-h-18" : "min-h-14",
    reorder?.dragging &&
      !dragged &&
      "transition-[translate] duration-200 ease-out motion-reduce:transition-none",
    dragged &&
      "relative z-10 bg-m3-surface-container-highest shadow-elevation-3",
    className,
  )}
  style:translate={offset ? `0 ${offset}px` : undefined}
  {...restProps}
>
  {#if reorder && side === "leading"}
    {@render grip(reorder)}
  {/if}
  <!-- eslint-disable svelte/no-navigation-without-resolve -->
  <svelte:element
    this={href ? "a" : onclick ? "button" : "div"}
    {...href
      ? { href, target, rel, download, hreflang, ping, referrerpolicy }
      : onclick && { type: "button", onclick }}
    class={cn(
      "flex min-w-0 grow items-center gap-3 self-stretch px-4 py-2.5 text-start focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-m3-secondary",
      reorder?.handle === "leading" && (side ? "ps-2" : "ps-14"),
    )}
  >
    {#if leading}
      <span class="flex shrink-0 items-center text-m3-on-surface-variant">
        {@render leading()}
      </span>
    {/if}
    <span class="flex min-w-0 grow flex-col">
      <span bind:this={headline} id="{id}-headline" class="text-base">
        {@render children()}
      </span>
      {#if typeof supporting === "function"}
        <span class="text-sm text-m3-on-surface-variant">
          {@render supporting()}
        </span>
      {:else if supporting}
        <span class="text-sm text-m3-on-surface-variant">{supporting}</span>
      {/if}
    </span>
  </svelte:element>
  <!-- eslint-enable svelte/no-navigation-without-resolve -->
  {#if trailing}
    <span
      class="flex shrink-0 items-center gap-1 pe-4 text-sm text-m3-on-surface-variant"
    >
      {@render trailing()}
    </span>
  {/if}
  {#if reorder && side === "trailing"}
    {@render grip(reorder)}
  {/if}
</li>
