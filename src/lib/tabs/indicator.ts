import { cubicOut } from "svelte/easing";
import { prefersReducedMotion } from "svelte/motion";
import type { TransitionConfig } from "svelte/transition";

export type IndicatorTransitions = {
  leave(node: Element): TransitionConfig;
  arrive(node: Element): () => TransitionConfig;
};

/**
 * Moves a tab list's indicator from the tab it leaves to the tab it arrives
 * at. Svelte runs a transition that returns a function a microtask later, by
 * which time `leave` has measured where the indicator was.
 */
export function slidingIndicator(): IndicatorTransitions {
  let from: DOMRect | undefined;
  return {
    leave(node) {
      from = node.getBoundingClientRect();
      return { duration: 0 };
    },
    arrive(node) {
      return () => {
        const start = from;
        from = undefined;
        if (!start || prefersReducedMotion.current) return {};
        const end = node.getBoundingClientRect();
        const dx = start.left - end.left;
        const sx = start.width / end.width;
        return {
          duration: 250,
          easing: cubicOut,
          css: (t, u) =>
            `transform-origin: left; translate: ${u * dx}px; scale: ${t + u * sx} 1;`,
        };
      };
    },
  };
}
