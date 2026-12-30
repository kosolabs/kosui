import type { MarkdownExtension } from "@lezer/markdown";
import type { Snippet } from "svelte";

type TokenBase<Type extends string> = {
  type: Type;
  /** Where the token starts in the Markdown. */
  from: number;
  /** Where the token ends in the Markdown. */
  to: number;
  /** The token's Markdown, or for code, images and text, what it says. */
  text: string;
  /** What's inside the token. */
  tokens: MarkdownToken[];
};

export type MarkdownTokens = {
  blockquote: TokenBase<"blockquote">;
  br: TokenBase<"br">;
  code: TokenBase<"code"> & { lang: string; info: string };
  codespan: TokenBase<"codespan">;
  del: TokenBase<"del">;
  em: TokenBase<"em">;
  entity: TokenBase<"entity">;
  heading: TokenBase<"heading"> & { depth: number };
  hr: TokenBase<"hr">;
  html: TokenBase<"html">;
  image: TokenBase<"image"> & { href: string; title?: string };
  link: TokenBase<"link"> & { href: string; title?: string };
  list: TokenBase<"list"> & { ordered: boolean; start: number };
  listItem: TokenBase<"listItem"> & { task: boolean; checked: boolean };
  /** A node that a plugin's grammar defines. */
  node: TokenBase<"node"> & { name: string };
  paragraph: TokenBase<"paragraph">;
  strong: TokenBase<"strong">;
  table: TokenBase<"table">;
  tableCell: TokenBase<"tableCell"> & {
    header: boolean;
    align?: "left" | "center" | "right";
  };
  tableRow: TokenBase<"tableRow">;
  text: TokenBase<"text">;
};

export type MarkdownToken = MarkdownTokens[keyof MarkdownTokens];

export type MarkdownSnippetProps<T extends MarkdownToken = MarkdownToken> = {
  token: T;
  children: Snippet;
};

export type MarkdownSnippet<Type extends keyof MarkdownTokens> = Snippet<
  [MarkdownSnippetProps<MarkdownTokens[Type]>]
>;

export type MarkdownRenderers = {
  [
    Type in Exclude<keyof MarkdownTokens, "entity" | "node" | "tableRow">
  ]?: MarkdownSnippet<Type>;
};

export type MarkdownPlugin = {
  /** Syntax to add to Markdown, as an extension of Lezer's Markdown parser. */
  grammar?: MarkdownExtension;
  /** Renders the grammar's nodes, by name. */
  nodes?: Record<string, MarkdownSnippet<"node">>;
  /** Renders fenced code blocks, by language. */
  fences?: Record<string, MarkdownSnippet<"code">>;
  /** How MarkdownEditor shows the grammar's nodes. */
  editor?: {
    /** Classes for the text of a node, by name. */
    classes?: Record<string, string>;
    /** Classes for every line a node is on, by name. */
    lineClasses?: Record<string, string>;
  };
};
