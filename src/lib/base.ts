import { cn } from "#lib/utils.js";

export const VARIANTS = [
  "elevated",
  "filled",
  "tonal",
  "outlined",
  "plain",
  "text",
] as const;
export type Variant = (typeof VARIANTS)[number];
export type VariantProp = { variant?: Variant };

export const COLORS = [
  "primary",
  "secondary",
  "tertiary",
  "error",
  "plain",
  "inherit",
] as const;
export type Color = (typeof COLORS)[number];
export type ColorProp = { color?: Color };

export const SHAPES = ["none", "xs", "sm", "md", "lg", "xl", "full"] as const;
export type Shape = (typeof SHAPES)[number];
export type ShapeProp = { shape?: Shape };

export const SIZES = ["xs", "sm", "md", "lg", "xl"] as const;
export type Size = (typeof SIZES)[number];
export type SizeProp = { size?: Size };

export const ORIENTATIONS = ["horizontal", "vertical"] as const;
export type Orientation = (typeof ORIENTATIONS)[number];
export type OrientationProp = { orientation?: Orientation };

export const UNDERLINES = ["always", "hover", "none"] as const;
export type Underline = (typeof UNDERLINES)[number];
export type UnderlineProp = { underline?: Underline };

export type Variants = VariantProp & ColorProp & ShapeProp;

const VARIANT_COLORS: Record<Variant, Color> = {
  elevated: "primary",
  filled: "primary",
  tonal: "secondary",
  outlined: "plain",
  plain: "plain",
  text: "primary",
};

export const defaultColor = (variant: Variant): Color =>
  VARIANT_COLORS[variant];

export type BaseClassOptions = Variants &
  UnderlineProp & {
    hover?: boolean;
    focus?: boolean;
  };

const DISABLED = "disabled:text-m3-on-surface/38 disabled:cursor-not-allowed";

// Disabled, a variant keeps a container only if it has one when enabled.
const CONTAINED: Variant[] = ["elevated", "filled", "tonal"];

const hoverBaseClasses = () => cn(DISABLED, "m3-hover-layer");

const focusBaseClasses = () =>
  cn(
    DISABLED,
    "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-m3-secondary m3-focus-layer",
  );

export const baseClasses = ({
  variant,
  color,
  shape,
  underline,
  hover = false,
  focus = false,
}: BaseClassOptions) =>
  cn(
    variant === "elevated" && "bg-m3-surface-container-low shadow-elevation-1",
    variant === "outlined" && "ring-1",
    variant === "outlined" && color === "plain" && "ring-m3-outline-variant",
    variant === "plain" && "",
    variant === "text" && "underline-offset-4",

    color === "primary" && "text-m3-primary",
    color === "secondary" && "text-m3-secondary",
    color === "tertiary" && "text-m3-tertiary",
    color === "error" && "text-m3-error",
    color === "plain" && "text-m3-on-surface",

    shape === "none" && "rounded-none",
    shape === "xs" && "rounded-sm",
    shape === "sm" && "rounded-lg",
    shape === "md" && "rounded-xl",
    shape === "lg" && "rounded-2xl",
    shape === "xl" && "rounded-[1.75rem]",
    shape === "full" && "rounded-full",

    underline === "always" && "underline",
    underline === "hover" && "hover:underline",
    underline === "none" && "",

    variant === "filled" &&
      color === "primary" &&
      "bg-m3-primary text-m3-on-primary",
    variant === "filled" &&
      color === "secondary" &&
      "bg-m3-secondary text-m3-on-secondary",
    variant === "filled" &&
      color === "tertiary" &&
      "bg-m3-tertiary text-m3-on-tertiary",
    variant === "filled" && color === "error" && "bg-m3-error text-m3-on-error",
    variant === "filled" &&
      color === "plain" &&
      "bg-m3-surface-container-highest",

    variant === "tonal" &&
      color === "primary" &&
      "bg-m3-primary-container text-m3-on-primary-container",
    variant === "tonal" &&
      color === "secondary" &&
      "bg-m3-secondary-container text-m3-on-secondary-container",
    variant === "tonal" &&
      color === "tertiary" &&
      "bg-m3-tertiary-container text-m3-on-tertiary-container",
    variant === "tonal" &&
      color === "error" &&
      "bg-m3-error-container text-m3-on-error-container",
    variant === "tonal" && color === "plain" && "bg-m3-surface-container",

    hover && hoverBaseClasses(),
    focus && focusBaseClasses(),
    (hover || focus) &&
      variant &&
      CONTAINED.includes(variant) &&
      "disabled:bg-m3-on-surface/10",
  );
