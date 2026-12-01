import type { Color, Size } from "#lib/base.js";
import { createContext } from "svelte";

export type RadioContext<T = unknown> = {
  readonly value: T | undefined;
  readonly name: string;
  readonly color: Color;
  readonly size: Size;
  select(value: T): void;
};

export const [getRadioContext, setRadioContext] = createContext<RadioContext>();
