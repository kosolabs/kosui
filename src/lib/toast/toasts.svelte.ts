import { createContext, untrack } from "svelte";

export type ToastOptions = {
  message: string;
  action?: string;
  duration?: number;
  signal?: AbortSignal;
};

export type ToastRequest = ToastOptions & {
  resolve: (acted: boolean) => void;
};

export class Toasts {
  current: ToastRequest | undefined = $state.raw();
  open = $state(false);
  /** Open modal dialogs, newest last. A modal makes the rest of the page inert. */
  modals: HTMLDialogElement[] = $state.raw([]);
  #active: ToastRequest | undefined;
  #queue: ToastRequest[] = [];

  show(options: ToastOptions): Promise<boolean> {
    return new Promise((resolve) => {
      if (options.signal?.aborted) return resolve(false);
      const request = { ...options, resolve };
      this.#queue.push(request);
      options.signal?.addEventListener("abort", () => this.#withdraw(request));
      if (!this.#active) this.#next();
    });
  }

  /** Shows toasts inside `dialog` until the returned function is called. */
  addModal(dialog: HTMLDialogElement): () => void {
    this.modals = [...untrack(() => this.modals), dialog];
    return () => (this.modals = this.modals.filter((open) => open !== dialog));
  }

  settle(acted: boolean) {
    this.#active?.resolve(acted);
    this.#next();
  }

  #withdraw(request: ToastRequest) {
    if (request === this.#active) return this.settle(false);
    this.#queue = this.#queue.filter((queued) => queued !== request);
    request.resolve(false);
  }

  #next() {
    this.#active = this.#queue.shift();
    if (this.#active) this.current = this.#active;
    this.open = this.#active !== undefined;
  }
}

export const [getToasts, setToasts, hasToasts] = createContext<Toasts>();
