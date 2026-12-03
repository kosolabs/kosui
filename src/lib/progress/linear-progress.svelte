<script lang="ts" module>
  import { baseClasses, type ColorProp } from "#lib/base.js";
  import { cn, type ClassName } from "#lib/utils.js";
  import type { HTMLProgressAttributes } from "svelte/elements";

  export type LinearProgressProps = {
    progress?: number;
    el?: HTMLProgressElement;
  } & ColorProp &
    ClassName &
    Omit<
      HTMLProgressAttributes,
      "children" | "class" | "color" | "max" | "value"
    >;
</script>

<script lang="ts">
  let {
    progress,
    el = $bindable(),
    color = "primary",
    class: className,
    "aria-label": ariaLabel = "Loading",
    ...restProps
  }: LinearProgressProps = $props();

  // Svelte's value={undefined} sets a progress element's value to 0, which
  // makes it determinate. Only a missing value attribute is indeterminate.
  function setValue(element: HTMLProgressElement) {
    if (progress === undefined) element.removeAttribute("value");
    else element.value = progress;
  }
</script>

<progress
  bind:this={el}
  max={1}
  {@attach setValue}
  aria-label={ariaLabel}
  class={cn(
    "block h-1 w-full appearance-none overflow-hidden rounded-full border-0 bg-current/10",
    baseClasses({ color }),
    className,
  )}
  {...restProps}
></progress>

<style>
  progress::-webkit-progress-bar {
    background: transparent;
  }

  progress::-webkit-progress-value {
    background: currentColor;
    border-radius: inherit;
  }

  progress::-moz-progress-bar {
    background: currentColor;
    border-radius: inherit;
  }

  progress:indeterminate {
    background-image: linear-gradient(currentColor, currentColor);
    background-repeat: no-repeat;
    background-size: 40% 100%;
    animation: slide 1.5s ease-in-out infinite;
  }

  progress:indeterminate::-moz-progress-bar {
    background: transparent;
  }

  @keyframes slide {
    from {
      background-position-x: -100%;
    }
    to {
      background-position-x: 200%;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    progress:indeterminate {
      background-image: none;
      animation: pulse 2s ease-in-out infinite;
    }
  }

  @keyframes pulse {
    50% {
      background-color: color-mix(in srgb, currentColor 40%, transparent);
    }
  }
</style>
