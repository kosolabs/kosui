<script module lang="ts">
  import type { Color, ColorProp, ShapeProp } from "#lib/base.js";
  import { baseClasses } from "#lib/base.js";
  import type { InputVariant } from "#lib/input/field.js";
  import MarkdownTokens from "#lib/markdown/markdown-tokens.svelte";
  import {
    markdownParser,
    TokenReader,
    type MarkdownOptions,
  } from "#lib/markdown/parse.js";
  import { cn, type ClassName, type ElementRef } from "#lib/utils.js";
  import {
    history,
    historyKeymap,
    isolateHistory,
    standardKeymap,
  } from "@codemirror/commands";
  import { defineLanguageFacet, Language } from "@codemirror/language";
  import {
    Compartment,
    EditorState,
    type Extension,
    type StateEffect,
  } from "@codemirror/state";
  import {
    EditorView,
    keymap,
    placeholder as placeholderText,
  } from "@codemirror/view";
  import { getAllContexts, mount, unmount, untrack } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import { markdownKeymap } from "./commands.js";
  import { livePreview } from "./live-preview.js";
  import type { RenderToken } from "./widgets.js";

  export type MarkdownEditorProps = {
    value?: string;
    /** Renders everything but what's being edited. Off, all of it is source. */
    preview?: boolean;
    placeholder?: string;
    readonly?: boolean;
    disabled?: boolean;
    variant?: InputVariant;
    /** CodeMirror extensions to add. */
    extensions?: Extension;
    /** CodeMirror's view, for commands and anything else it can do. */
    view?: EditorView;
  } & MarkdownOptions &
    ColorProp &
    ShapeProp &
    ElementRef &
    ClassName &
    Omit<HTMLAttributes<HTMLDivElement>, "children" | "placeholder">;

  const OUTLINES: Record<Color, string> = {
    primary: "has-focus-visible:outline-m3-primary",
    secondary: "has-focus-visible:outline-m3-secondary",
    tertiary: "has-focus-visible:outline-m3-tertiary",
    error: "has-focus-visible:outline-m3-error",
    plain: "text-m3-on-surface has-focus-visible:outline-current",
    inherit: "has-focus-visible:outline-current",
  };

  const VARIANTS: Record<InputVariant, string> = {
    outlined:
      "bg-m3-surface-container-lowest outline-1 outline-m3-outline hover:outline-m3-on-surface",
    filled:
      "border-b border-m3-on-surface-variant bg-m3-surface-container-highest hover:border-m3-on-surface",
    plain: "",
  };

  /** Attributes that describe the text box, which is inside the outer element. */
  const TEXT_BOX_ATTRIBUTES =
    /^(?:aria-.*|autocapitalize|autocorrect|enterkeyhint|id|inputmode|lang|spellcheck|tabindex|translate)$/;

  const theme = EditorView.theme({
    "&.cm-focused": { outline: "none" },
    ".cm-scroller": { fontFamily: "inherit", lineHeight: "inherit" },
    ".cm-content": { caretColor: "currentColor", padding: "0.75rem 0" },
    ".cm-line": { padding: "0 1rem" },
    ".cm-placeholder": {
      color: "var(--md-sys-color-on-surface-variant)",
      // As an inline block, one that wraps makes the caret as tall as itself.
      display: "inline",
    },
  });

  const languageData = defineLanguageFacet();
</script>

