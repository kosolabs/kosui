<script module lang="ts">
  import { Link } from "#lib/link/index.js";
  import { cn } from "#lib/utils.js";
  import type { Snippet } from "svelte";
  import type {
    MarkdownPlugin,
    MarkdownRenderers,
    MarkdownSnippetProps,
    MarkdownToken,
  } from "./types.js";

  export type MarkdownTokensProps = {
    tokens: MarkdownToken[];
    plugins?: MarkdownPlugin[];
    renderers?: MarkdownRenderers;
  };

  type AnyRenderer = Snippet<[MarkdownSnippetProps]>;

  const HEADINGS = ["text-2xl", "text-xl", "text-lg"];

  function rendererFor(
    token: MarkdownToken,
    renderers: MarkdownRenderers,
    plugins: MarkdownPlugin[],
  ): AnyRenderer | undefined {
    const fromPlugin = plugins
      .map(({ nodes, fences }) => {
        if (token.type === "node") return nodes?.[token.name];
        if (token.type === "code") return fences?.[token.lang];
      })
      .findLast(Boolean);
    return (fromPlugin ??
      (renderers as Record<string, unknown>)[token.type]) as
      AnyRenderer | undefined;
  }
</script>

<script lang="ts">
  import Self from "./markdown-tokens.svelte";

  let { tokens, plugins = [], renderers = {} }: MarkdownTokensProps = $props();
</script>

{#snippet nested(tokens: MarkdownToken[])}
  <Self {tokens} {plugins} {renderers} />
{/snippet}

{#snippet defaultRenderer({ token, children }: MarkdownSnippetProps)}
  {#if token.type === "blockquote"}
    <blockquote
      class="flex flex-col gap-3 border-l-4 border-m3-outline-variant pl-4 text-m3-on-surface-variant"
    >
      {@render children()}
    </blockquote>
  {:else if token.type === "br"}
    <br />
  {:else if token.type === "code"}
    <pre
      class="overflow-x-auto rounded-md bg-m3-surface-container p-3 text-sm"><code
        class={token.lang && `language-${token.lang}`}>{token.text}</code
      ></pre>
  {:else if token.type === "codespan"}
    <code class="rounded-sm bg-m3-surface-container px-1 py-0.5 text-[0.875em]">
      {token.text}
    </code>
  {:else if token.type === "del"}
    <del>{@render children()}</del>
  {:else if token.type === "em"}
    <em>{@render children()}</em>
  {:else if token.type === "entity"}
    <!-- eslint-disable-next-line svelte/no-at-html-tags -- only ever one character reference, like &copy; -->
    {@html token.text}
  {:else if token.type === "heading"}
    <svelte:element
      this={`h${token.depth}`}
      class={cn("font-medium", HEADINGS[token.depth - 1] ?? "text-base")}
    >
      {@render children()}
    </svelte:element>
  {:else if token.type === "hr"}
    <hr class="border-m3-outline-variant" />
  {:else if token.type === "image"}
    {#if token.href}
      <img
        src={token.href}
        alt={token.text}
        title={token.title}
        loading="lazy"
        class="inline max-w-full"
      />
    {:else}
      {token.text}
    {/if}
  {:else if token.type === "link"}
    {#if token.href}
      <Link href={token.href} title={token.title}>{@render children()}</Link>
    {:else}
      {@render children()}
    {/if}
  {:else if token.type === "list"}
    <svelte:element
      this={token.ordered ? "ol" : "ul"}
      start={token.ordered && token.start !== 1 ? token.start : undefined}
      class={cn("space-y-1 pl-6", token.ordered ? "list-decimal" : "list-disc")}
    >
      {@render children()}
    </svelte:element>
  {:else if token.type === "listItem"}
    <li class={cn("space-y-2", token.task && "list-none")}>
      {#if token.task}
        <input
          type="checkbox"
          checked={token.checked}
          disabled
          class="mr-2 size-4 align-[-0.125em] accent-m3-primary"
        />
      {/if}
      {@render children()}
    </li>
  {:else if token.type === "paragraph"}
    <p>{@render children()}</p>
  {:else if token.type === "strong"}
    <strong>{@render children()}</strong>
  {:else if token.type === "table"}
    <div class="overflow-x-auto">
      <table class="border-collapse text-sm">
        {@render children()}
      </table>
    </div>
  {:else if token.type === "tableCell"}
    <svelte:element
      this={token.header ? "th" : "td"}
      style:text-align={token.align}
      class={cn(
        "border border-m3-outline-variant px-3 py-1.5 text-start",
        token.header && "bg-m3-surface-container font-medium",
      )}
    >
      {@render children()}
    </svelte:element>
  {:else if token.type === "tableRow"}
    <tr>{@render children()}</tr>
  {:else}
    {@render children()}
  {/if}
{/snippet}

{#each tokens as token, index (index)}
  {#snippet children()}
    {#if token.type === "table"}
      <thead>{@render nested(token.tokens.slice(0, 1))}</thead>
      <tbody>{@render nested(token.tokens.slice(1))}</tbody>
    {:else if token.tokens.length}
      {@render nested(token.tokens)}
    {:else if ["code", "codespan", "html", "image", "text"].includes(token.type)}
      {token.text}
    {/if}
  {/snippet}
  {@render (rendererFor(token, renderers, plugins) ?? defaultRenderer)({
    token,
    children,
  })}
{/each}
