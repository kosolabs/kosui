// Springs a button's corners between shapes. Visibility is inherited, so
// animating it would keep the button on screen after its container hides.
export const MORPH =
  "motion-safe:[transition:all_150ms_cubic-bezier(0.4,0,0.2,1),border-radius_350ms_cubic-bezier(0.42,1.67,0.21,0.9),visibility_0s]";
