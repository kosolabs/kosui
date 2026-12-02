<script module lang="ts">
  import { getTabsContext } from "#lib/tabs/tabs-context.js";
  import type { ClassName } from "#lib/utils.js";
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  export type TabPanelProps<T> = {
    value: T;
    children: Snippet;
    el?: HTMLDivElement;
  } & ClassName &
    Omit<HTMLAttributes<HTMLDivElement>, "children" | "class">;
</script>

<script lang="ts" generics="T">
  let {
    value,
    children,
    el = $bindable(),
    ...restProps
  }: TabPanelProps<T> = $props();

  const ctx = getTabsContext();
</script>

<div
  bind:this={el}
  role="tabpanel"
  id={ctx.panelId(value)}
  aria-labelledby={ctx.tabId(value)}
  tabindex="0"
  hidden={ctx.value !== value}
  {...restProps}
>
  {@render children()}
</div>
