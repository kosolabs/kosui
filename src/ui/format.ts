import * as svelte from "prettier-plugin-svelte/browser";
import * as babel from "prettier/plugins/babel";
import * as estree from "prettier/plugins/estree";
import { format } from "prettier/standalone";

// Imported statically, so a page and its formatted code samples appear at once
// and nothing moves after that.
export function formatSvelte(code: string): Promise<string> {
  return format(code, {
    parser: "svelte",
    htmlWhitespaceSensitivity: "ignore",
    plugins: [
      estree,
      babel,
      svelte,
      // Prettier's TypeScript parser is 900 kB; babel-ts parses the samples alike.
      { parsers: { typescript: babel.parsers["babel-ts"] } },
    ],
  });
}
