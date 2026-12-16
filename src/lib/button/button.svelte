<script lang="ts" module>
  import {
    baseClasses,
    defaultColor,
    SHAPES,
    type Shape,
    type Size,
    type SizeProp,
    type Variant,
    type Variants,
  } from "#lib/base.js";
  import { Badge } from "#lib/badge/index.js";
  import { mergeProps } from "#lib/merge-props.js";
  import { Tooltip, type TooltipTriggerProps } from "#lib/tooltip/index.js";
  import { cn, type ClassName, type ElementRef } from "#lib/utils.js";
  import type { LucideIcon } from "@lucide/svelte";
  import type { Snippet } from "svelte";
  import type {
    HTMLAnchorAttributes,
    HTMLButtonAttributes,
  } from "svelte/elements";

  type ButtonOwnProps = {
    icon?: LucideIcon;
    badge?: Snippet | string;
    tooltip?: Snippet | string;
  } & ElementRef &
    ClassName &
    Variants &
    SizeProp;

  export type ButtonActionProps = ButtonOwnProps & {
    href?: undefined;
  } & HTMLButtonAttributes;

  export type ButtonLinkProps = ButtonOwnProps & {
    href: string;
  } & Omit<HTMLAnchorAttributes, "href">;

  export type ButtonProps = ButtonActionProps | ButtonLinkProps;

  const LABEL_SIZES: Record<Size, string> = {
    xs: "gap-2 px-3 py-1.5 text-sm",
    sm: "gap-2 px-4 py-2.5 text-sm",
    md: "gap-2 px-5 py-3 text-base",
    lg: "gap-2 px-6 py-4 text-base",
    xl: "gap-2.5 px-7 py-4.5 text-xl",
  };
  const ICON_ONLY_SIZES: Record<Size, string> = {
    xs: "size-8",
    sm: "size-10",
    md: "size-12",
    lg: "size-14",
    xl: "size-16",
  };
  const LABEL_ICON_SIZES: Record<Size, number> = {
    xs: 20,
    sm: 20,
    md: 22,
    lg: 24,
    xl: 28,
  };
  const ICON_ONLY_ICON_SIZES: Record<Size, number> = {
    xs: 20,
    sm: 24,
    md: 24,
    lg: 24,
    xl: 28,
  };

  // Pressed, a button's corners tighten to Material 3's pressed shape for
  // its size, springing there and back. A button without a container shows
  // no shape at rest, so it keeps its own pressed.
  const UNCONTAINED: Variant[] = ["plain", "text"];
  const PRESSED: Record<Size, Shape> = {
    xs: "sm",
    sm: "sm",
    md: "md",
    lg: "lg",
    xl: "lg",
  };
  const PRESSED_CORNERS: Partial<Record<Shape, string>> = {
    sm: "not-disabled:active:rounded-lg",
    md: "not-disabled:active:rounded-xl",
    lg: "not-disabled:active:rounded-2xl",
  };
  // A full shape as half the button's height, rather than an infinite
  // radius, so it can animate to the pressed corners.
  const ROUND: Record<Size, string> = {
    xs: "rounded-[16px]",
    sm: "rounded-[20px]",
    md: "rounded-[24px]",
    lg: "rounded-[28px]",
    xl: "rounded-[32px]",
  };
  const MORPH =
    "motion-safe:[transition:all_150ms_cubic-bezier(0.4,0,0.2,1),border-radius_350ms_cubic-bezier(0.42,1.67,0.21,0.9)]";

  function pressedCorners(variant: Variant, shape: Shape, size: Size) {
    const pressed = PRESSED[size];
    if (UNCONTAINED.includes(variant)) return undefined;
    if (SHAPES.indexOf(shape) <= SHAPES.indexOf(pressed)) return undefined;
    return [shape === "full" && ROUND[size], PRESSED_CORNERS[pressed], MORPH];
  }
</script>

<script lang="ts">
  let {
    icon: IconComponent,
    badge,
    tooltip,
    children,
    el = $bindable(),
    class: className,
    variant = "outlined",
    color,
    shape = "full",
    size = "sm",
    ...restProps
  }: ButtonProps = $props();

  let resolvedColor = $derived(color ?? defaultColor(variant));

  let tooltipLabel = $derived(
    !children && typeof tooltip === "string" ? tooltip : undefined,
  );

  let iconSize = $derived(
    (children ? LABEL_ICON_SIZES : ICON_ONLY_ICON_SIZES)[size],
  );

  let classes = $derived(
    cn(
      baseClasses({
        variant,
        color: resolvedColor,
        shape,
        hover: true,
        focus: true,
      }),
      "inline-flex shrink-0 items-center justify-center font-medium text-nowrap transition-all select-none",
      children ? LABEL_SIZES[size] : ICON_ONLY_SIZES[size],
      pressedCorners(variant, shape, size),
      className,
    ),
  );
</script>

{#snippet content()}
  {#if IconComponent && badge}
    <Badge content={badge}>
      <IconComponent size={iconSize} />
    </Badge>
  {:else if IconComponent}
    <IconComponent size={iconSize} />
  {/if}
  {@render children?.()}
{/snippet}

{#snippet button({
  "aria-describedby": describedBy,
  ...triggerProps
}: TooltipTriggerProps)}
  {#if restProps.href === undefined}
    <button
      bind:this={el}
      aria-label={tooltipLabel}
      aria-describedby={tooltipLabel ? undefined : describedBy}
      class={classes}
      type="button"
      {...mergeProps(restProps, triggerProps)}
    >
      {@render content()}
    </button>
  {:else}
    <!-- eslint-disable svelte/no-navigation-without-resolve -->
    <a
      bind:this={el}
      aria-label={tooltipLabel}
      aria-describedby={tooltipLabel ? undefined : describedBy}
      class={classes}
      {...mergeProps(restProps, triggerProps)}
    >
      {@render content()}
    </a>
    <!-- eslint-enable svelte/no-navigation-without-resolve -->
  {/if}
{/snippet}

{#if tooltip}
  <Tooltip>
    {#snippet trigger(props)}
      {@render button(props)}
    {/snippet}
    {#if typeof tooltip === "function"}
      {@render tooltip()}
    {:else}
      {tooltip}
    {/if}
  </Tooltip>
{:else}
  {@render button({})}
{/if}
