import type { Color, Size } from "#lib/base.js";
import { createContext } from "svelte";
import type { IndicatorTransitions } from "./indicator.js";

export type TabsLevel = "primary" | "secondary";

export type TabsContext<T = unknown> = {
  readonly value: T;
  readonly color: Color;
  readonly size: Size;
  readonly level: TabsLevel;
  readonly indicator: IndicatorTransitions;
  select(value: T): void;
  tabId(value: T): string;
  panelId(value: T): string;
};

export const [getTabsContext, setTabsContext] = createContext<TabsContext>();
