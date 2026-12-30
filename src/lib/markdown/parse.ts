import type { SyntaxNode, Tree } from "@lezer/common";
import { GFM, parser, type MarkdownParser } from "@lezer/markdown";
import type { MarkdownPlugin, MarkdownToken, MarkdownTokens } from "./types.js";

export type MarkdownOptions = {
  gfm?: boolean;
  breaks?: boolean;
  plugins?: MarkdownPlugin[];
};

type LinkTarget = { href: string; title?: string };

export type LinkTargets = Map<string, LinkTarget>;

const SCHEME = /^[a-z][a-z\d+.-]*:/i;
const SAFE_SCHEME = /^(?:https?|mailto|tel):/i;
const BLANK_LINE = /\n[ \t>]*\n/;

const BUILT_IN = new Set(
  parser.configure(GFM).nodeSet.types.map(({ name }) => name),
);
const GFM_PARSER = parser.configure(GFM);

export function markdownParser({
  gfm = true,
  plugins = [],
}: MarkdownOptions): MarkdownParser {
  const grammars = plugins.flatMap(({ grammar }) => grammar ?? []);
  const base = gfm ? GFM_PARSER : parser;
  return grammars.length ? base.configure(grammars) : base;
}

export function parseMarkdown(
  value: string,
  options: MarkdownOptions = {},
): MarkdownToken[] {
  const tree = markdownParser(options).parse(value);
  const reader = new TokenReader(value, linkTargets(tree, value), options);
  return reader.blocks(tree.topNode);
}

/** Collects the `[label]: url` definitions that links can refer to. */
export function linkTargets(tree: Tree, source: string): LinkTargets {
  const targets: LinkTargets = new Map();
  tree.iterate({
    enter: ({ name, node }) => {
      if (name !== "LinkReference") return;
      const label = node.getChild("LinkLabel");
      const target = readTarget(node, source);
      if (!label || !target) return;
      const key = normalizeLabel(source.slice(label.from, label.to));
      if (!targets.has(key)) targets.set(key, target);
    },
  });
  return targets;
}

/** Where a link or image points, or undefined for one that isn't defined. */
export function resolveLink(
  node: SyntaxNode,
  source: string,
  targets: LinkTargets,
): LinkTarget | undefined {
  const target = readTarget(node, source);
  if (target) return target;
  if (/\]\(\s*\)$/.test(source.slice(node.from, node.to))) return { href: "" };
  const label = node.getChild("LinkLabel");
  const hasLabel = label && label.to - label.from > 2;
  const { from, to } = hasLabel ? label : linkText(node, source);
  return targets.get(normalizeLabel(source.slice(from, to)));
}

export class TokenReader {
  readonly #source: string;
  readonly #targets: LinkTargets;
  readonly #breaks: boolean;

  constructor(
    source: string,
    targets: LinkTargets,
    { breaks = false }: { breaks?: boolean },
  ) {
    this.#source = source;
    this.#targets = targets;
    this.#breaks = breaks;
  }

  blocks(parent: SyntaxNode): MarkdownToken[] {
    return children(parent).flatMap((node) => this.read(node));
  }

