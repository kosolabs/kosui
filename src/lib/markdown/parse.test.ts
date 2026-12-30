import { expect, test } from "vitest";
import { parseMarkdown } from "./parse.js";
import type { MarkdownPlugin, MarkdownToken } from "./types.js";

/** Shows tokens as nested lists of their type, or for text, what it says. */
function outline(tokens: MarkdownToken[]): unknown[] {
  return tokens.map(({ type, text, tokens }) => {
    if (type === "text") return text;
    return tokens.length ? [type, ...outline(tokens)] : type;
  });
}

test("links resolve to definitions, and stay text without one", () => {
  const [paragraph] = parseMarkdown("[a][Docs] [b]\n\n[docs]: /url 'Title'");
  expect(outline(paragraph.tokens)).toEqual([["link", "a"], " ", "[b]"]);
  expect(paragraph.tokens[0]).toMatchObject({ href: "/url", title: "Title" });
});

test("links that could run scripts lose their target", () => {
  const [paragraph] = parseMarkdown("[a](javascript:alert) ![b](data:x)");
  expect(paragraph.tokens[0]).toMatchObject({ type: "link", href: "" });
  expect(paragraph.tokens[2]).toMatchObject({ type: "image", href: "" });
});

test("table rows keep empty and missing cells", () => {
  const [table] = parseMarkdown(
    "| a | b | c |\n|--|:-:|--|\n| 1 | | 3 |\n| 4 |",
  );
  expect(outline([table])).toEqual([
    [
      "table",
      ["tableRow", ["tableCell", "a"], ["tableCell", "b"], ["tableCell", "c"]],
      ["tableRow", ["tableCell", "1"], "tableCell", ["tableCell", "3"]],
      ["tableRow", ["tableCell", "4"], "tableCell", "tableCell"],
    ],
  ]);
});

test("only a loose list has paragraphs", () => {
  expect(outline(parseMarkdown("- a\n- b"))).toEqual([
    ["list", ["listItem", "a"], ["listItem", "b"]],
  ]);
  expect(outline(parseMarkdown("- a\n\n- b"))).toEqual([
    [
      "list",
      ["listItem", ["paragraph", "a"]],
      ["listItem", ["paragraph", "b"]],
    ],
  ]);
});

test("a plugin's nodes keep their names, text and place", () => {
  const mention: MarkdownPlugin = {
    grammar: {
      defineNodes: ["Mention"],
      parseInline: [
        {
          name: "Mention",
          parse(context, next, position) {
            const match = /^@\w+/.exec(context.slice(position, context.end));
            if (!match) return -1;
            const end = position + match[0].length;
            return context.addElement(context.elt("Mention", position, end));
          },
        },
      ],
    },
  };
  const [paragraph] = parseMarkdown("hi @ana!", { plugins: [mention] });
  expect(paragraph.tokens[1]).toMatchObject({
    type: "node",
    name: "Mention",
    text: "@ana",
    from: 3,
    to: 7,
  });
});
