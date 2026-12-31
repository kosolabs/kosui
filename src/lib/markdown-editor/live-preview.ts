import {
  resolveLink,
  linkTargets,
  linkText,
  type LinkTargets,
} from "#lib/markdown/parse.js";
import type { MarkdownPlugin, MarkdownToken } from "#lib/markdown/types.js";
import { syntaxTree } from "@codemirror/language";
import {
  StateEffect,
  StateField,
  type EditorState,
  type Extension,
  type Range,
} from "@codemirror/state";
import {
  Decoration,
  EditorView,
  keymap,
  ViewPlugin,
  type DecorationSet,
  type WidgetType,
} from "@codemirror/view";
import type { SyntaxNode } from "@lezer/common";
import { BulletWidget, CheckboxWidget, TokenWidget } from "./widgets.js";
import type { RenderToken } from "./widgets.js";

export type LivePreviewOptions = {
  plugins: MarkdownPlugin[];
  /** Hides Markdown's marks and renders its nodes, except where the cursor is. */
  preview: boolean;
  render: RenderToken;
  /** Reads one node into tokens the viewer can render. */
  read: (
    node: SyntaxNode,
    source: string,
    targets: LinkTargets,
  ) => MarkdownToken[];
};

const CLASSES: Record<string, string> = {
  Emphasis: "italic",
  StrongEmphasis: "font-bold",
  Strikethrough: "line-through",
  InlineCode:
    "rounded-sm bg-m3-surface-container py-0.5 font-mono text-[0.875em]",
  URL: "text-m3-primary",
  LinkTitle: "text-m3-on-surface-variant",
  LinkLabel: "text-m3-on-surface-variant",
  HeaderMark: "text-m3-on-surface-variant",
  EmphasisMark: "text-m3-on-surface-variant",
  StrikethroughMark: "text-m3-on-surface-variant",
  CodeMark: "text-m3-on-surface-variant",
  CodeInfo: "text-m3-on-surface-variant",
  LinkMark: "text-m3-on-surface-variant",
  ListMark: "text-m3-on-surface-variant",
  QuoteMark: "text-m3-on-surface-variant",
  HTMLTag: "font-mono text-[0.875em] text-m3-on-surface-variant",
};

const LINE_CLASSES: Record<string, string> = {
  ATXHeading1: "text-2xl font-medium",
  ATXHeading2: "text-xl font-medium",
  ATXHeading3: "text-lg font-medium",
  ATXHeading4: "font-medium",
  ATXHeading5: "font-medium",
  ATXHeading6: "font-medium",
  SetextHeading1: "text-2xl font-medium",
  SetextHeading2: "text-xl font-medium",
  Blockquote:
    "ml-4 border-l-4 border-m3-outline-variant pl-3! text-m3-on-surface-variant",
  FencedCode: "mx-4 bg-m3-surface-container px-3! font-mono text-sm",
  CodeBlock: "mx-4 bg-m3-surface-container px-3! font-mono text-sm",
  HTMLBlock: "font-mono text-sm text-m3-on-surface-variant",
  Table: "font-mono text-sm",
};

const RENDERED_BLOCKS = new Set([
  "CodeBlock",
  "FencedCode",
  "HorizontalRule",
  "Table",
]);

const URL_PARENTS = new Set(["Autolink", "Image", "Link", "LinkReference"]);

const setFocused = StateEffect.define<boolean>();
const setPointerDown = StateEffect.define<boolean>();

type Preview = {
  decorations: DecorationSet;
  focused: boolean;
  pointerDown: boolean;
};

