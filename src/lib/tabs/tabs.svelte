<script module lang="ts">
  import type { ColorProp, SizeProp } from "#lib/base.js";
  import { setTabsContext, type TabsLevel } from "#lib/tabs/tabs-context.js";
  import type { ClassName } from "#lib/utils.js";
  import { slidingIndicator } from "./indicator.js";
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  export type TabsProps<T> = {
    value: T;
    onChange?: (value: T) => void;
    level?: TabsLevel;
    children: Snippet;
    el?: HTMLDivElement;
  } & ClassName &
    ColorProp &
    SizeProp &
    Omit<HTMLAttributes<HTMLDivElement>, "children" | "class">;
</script>

<script lang="ts" generics="T">
  let {
    value = $bindable(),
    onChange,
    level = "primary",
    children,
    el = $bindable(),
    color = "primary",
    size = "md",
    ...restProps
  }: TabsProps<T> = $props();

  const id = $props.id();
  const key = (value: unknown) => encodeURIComponent(String(value));

  setTabsContext({
    get value() {
      return value;
    },
    get color() {
      return color;
    },
    get size() {
      return size;
    },
    get level() {
      return level;
    },
    indicator: slidingIndicator(),
    select(selected) {
      if (selected === value) return;
      value = selected as T;
      onChange?.(selected as T);
    },
    tabId: (value) => `${id}-tab-${key(value)}`,
    panelId: (value) => `${id}-panel-${key(value)}`,
  });
</script>

<div bind:this={el} {...restProps}>
  {@render children()}
</div>
