import { MediaQuery } from "svelte/reactivity";

export type ThemeName = "light" | "dark" | "system";

const KEY = "theme";

function stored(): ThemeName {
  try {
    const value = localStorage.getItem(KEY);
    return value === "light" || value === "dark" ? value : "system";
  } catch {
    return "system";
  }
}

export class Theme {
  #systemDark = new MediaQuery("(prefers-color-scheme: dark)");
  #name: ThemeName = $state(stored());

  get name(): ThemeName {
    return this.#name;
  }

  get dark(): boolean {
    return this.#name === "system"
      ? this.#systemDark.current
      : this.#name === "dark";
  }

  set(name: ThemeName) {
    this.#name = name;
    try {
      if (name === "system") localStorage.removeItem(KEY);
      else localStorage.setItem(KEY, name);
    } catch {
      return;
    }
  }

  cycle() {
    const order: ThemeName[] = this.#systemDark.current
      ? ["system", "light", "dark"]
      : ["system", "dark", "light"];
    this.set(order[(order.indexOf(this.#name) + 1) % order.length]);
  }
}
