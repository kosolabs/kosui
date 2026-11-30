export async function formatSvelte(code: string): Promise<string> {
  const [{ format }, estree, babel, svelte] = await Promise.all([
    import("prettier/standalone"),
    import("prettier/plugins/estree"),
    import("prettier/plugins/babel"),
    import("prettier-plugin-svelte/browser"),
  ]);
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
