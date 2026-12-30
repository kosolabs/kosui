import type { MarkdownToken } from "#lib/markdown/types.js";
import { cn } from "#lib/utils.js";
import { EditorView, WidgetType } from "@codemirror/view";

/** Renders tokens into an element, and returns a function that removes them. */
export type RenderToken = (
  target: HTMLElement,
  tokens: MarkdownToken[],
) => () => void;

/** Undoes how CodeMirror wraps source, so nodes wrap as they do in Markdown. */
const WRAPPING = "wrap-break-word break-normal whitespace-normal";

const cleanups = new WeakMap<HTMLElement, () => void>();

/** A node of Markdown, drawn as Markdown draws it. Clicking it edits it. */
export class TokenWidget extends WidgetType {
  readonly #key: string;
  readonly #tokens: MarkdownToken[];
  readonly #render: RenderToken;
  readonly #block: boolean;
  readonly #length: number;

  constructor(
    key: string,
    tokens: MarkdownToken[],
    render: RenderToken,
    block: boolean,
    length: number,
  ) {
    super();
    this.#key = key;
    this.#tokens = tokens;
    this.#render = render;
    this.#block = block;
    this.#length = length;
  }

  eq(other: TokenWidget): boolean {
    return other.#key === this.#key && other.#render === this.#render;
  }

  toDOM(view: EditorView): HTMLElement {
    const dom: HTMLElement = document.createElement(
      this.#block ? "div" : "span",
    );
    dom.className = cn(WRAPPING, this.#block && "px-4 py-1.5");
    const remove = this.#render(dom, this.#tokens);
    const resizes = new ResizeObserver(() => view.requestMeasure());
    resizes.observe(dom);
    cleanups.set(dom, () => {
      resizes.disconnect();
      remove();
    });
    dom.addEventListener("click", (event) => {
      const isInteractive = (event.target as Element).closest(
        "a, button, input, select, summary, textarea",
      );
      if (event.defaultPrevented || isInteractive || view.state.readOnly) {
        return;
      }
      this.#edit(view, view.posAtDOM(dom), event);
    });
    return dom;
  }

  /** Shows the source, then puts the cursor where the click lands in it. */
  #edit(
    view: EditorView,
    from: number,
    { clientX: x, clientY: y }: MouseEvent,
  ) {
    view.focus();
    view.dispatch({ selection: { anchor: from } });
    if (!this.#block) return;
    const clicked = view.posAtCoords({ x, y }, false);
    const anchor = Math.min(Math.max(clicked, from), from + this.#length);
    view.dispatch({ selection: { anchor } });
  }

  destroy(dom: HTMLElement) {
    cleanups.get(dom)?.();
    cleanups.delete(dom);
  }

  ignoreEvent(): boolean {
    return true;
  }
}

export class BulletWidget extends WidgetType {
  eq(): boolean {
    return true;
  }

  toDOM(): HTMLElement {
    const dom = document.createElement("span");
    dom.textContent = "•";
    return dom;
  }

  ignoreEvent(): boolean {
    return false;
  }
}

export class CheckboxWidget extends WidgetType {
  readonly #checked: boolean;
  readonly #label: string;
  readonly #disabled: boolean;

  constructor(checked: boolean, label: string, disabled: boolean) {
    super();
    this.#checked = checked;
    this.#label = label;
    this.#disabled = disabled;
  }

  eq(other: CheckboxWidget): boolean {
    return (
      other.#checked === this.#checked &&
      other.#label === this.#label &&
      other.#disabled === this.#disabled
    );
  }

  toDOM(view: EditorView): HTMLElement {
    const dom = document.createElement("input");
    dom.type = "checkbox";
    dom.checked = this.#checked;
    dom.disabled = this.#disabled;
    dom.setAttribute("aria-label", this.#label);
    dom.className = "size-4 align-[-0.125em] accent-m3-primary";
    dom.addEventListener("change", () => {
      const from = view.posAtDOM(dom) + 1;
      const insert = dom.checked ? "x" : " ";
      view.dispatch({
        changes: { from, to: from + 1, insert },
        userEvent: "input",
      });
    });
    return dom;
  }

  ignoreEvent(): boolean {
    return true;
  }
}
