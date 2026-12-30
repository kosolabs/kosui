import { browser } from "$app/env";

export const prerender = true;
export const ssr = false;

// Without the font, text wraps differently and moves the page when it arrives.
export async function load() {
  if (!browser) return;
  // The letter picks the Latin file; the default, a space, is in every language's.
  await document.fonts.load("1em 'Nunito Variable'", "a").catch(() => {});
}
