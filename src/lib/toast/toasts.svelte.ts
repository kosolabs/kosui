import { createContext } from "svelte";

export type ToastOptions = {
  message: string;
  action?: string;
  duration?: number;
  signal?: AbortSignal;
};

/**
 * `true` if someone chose the action, `false` if they closed the toast, and
 * `undefined` if it timed out or was withdrawn.
 */
export type ToastResult = boolean | undefined;

export type ToastRequest = ToastOptions & {
  resolve: (result: ToastResult) => void;
};

export class Toasts {
  current: ToastRequest | undefined = $state.raw();
  open = $state(false);
  #active: ToastRequest | undefined;
  #queue: ToastRequest[] = [];

  show(options: ToastOptions): Promise<ToastResult> {
    return new Promise((resolve) => {
      if (options.signal?.aborted) return resolve(undefined);
      const request = { ...options, resolve };
      this.#queue.push(request);
      options.signal?.addEventListener("abort", () => this.#withdraw(request));
      if (!this.#active) this.#next();
    });
  }

  settle(result: ToastResult) {
    this.#active?.resolve(result);
    this.#next();
  }

  #withdraw(request: ToastRequest) {
    if (request === this.#active) return this.settle(undefined);
    this.#queue = this.#queue.filter((queued) => queued !== request);
    request.resolve(undefined);
  }

  #next() {
    this.#active = this.#queue.shift();
    if (this.#active) this.current = this.#active;
    this.open = this.#active !== undefined;
  }
}

export const [getToasts, setToasts] = createContext<Toasts>();
