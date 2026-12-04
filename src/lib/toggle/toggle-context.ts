import type { Color, Orientation, Shape, Size } from "#lib/base.js";
import { createContext } from "svelte";

export type ToggleContext<T = unknown> = {
  readonly value: T | undefined;
  readonly name: string;
  readonly color: Color;
  readonly size: Size;
  readonly shape: Shape;
  readonly orientation: Orientation;
  select(value: T): void;
};

export const [getToggleContext, setToggleContext] =
  createContext<ToggleContext>();