<script lang="ts">
  let {
    value = $bindable(""),
    el = $bindable(),
    view = $bindable(),
    class: className,
    preview = true,
    gfm = true,
    breaks = false,
    plugins = [],
    extensions = [],
    placeholder = "",
    readonly = false,
    disabled = false,
    variant = "outlined",
    color = "primary",
    shape = "xs",
    ...restProps
  }: MarkdownEditorProps = $props();

  const context = getAllContexts();
  const compartment = new Compartment();

  const isTextBoxAttribute = ([name]: [string, unknown]) =>
    TEXT_BOX_ATTRIBUTES.test(name);
  const outerProps = $derived(
    Object.fromEntries(
      Reflect.ownKeys(restProps)
        .filter(
          (key) => typeof key === "symbol" || !isTextBoxAttribute([key, 0]),
        )
        .map((key) => [key, restProps[key as keyof typeof restProps]]),
    ),
  );
  const textBoxAttributes = $derived(
    Object.fromEntries(
      Object.entries(restProps)
        .filter(isTextBoxAttribute)
        .filter(([, value]) => value !== undefined && value !== null)
        .map(([name, value]) => [name, String(value)]),
    ),
  );

  const render: RenderToken = $derived.by(() => {
    const current = plugins;
    return (target, tokens) => {
      const props = { tokens, plugins: current };
      const app = mount(MarkdownTokens, { target, props, context });
      return () => unmount(app);
    };
  });

  const configuration: Extension = $derived([
    new Language(
      languageData,
      markdownParser({ gfm, plugins }),
      [],
      "markdown",
    ),
    livePreview({
      plugins,
      preview,
      render,
      read: (node, source, targets) =>
        new TokenReader(source, targets, { breaks }).read(node),
    }),
    EditorState.readOnly.of(readonly || disabled),
    EditorView.editable.of(!disabled),
    EditorView.contentAttributes.of({
      autocapitalize: "sentences",
      autocorrect: "on",
      spellcheck: "true",
      ...(disabled && { "aria-disabled": "true" }),
      ...(readonly && { "aria-readonly": "true" }),
      ...textBoxAttributes,
    }),
    placeholder ? placeholderText(placeholder) : [],
    extensions,
  ]);

  function createEditor(parent: HTMLElement) {
    return untrack(() => {
      const editor = new EditorView({
        parent,
        state: EditorState.create({
          doc: value,
          extensions: [
            compartment.of(configuration),
            history(),
            keymap.of([...markdownKeymap, ...historyKeymap, ...standardKeymap]),
            EditorView.lineWrapping,
            theme,
            EditorView.updateListener.of(({ docChanged, state }) => {
              if (docChanged) value = state.doc.toString();
            }),
          ],
        }),
      });
      // Focusable by CodeMirror's tabindex, so a dialog would focus it on opening.
      editor.scrollDOM.addEventListener("focus", () => editor.focus());
      view = editor;
      return () => {
        editor.destroy();
        view = undefined;
      };
    });
  }

  $effect(() => {
    const effects: StateEffect<unknown> =
      compartment.reconfigure(configuration);
    untrack(() => view?.dispatch({ effects }));
  });

  $effect(() => {
    const next = value;
    untrack(() => {
      if (view) replaceText(view, next);
    });
  });

  /** Changes only what differs, so the cursor and undo history are kept. */
  function replaceText(view: EditorView, next: string) {
    const current = view.state.doc.toString();
    if (current === next) return;
    let from = 0;
    while (from < next.length && current[from] === next[from]) from++;
    let end = 0;
    const longest = Math.min(current.length, next.length) - from;
    while (end < longest && current.at(-1 - end) === next.at(-1 - end)) end++;
    view.dispatch({
      changes: {
        from,
        to: current.length - end,
        insert: next.slice(from, next.length - end),
      },
      annotations: isolateHistory.of("full"),
    });
  }
</script>

<div
  bind:this={el}
  class={cn(
    "grid min-w-0 grid-cols-1 grid-rows-1 overflow-hidden text-base wrap-break-word has-focus-visible:outline-2",
    VARIANTS[variant],
    OUTLINES[color],
    "has-aria-invalid:border-m3-error has-aria-invalid:outline-m3-error",
    baseClasses({ shape }),
    variant === "filled" && "rounded-b-none",
    disabled && "cursor-not-allowed text-m3-on-surface/38",
    className,
  )}
  {...outerProps}
  {@attach createEditor}
></div>
