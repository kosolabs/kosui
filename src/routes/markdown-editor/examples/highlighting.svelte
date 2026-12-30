<script lang="ts">
  import {
    MarkdownEditor,
    type MarkdownPlugin,
    type MarkdownSnippetProps,
    type MarkdownTokens,
  } from "#lib/index.js";
  import hljs from "highlight.js/lib/core";
  import css from "highlight.js/lib/languages/css";
  import typescript from "highlight.js/lib/languages/typescript";

  hljs.registerLanguage("css", css);
  hljs.registerLanguage("ts", typescript);

  const highlighting: MarkdownPlugin = {
    fences: { css: highlighted, ts: highlighted },
  };

  let value = $state(`Greet people by **name**:

\`\`\`ts
// Falls back when there's no name
function greet(name?: string) {
  return "Hello, " + (name ?? "you");
}
\`\`\`

\`\`\`css
.greeting {
  color: rebeccapurple;
}
\`\`\``);
</script>

{#snippet highlighted({ token }: MarkdownSnippetProps<MarkdownTokens["code"]>)}
  {const { value: html } = $derived(
    hljs.highlight(token.text, { language: token.lang }),
  )}
  <div class="flex gap-3 rounded-md bg-m3-surface-container p-3 text-sm">
    <!-- eslint-disable-next-line svelte/no-at-html-tags -- highlight.js escapes the code -->
    <pre class="min-w-0 flex-1 overflow-x-auto"><code>{@html html}</code></pre>
    <span class="text-xs text-m3-on-surface-variant">
      {hljs.getLanguage(token.lang)?.name}
    </span>
  </div>
{/snippet}

<MarkdownEditor
  bind:value
  plugins={[highlighting]}
  aria-label="Code notes"
  class="w-full max-w-lg"
/>