  read(node: SyntaxNode): MarkdownToken[] {
    const { name, from, to } = node;
    const token = <Type extends keyof MarkdownTokens>(
      type: Type,
      tokens: MarkdownToken[] = [],
      text = this.#slice(node),
    ) => ({ type, from, to, text, tokens });

    if (!BUILT_IN.has(name)) {
      const tokens = this.#inline(node, from, to, { trim: false });
      return [{ ...token("node", tokens), name }];
    }

    const heading = /^(?:ATX|Setext)Heading(\d)$/.exec(name);
    if (heading) {
      const depth = Number(heading[1]);
      return [{ ...token("heading", this.#inline(node)), depth }];
    }

    switch (name) {
      case "Paragraph":
        return [token("paragraph", this.#inline(node))];
      case "Blockquote":
        return [token("blockquote", this.blocks(node))];
      case "BulletList":
      case "OrderedList":
        return [this.#list(node)];
      case "FencedCode":
      case "CodeBlock":
        return [this.#code(node)];
      case "HorizontalRule":
        return [token("hr")];
      case "Table":
        return [this.#table(node)];
      case "HTMLBlock":
      case "CommentBlock":
      case "ProcessingInstructionBlock":
      case "HTMLTag":
      case "Comment":
      case "ProcessingInstruction":
        return [token("html", [], this.#withoutQuoteMarks(node))];
      case "Emphasis":
        return [token("em", this.#inline(node))];
      case "StrongEmphasis":
        return [token("strong", this.#inline(node))];
      case "Strikethrough":
        return [token("del", this.#inline(node))];
      case "InlineCode":
        return [token("codespan", [], this.#codespan(node))];
      case "HardBreak":
        return [token("br")];
      case "Escape":
        return [token("text", [], this.#slice(node).slice(1))];
      case "Entity":
        return [token("entity")];
      case "Link":
      case "Image":
        return this.#link(node);
      case "Autolink":
      case "URL":
        return [this.#autolink(node)];
      default:
        return [];
    }
  }

  #list(node: SyntaxNode): MarkdownTokens["list"] {
    const items = node.getChildren("ListItem");
    const isLoose =
      this.#hasBlankLine(items) ||
      items.some((item) =>
        this.#hasBlankLine(
          children(item).filter(({ name }) => name !== "ListMark"),
        ),
      );
    const mark = items[0]?.getChild("ListMark");
    return {
      type: "list",
      from: node.from,
      to: node.to,
      text: this.#slice(node),
      ordered: node.name === "OrderedList",
      start: mark ? parseInt(this.#slice(mark)) || 0 : 0,
      tokens: items.map((item) => this.#listItem(item, isLoose)),
    };
  }

  #hasBlankLine(siblings: SyntaxNode[]): boolean {
    return siblings.some(
      ({ from }, i) =>
        i > 0 && BLANK_LINE.test(this.#source.slice(siblings[i - 1].to, from)),
    );
  }

  #listItem(node: SyntaxNode, isLoose: boolean): MarkdownTokens["listItem"] {
    const marker = node.getChild("Task")?.getChild("TaskMarker");
    const tokens = children(node).flatMap((child): MarkdownToken[] => {
      const isText = child.name === "Paragraph" || child.name === "Task";
      if (!isText) return this.read(child);
      const content = this.#inline(child);
      if (!isLoose) return content;
      const { from, to } = child;
      const text = this.#slice(child);
      return [{ type: "paragraph", from, to, text, tokens: content }];
    });
    return {
      type: "listItem",
      from: node.from,
      to: node.to,
      text: this.#slice(node),
      tokens,
      task: !!marker,
      checked: !!marker && /x/i.test(this.#slice(marker)),
    };
  }

  #code(node: SyntaxNode): MarkdownTokens["code"] {
    const infoNode = node.getChild("CodeInfo");
    const info = infoNode ? this.#slice(infoNode) : "";
    return {
      type: "code",
      from: node.from,
      to: node.to,
      text: node
        .getChildren("CodeText")
        .map((text) => this.#slice(text))
        .join(""),
      info,
      lang: info.split(/\s/)[0],
      tokens: [],
    };
  }

  #codespan(node: SyntaxNode): string {
    const [open, close] = node.getChildren("CodeMark");
    let text = this.#source.slice(open.to, close.from).replaceAll("\n", " ");
    if (/^ .*[^ ].* $/.test(text)) text = text.slice(1, -1);
    const isInTable = node.matchContext(["TableCell"]);
    return isInTable ? text.replaceAll("\\|", "|") : text;
  }

  #table(node: SyntaxNode): MarkdownTokens["table"] {
    const delimiter = node.getChild("TableDelimiter");
    const alignments = delimiter
      ? this.#slice(delimiter)
          .replace(/^\s*\|?|\|?\s*$/g, "")
          .split("|")
          .map((column) => alignment(column.trim()))
      : [];
    const header = node.getChild("TableHeader");
    const rows = [...(header ? [header] : []), ...node.getChildren("TableRow")];
    return {
      type: "table",
      from: node.from,
      to: node.to,
      text: this.#slice(node),
      tokens: rows.map((row) => this.#tableRow(row, alignments)),
    };
  }

  #tableRow(
    node: SyntaxNode,
    alignments: MarkdownTokens["tableCell"]["align"][],
  ): MarkdownTokens["tableRow"] {
    // The parser leaves out empty cells, so count the pipes between them.
    const cells: SyntaxNode[] = [];
    let column = 0;
    for (const child of children(node)) {
      if (child.name === "TableCell") cells[column] = child;
      else if (child.from > node.from) column++;
    }
    const { from, to } = node;
    const header = node.name === "TableHeader";
    return {
      type: "tableRow",
      from,
      to,
      text: this.#slice(node),
      tokens: alignments.map((align, i) => {
        const cell = cells[i];
        return {
          type: "tableCell",
          from: cell?.from ?? to,
          to: cell?.to ?? to,
          text: cell ? this.#slice(cell) : "",
          header,
          align,
          tokens: cell ? this.#inline(cell) : [],
        };
      }),
    };
  }

  #link(node: SyntaxNode): MarkdownToken[] {
    const { name, from, to } = node;
    const target = resolveLink(node, this.#source, this.#targets);
    if (!target) return this.#inline(node, from, to, { trim: false });

    const content = linkText(node, this.#source);
    const tokens = this.#inline(node, content.from, content.to);
    const link = { from, to, ...target, href: safeUrl(target.href) };
    if (name === "Image") {
      return [{ type: "image", ...link, text: plainText(tokens), tokens: [] }];
    }
    return [{ type: "link", ...link, text: this.#slice(node), tokens }];
  }

  #autolink(node: SyntaxNode): MarkdownTokens["link"] {
    const url = node.name === "URL" ? node : (node.getChild("URL") ?? node);
    const { from, to } = url;
    const text = this.#slice(url);
    const scheme = SCHEME.test(text)
      ? ""
      : text.includes("@")
        ? "mailto:"
        : "http://";
    return {
      type: "link",
      from: node.from,
      to: node.to,
      text: this.#slice(node),
      href: safeUrl(scheme + text),
      tokens: [{ type: "text", from, to, text, tokens: [] }],
    };
  }

  /** Reads the text between two positions, and the nodes in it. */
  #inline(
    parent: SyntaxNode,
    from = parent.from,
    to = parent.to,
    { trim = true } = {},
  ): MarkdownToken[] {
    const tokens: MarkdownToken[] = [];
    let position = from;
    for (const node of children(parent)) {
      if (node.from < from || node.to > to) continue;
      // Only a link that isn't defined is read with its brackets, as text.
      if (LINK_PARTS.has(node.name) && LINKS.has(parent.name)) continue;
      tokens.push(...this.#text(position, node.from), ...this.read(node));
      position = node.to;
    }
    tokens.push(...this.#text(position, to));
    if (trim) trimEnds(tokens);
    return tokens;
  }

  #text(from: number, to: number): MarkdownToken[] {
    if (from >= to) return [];
    const text = this.#source.slice(from, to);
    if (!this.#breaks || !text.includes("\n")) {
      return [{ type: "text", from, to, text, tokens: [] }];
    }
    let position = from;
    return text.split("\n").flatMap((line, i): MarkdownToken[] => {
      const start = position;
      position += line.length + 1;
      const end = start + line.length;
      const tokens: MarkdownToken[] = line
        ? [{ type: "text", from: start, to: end, text: line, tokens: [] }]
        : [];
      return i === 0
        ? tokens
        : [
            { type: "br", from: start - 1, to: start, text: "\n", tokens: [] },
            ...tokens,
          ];
    });
  }

  #withoutQuoteMarks(node: SyntaxNode): string {
    let text = "";
    let position = node.from;
    for (const { from, to } of node.getChildren("QuoteMark")) {
      text += this.#source.slice(position, from);
      position = to;
    }
    return text + this.#source.slice(position, node.to);
  }

  #slice({ from, to }: { from: number; to: number }): string {
    return this.#source.slice(from, to);
  }
}

const LINKS = new Set(["Link", "Image"]);
const LINK_PARTS = new Set(["LinkMark", "LinkLabel", "LinkTitle", "URL"]);

function children(node: SyntaxNode): SyntaxNode[] {
  const nodes: SyntaxNode[] = [];
  for (let child = node.firstChild; child; child = child.nextSibling) {
    nodes.push(child);
  }
  return nodes;
}

function readTarget(node: SyntaxNode, source: string): LinkTarget | undefined {
  const url = node.getChild("URL");
  if (!url) return undefined;
  const title = node.getChild("LinkTitle");
  return {
    href: unescape(source.slice(url.from, url.to).replace(/^<(.*)>$/, "$1")),
    title: title
      ? unescape(source.slice(title.from + 1, title.to - 1))
      : undefined,
  };
}

/** The range between a link's or image's square brackets. */
export function linkText(node: SyntaxNode, source: string) {
  const marks = node.getChildren("LinkMark");
  const close = marks.find(({ from }) => source[from] === "]");
  return { from: marks[0].to, to: close?.from ?? node.to };
}

function normalizeLabel(label: string): string {
  return label
    .replace(/^\[|\]$/g, "")
    .trim()
    .replace(/\s+/g, " ")
    .toLowerCase();
}

function unescape(text: string): string {
  return text.replace(/\\([!-/:-@[-`{-~])/g, "$1").replaceAll("&amp;", "&");
}

function safeUrl(url: string): string {
  const normalized = url.replace(/[\p{Cc}\s]/gu, "");
  return !SCHEME.test(normalized) || SAFE_SCHEME.test(normalized) ? url : "";
}

function alignment(column: string): MarkdownTokens["tableCell"]["align"] {
  const isStart = column.startsWith(":");
  const isEnd = column.endsWith(":");
  if (isStart && isEnd) return "center";
  return isEnd ? "right" : isStart ? "left" : undefined;
}

function plainText(tokens: MarkdownToken[]): string {
  return tokens
    .map((token) =>
      token.tokens.length ? plainText(token.tokens) : token.text,
    )
    .join("");
}

function trimEnds(tokens: MarkdownToken[]) {
  const first = tokens.at(0);
  if (first?.type === "text") first.text = first.text.trimStart();
  const last = tokens.at(-1);
  if (last?.type === "text") last.text = last.text.trimEnd();
}