export function livePreview(options: LivePreviewOptions): Extension {
  const field = StateField.define<Preview>({
    create: (state) => ({
      decorations: decorate(state, false, options),
      focused: false,
      pointerDown: false,
    }),
    update(value, tr) {
      let { focused, pointerDown } = value;
      for (const effect of tr.effects) {
        if (effect.is(setFocused)) focused = effect.value;
        if (effect.is(setPointerDown)) pointerDown = effect.value;
      }
      // Marks that appeared mid-click would move the text under the pointer.
      if (pointerDown) {
        const decorations = value.decorations.map(tr.changes);
        return { decorations, focused, pointerDown };
      }
      const isUnchanged =
        !tr.docChanged &&
        !tr.selection &&
        focused === value.focused &&
        !value.pointerDown &&
        syntaxTree(tr.startState) === syntaxTree(tr.state);
      if (isUnchanged) return value;
      return {
        decorations: decorate(tr.state, focused, options),
        focused,
        pointerDown,
      };
    },
    provide: (field) =>
      EditorView.decorations.from(field, ({ decorations }) => decorations),
  });

  return [
    field,
    EditorView.focusChangeEffect.of((_, focused) => setFocused.of(focused)),
    trackPointer,
    enterBlocks(field),
    keymap.of([{ key: "Mod-Enter", run: (view) => openLink(view, options) }]),
  ];
}

const trackPointer = ViewPlugin.define((view) => {
  const win = view.dom.ownerDocument.defaultView!;
  const down = (event: PointerEvent) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    view.dispatch({ effects: setPointerDown.of(true) });
    win.addEventListener("pointerup", up, { once: true });
    win.addEventListener("pointercancel", up, { once: true });
  };
  const up = () => {
    stop();
    view.dispatch({ effects: setPointerDown.of(false) });
  };
  const stop = () => {
    win.removeEventListener("pointerup", up);
    win.removeEventListener("pointercancel", up);
  };
  view.contentDOM.addEventListener("pointerdown", down, true);
  return {
    destroy() {
      stop();
      view.contentDOM.removeEventListener("pointerdown", down, true);
    },
  };
});

/** Arrow keys skip a rendered block, so they step into its source instead. */
function enterBlocks(field: StateField<Preview>): Extension {
  function move(view: EditorView, forward: boolean): boolean {
    const { state } = view;
    const { main } = state.selection;
    if (!main.empty) return false;
    const line = state.doc.lineAt(main.head);
    const edge = forward ? line.to + 1 : line.from - 1;
    if (edge < 0 || edge > state.doc.length) return false;

    const row = view.moveToLineBoundary(main, forward);
    const caret = view.coordsAtPos(main.head);
    const last = view.coordsAtPos(forward ? line.to : line.from);
    const isOnLastRow =
      row.head === (forward ? line.to : line.from) ||
      (!!caret && !!last && Math.abs(caret.top - last.top) < 2);
    if (!isOnLastRow) return false;

    let target: number | undefined;
    state.field(field).decorations.between(edge, edge, (from, to, value) => {
      if (value.spec.block && value.spec.widget) target = forward ? from : to;
    });
    if (target === undefined) return false;
    view.dispatch({
      selection: { anchor: target },
      scrollIntoView: true,
      userEvent: "select",
    });
    return true;
  }
  return EditorView.domEventHandlers({
    keydown(event, view) {
      if (event.shiftKey || event.altKey || event.metaKey || event.ctrlKey) {
        return false;
      }
      if (event.key === "ArrowDown") return move(view, true);
      if (event.key === "ArrowUp") return move(view, false);
      return false;
    },
  });
}

/** Opens the link at the cursor in a new tab, as the key does on a link. */
function openLink({ state }: EditorView, { read }: LivePreviewOptions) {
  const { head } = state.selection.main;
  const source = state.doc.toString();
  const targets = linkTargets(syntaxTree(state), source);
  for (const side of [-1, 1] as const) {
    let node: SyntaxNode | null = syntaxTree(state).resolveInner(head, side);
    for (; node; node = node.parent) {
      if (!isLinkNode(node)) continue;
      const [token] = read(node, source, targets);
      if (token?.type !== "link" || !token.href) continue;
      window.open(token.href, "_blank", "noopener");
      return true;
    }
  }
  return false;
}

