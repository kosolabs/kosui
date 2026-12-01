<script module lang="ts">
  import { mergeProps } from "#lib/merge-props.js";
  import { Shortcut } from "#lib/shortcut/index.js";
  import { cn, type ClassName } from "#lib/utils.js";
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  export type TabListProps = {
    children: Snippet;
    el?: HTMLDivElement;
  } & ClassName &
    Omit<HTMLAttributes<HTMLDivElement>, "children" | "class">;

  function onkeydown(
    event: KeyboardEvent & { currentTarget: EventTarget & HTMLDivElement },
  ) {
    const tabs = [
      ...event.currentTarget.querySelectorAll<HTMLElement>(
        '[role="tab"]:not(:disabled)',
      ),
    ];
    const index = tabs.indexOf(event.target as HTMLElement);
    if (index < 0) return;
    const target = Shortcut.ARROW_RIGHT.matches(event)
      ? tabs[(index + 1) % tabs.length]
      : Shortcut.ARROW_LEFT.matches(event)
        ? tabs.at(index - 1)
        : Shortcut.HOME.matches(event)
          ? tabs[0]
          : Shortcut.END.matches(event)
            ? tabs.at(-1)
            : undefined;
    if (!target) return;
    event.preventDefault();
    target.focus();
    target.click();
  }
</script>

<script lang="ts">
  let {
    children,
    el = $bindable(),
    class: className,
    ...restProps
  }: TabListProps = $props();
</script>

<div
  bind:this={el}
  role="tablist"
  class={cn(
    "flex overflow-x-auto shadow-[inset_0_-1px_0_var(--color-m3-outline-variant)]",
    className,
  )}
  {...mergeProps(restProps, { onkeydown })}
>
  {@render children()}
</div>
