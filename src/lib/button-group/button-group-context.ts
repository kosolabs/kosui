import type { Color, Orientation, Shape, Size, Variant } from "#lib/base.js";
import { createContext } from "svelte";

export type ToggleVariant = Exclude<Variant, "plain" | "text">;

export type ButtonGroupContext<T = unknown> = {
  readonly value: T | undefined;
  readonly name: string;
  readonly variant: ToggleVariant;
  readonly color: Color;
  readonly size: Size;
  readonly shape: Shape;
  readonly orientation: Orientation;
  select(value: T): void;
};

export const [getButtonGroupContext, setButtonGroupContext] =
  createContext<ButtonGroupContext>();
