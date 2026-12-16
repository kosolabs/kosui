import { clsx, type ClassValue as ClassInput } from "clsx";
import type { ClassValue } from "svelte/elements";
import { extendTailwindMerge } from "tailwind-merge";

export function noop() {}

export type ElementRef = {
  el?: HTMLElement;
};

export type ClassName = { class?: ClassValue };

const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      shadow: [
        "elevation-1",
        "elevation-2",
        "elevation-3",
        "elevation-4",
        "elevation-5",
      ],
    },
  },
});

/**
 * Resolves class values the way Svelte's `class` attribute does (strings,
 * arrays and objects), then merges conflicting Tailwind classes so later
 * values win.
 */
export function cn(...values: ClassInput[]): string {
  return twMerge(clsx(values));
}

export type ToggleEventWithTarget<T extends HTMLElement> = ToggleEvent & {
  currentTarget: EventTarget & T;
};

type UidProps = {
  prefix?: string;
  separator?: string;
};

export function uid({ prefix = "", separator = "-" }: UidProps = {}): string {
  const parts = [];
  if (prefix) {
    parts.push(prefix);
  }
  parts.push(Math.random().toString(36).substring(2, 10));
  return parts.join(separator);
}

/**
 * Converts a kebab-case string to Title Case.
 *
 * @example
 *   toTitleCase("hello-world"); // returns "Hello World"
 *
 * @param kebab - The kebab-case string to convert
 * @returns The string converted to Title Case with spaces between words
 */
export function toTitleCase(kebab: string) {
  return kebab
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export class TypingBuffer {
  #prefix: string = "";
  #timer: ReturnType<typeof setTimeout> | undefined;
  #timeout: number = 500;

  constructor(timeout?: number) {
    if (timeout !== undefined) {
      this.#timeout = timeout;
    }
  }

  get prefix(): string {
    return this.#prefix;
  }

  append(char: string): string {
    clearTimeout(this.#timer);
    this.#prefix += char;
    this.#timer = setTimeout(() => (this.#prefix = ""), this.#timeout);
    return this.prefix;
  }
}

/**
 * Checks if the given text matches the specified prefix. The match ignores
 * case and accents, and can match whole words or prefixes of words.
 *
 * @param text - The text to be checked.
 * @param prefix - The prefix to match against the text.
 * @returns `true` if the text matches the prefix, `false` otherwise.
 */
export function match(text: string, prefix: string): boolean {
  const TOKEN_SPLITTER = /[-_\s.,!?;:@]/;
  const foldedText = fold(text);
  const foldedPrefix = fold(prefix);

  if (foldedText.startsWith(foldedPrefix)) {
    return true;
  }

  const words = foldedText.split(TOKEN_SPLITTER).filter((w) => w);
  const prefixWords = foldedPrefix.split(TOKEN_SPLITTER).filter((w) => w);
  for (const prefixWord of prefixWords) {
    let isPrefix = false;
    for (const word of words) {
      if (word.startsWith(prefixWord)) {
        isPrefix = true;
      }
    }
    if (!isPrefix) return false;
  }
  return true;
}

function fold(text: string): string {
  return text.normalize("NFD").replace(/\p{M}/gu, "").toLocaleLowerCase();
}
