import { createContext } from "svelte";
import { MediaQuery } from "svelte/reactivity";
import { KOSUI_SOURCE } from "./theme-generator/scheme.js";

export type ThemeName = "light" | "dark" | "system";

const KEY = "theme";
const SOURCE_KEY = "theme-source";

function stored(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function store(key: string, value: string | null) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {
    return;
  }
}

function storedName(): ThemeName {
  const value = stored(KEY);
  return value === "light" || value === "dark" ? value : "system";
}

export class Theme {
  #systemDark = new MediaQuery("(prefers-color-scheme: dark)");
  #name: ThemeName = $state(storedName());
  #source = $state(stored(SOURCE_KEY) ?? KOSUI_SOURCE);

  get name(): ThemeName {
    return this.#name;
  }

  get dark(): boolean {
    return this.#name === "system"
      ? this.#systemDark.current
      : this.#name === "dark";
  }

  /** The color the site's palette is generated from. */
  get source(): string {
    return this.#source;
  }

  set source(value: string) {
    this.#source = value;
    store(SOURCE_KEY, value === KOSUI_SOURCE ? null : value);
  }

  set(name: ThemeName) {
    this.#name = name;
    store(KEY, name === "system" ? null : name);
  }

  cycle() {
    const order: ThemeName[] = this.#systemDark.current
      ? ["system", "light", "dark"]
      : ["system", "dark", "light"];
    this.set(order[(order.indexOf(this.#name) + 1) % order.length]);
  }
}

export const [getTheme, setTheme] = createContext<Theme>();
