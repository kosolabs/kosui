import { indentLess, indentMore } from "@codemirror/commands";
import { syntaxTree } from "@codemirror/language";
import { EditorSelection } from "@codemirror/state";
import type { Command, KeyBinding } from "@codemirror/view";

const LIST_ITEM =
  /^(?<indent>[\s>]*)(?:(?<bullet>[-*+])|(?<number>\d+)(?<dot>[.)]))(?<space>\s+)(?<task>\[[ xX]\]\s+)?/;
const QUOTE = /^\s*>[\s>]*/;

/** Starts the next list item or quoted line, or ends the list on an empty one. */
export const continueMarkup: Command = ({ state, dispatch }) => {
  const { main, ranges } = state.selection;
  if (ranges.length > 1 || !main.empty || state.readOnly) return false;
  const line = state.doc.lineAt(main.head);
  const prefix = LIST_ITEM.exec(line.text) ?? QUOTE.exec(line.text);
  if (!prefix || main.head < line.from + prefix[0].length) return false;
  if (isCode()) return false;

  if (prefix[0].length === line.text.length) {
    const to = line.to;
    dispatch(
      state.update({
        changes: { from: line.from, to },
        scrollIntoView: true,
        userEvent: "delete",
      }),
    );
    return true;
  }
  const insert = state.lineBreak + nextPrefix(prefix);
  dispatch(
    state.update({
      changes: { from: main.head, insert },
      selection: { anchor: main.head + insert.length },
      scrollIntoView: true,
      userEvent: "input",
    }),
  );
  return true;

  function isCode() {
    let node = syntaxTree(state).resolveInner(line.from, 1);
    for (; node.parent; node = node.parent) {
      if (node.name === "FencedCode" || node.name === "CodeBlock") return true;
    }
    return false;
  }
};

function nextPrefix({ 0: text, groups }: RegExpExecArray): string {
  if (!groups) return text;
  const { indent, bullet, number, dot, space, task } = groups;
  const mark = bullet ?? `${Number(number) + 1}${dot}`;
  return indent + mark + space + (task ? "[ ] " : "");
}

/** Puts a mark, like `**`, around each selection, or takes it off. */
export function toggleMark(mark: string): Command {
  return ({ state, dispatch }) => {
    if (state.readOnly) return false;
    const { length } = mark;
    const update = state.changeByRange(({ from, to }) => {
      const before = state.sliceDoc(from - length, from);
      const after = state.sliceDoc(to, to + length);
      // One star of a pair isn't emphasis, so it isn't a mark to take off.
      const isLonger =
        state.sliceDoc(from - length - 1, from - length) === mark[0] &&
        state.sliceDoc(from - length - 2, from - length - 1) !== mark[0];
      if (before === mark && after === mark && !isLonger) {
        return {
          changes: [
            { from: from - length, to: from },
            { from: to, to: to + length },
          ],
          range: EditorSelection.range(from - length, to - length),
        };
      }
      return {
        changes: [
          { from, insert: mark },
          { from: to, insert: mark },
        ],
        range: EditorSelection.range(from + length, to + length),
      };
    });
    dispatch(
      state.update(update, { scrollIntoView: true, userEvent: "input" }),
    );
    return true;
  };
}

export const markdownKeymap: KeyBinding[] = [
  { key: "Enter", run: continueMarkup },
  { key: "Mod-b", run: toggleMark("**"), preventDefault: true },
  { key: "Mod-i", run: toggleMark("*"), preventDefault: true },
  { key: "Mod-]", run: indentMore, preventDefault: true },
  { key: "Mod-[", run: indentLess, preventDefault: true },
];
