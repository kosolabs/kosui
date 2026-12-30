<script lang="ts">
  import {
    Markdown,
    type MarkdownPlugin,
    type MarkdownSnippetProps,
    type MarkdownTokens,
  } from "#lib/index.js";

  const diagrams: MarkdownPlugin = { fences: { mermaid: diagram } };

  async function draw(source: string) {
    const { default: mermaid } = await import("mermaid");
    mermaid.initialize({ startOnLoad: false, theme: "neutral" });
    return mermaid.render(`diagram-${crypto.randomUUID()}`, source);
  }

  const value = `The build has **three** steps:

\`\`\`mermaid
flowchart LR
  Write --> Test --> Ship
\`\`\``;
</script>

{#snippet diagram({ token }: MarkdownSnippetProps<MarkdownTokens["code"]>)}
  {#await draw(token.text)}
    <p>Drawing the diagram…</p>
  {:then { svg }}
    <!-- eslint-disable-next-line svelte/no-at-html-tags -- Mermaid sanitizes it -->
    <div class="rounded-md bg-white p-3">{@html svg}</div>
  {:catch error}
    <p class="text-m3-error">This diagram has a mistake: {error.message}</p>
  {/await}
{/snippet}

<Markdown {value} plugins={[diagrams]} class="w-full max-w-md" />