function decorate(
  state: EditorState,
  focused: boolean,
  options: LivePreviewOptions,
): DecorationSet {
  return new Decorator(state, focused, options).decorate();
}

class Decorator {
  readonly #state: EditorState;
  readonly #options: LivePreviewOptions;
  readonly #isEditing: boolean;
  readonly #source: string;
  readonly #targets: LinkTargets;
  readonly #classes: Record<string, string>;
  readonly #lineClasses: Record<string, string>;
  readonly #nodes: Set<string>;
  readonly #ranges: Range<Decoration>[] = [];

  constructor(
    state: EditorState,
    focused: boolean,
    options: LivePreviewOptions,
  ) {
    const { plugins } = options;
    this.#state = state;
    this.#options = options;
    this.#isEditing = focused && !state.readOnly;
    this.#source = state.doc.toString();
    this.#targets = linkTargets(syntaxTree(state), this.#source);
    this.#classes = merge(CLASSES, plugins, "classes");
    this.#lineClasses = merge(LINE_CLASSES, plugins, "lineClasses");
    this.#nodes = new Set(
      plugins.flatMap(({ nodes }) => Object.keys(nodes ?? {})),
    );
  }

  decorate(): DecorationSet {
    syntaxTree(this.#state).iterate({
      enter: ({ node }) => {
        if (this.#options.preview && this.#replace(node)) return false;
        this.#style(node);
      },
    });
    return Decoration.set(this.#ranges, true);
  }

  #style(node: SyntaxNode) {
    const { name, from, to } = node;
    const lineClass = this.#lineClasses[name];
    if (lineClass) {
      const { doc } = this.#state;
      const last = doc.lineAt(to).number;
      for (let n = doc.lineAt(from).number; n <= last; n++) {
        this.#ranges.push(
          Decoration.line({ class: lineClass }).range(doc.line(n).from),
        );
      }
    }
    if (name === "Link" && !this.#target(node)) return;
    const markClass =
      name === "Link" ? "text-m3-primary underline" : this.#classes[name];
    if (markClass && from < to) {
      this.#ranges.push(
        Decoration.mark({ class: markClass, inclusive: false }).range(from, to),
      );
    }
  }

  /** Hides or renders a node. Returns whether what's inside is dealt with. */
  #replace(node: SyntaxNode): boolean {
    const { name, from, to, parent } = node;

    if (this.#rendersAsBlock(node)) {
      const { doc } = this.#state;
      const start = doc.lineAt(from).from;
      const end = doc.lineAt(to).to;
      if (this.#isEdited(start, end)) return false;
      return this.#render(node, start, end, true);
    }

    const isInline = !this.#source.slice(from, to).includes("\n");
    const isImage = name === "Image" && !!this.#target(node)?.href;
    if (isInline && (isImage || this.#nodes.has(name)) && !isBlock(node)) {
      return !this.#isEdited(from, to) && this.#render(node, from, to, false);
    }

    switch (name) {
      case "HeaderMark":
        if (parent?.name.startsWith("Setext")) return false;
        return !this.#isLineEdited(from) && this.#hide(...this.#padded(node));
      case "QuoteMark":
        return !this.#isLineEdited(from) && this.#hide(from, to);
      case "EmphasisMark":
      case "StrikethroughMark":
      case "CodeMark":
        if (!parent || parent.name === "FencedCode") return false;
        return !this.#isEdited(parent.from, parent.to) && this.#hide(from, to);
      case "Escape":
        return !this.#isEdited(from, to) && this.#hide(from, from + 1);
      case "Autolink":
      case "Link":
      case "URL":
        return (
          this.#isLink(node) &&
          !this.#isEdited(from, to) &&
          this.#render(node, from, to, false)
        );
      case "ListMark":
        return this.#replaceListMark(node);
      case "TaskMarker":
        return !this.#isEdited(from, to) && this.#replaceTaskMarker(node);
      default:
        return false;
    }
  }

  /** Whether a node is a link with text to show, not part of another node. */
  #isLink(node: SyntaxNode): boolean {
    if (!isLinkNode(node)) return false;
    if (node.name !== "Link") return true;
    const { from, to } = linkText(node, this.#source);
    return from < to && !!this.#target(node);
  }

  #replaceListMark(node: SyntaxNode): boolean {
    const { from, to, parent } = node;
    if (parent?.parent?.name !== "BulletList") return false;
    const task = parent.getChild("Task")?.getChild("TaskMarker");
    if (task) {
      return !this.#isEdited(from, task.to) && this.#hide(from, task.from);
    }
    return !this.#isEdited(from, to) && this.#widget(from, to, BULLET);
  }

  #replaceTaskMarker({ from, to, parent }: SyntaxNode): boolean {
    const mark = parent?.parent?.getChild("ListMark");
    if (mark && this.#isEdited(mark.from, to)) return false;
    const checked = /x/i.test(this.#source.slice(from, to));
    const label = this.#source.slice(to, parent?.to).trim().split("\n")[0];
    const { readOnly } = this.#state;
    return this.#widget(from, to, new CheckboxWidget(checked, label, readOnly));
  }

  #rendersAsBlock(node: SyntaxNode): boolean {
    if (node.parent?.parent || !node.parent) return false;
    if (RENDERED_BLOCKS.has(node.name)) return true;
    return isBlock(node) && this.#nodes.has(node.name);
  }

  #render(node: SyntaxNode, from: number, to: number, block: boolean) {
    const tokens = this.#options.read(node, this.#source, this.#targets);
    const text = this.#source.slice(node.from, node.to);
    const key = `${node.name}\n${text}\n${JSON.stringify(tokens.map(link))}`;
    const widget = new TokenWidget(
      key,
      tokens,
      this.#options.render,
      block,
      to - from,
    );
    this.#ranges.push(Decoration.replace({ widget, block }).range(from, to));
    return true;

    function link(token: MarkdownToken) {
      return "href" in token ? token.href : "";
    }
  }

  #widget(from: number, to: number, widget: WidgetType): boolean {
    this.#ranges.push(Decoration.replace({ widget }).range(from, to));
    return true;
  }

  #hide(from: number, to: number): boolean {
    if (from < to) this.#ranges.push(Decoration.replace({}).range(from, to));
    return true;
  }

  /** A heading's mark with the space that separates it from the text. */
  #padded({ from, to, parent }: SyntaxNode): [number, number] {
    if (from === parent?.from) {
      const space = /^[ \t]*/.exec(this.#source.slice(to))![0].length;
      return [from, to + space];
    }
    const before = this.#source.slice(parent?.from, from);
    return [from - (before.length - before.trimEnd().length), to];
  }

  #target(node: SyntaxNode) {
    return resolveLink(node, this.#source, this.#targets);
  }

  #isLineEdited(position: number): boolean {
    const { from, to } = this.#state.doc.lineAt(position);
    return this.#isEdited(from, to);
  }

  #isEdited(from: number, to: number): boolean {
    return (
      this.#isEditing &&
      this.#state.selection.ranges.some(
        (range) => range.from <= to && range.to >= from,
      )
    );
  }
}

const BULLET = new BulletWidget();

function isLinkNode({ name, parent }: SyntaxNode): boolean {
  if (name === "URL") return !URL_PARENTS.has(parent?.name ?? "");
  return name === "Autolink" || name === "Link";
}

function isBlock(node: SyntaxNode): boolean {
  return node.type.is("Block");
}

function merge(
  base: Record<string, string>,
  plugins: MarkdownPlugin[],
  key: "classes" | "lineClasses",
): Record<string, string> {
  return Object.assign(
    {},
    base,
    ...plugins.map(({ editor }) => editor?.[key] ?? {}),
  );
}
