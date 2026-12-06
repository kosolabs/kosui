import { createContext } from "svelte";

export type ToastOptions = {
  message: string;
  action?: string;
  duration?: number;
};

export type ToastRequest = ToastOptions & {
  resolve: (acted: boolean) => void;
};

export class Toasts {
  current: ToastRequest | undefined = $state.raw();
  open = $state(false);
  #active: ToastRequest | undefined;
  #queue: ToastRequest[] = [];

  show(options: ToastOptions): Promise<boolean> {
    return new Promise((resolve) => {
      this.#queue.push({ ...options, resolve });
      if (!this.#active) this.#next();
    });
  }

  settle(acted: boolean) {
    this.#active?.resolve(acted);
    this.#next();
  }

  #next() {
    this.#active = this.#queue.shift();
    if (this.#active) this.current = this.#active;
    this.open = this.#active !== undefined;
  }
}

export const [getToasts, setToasts] = createContext<Toasts>();
