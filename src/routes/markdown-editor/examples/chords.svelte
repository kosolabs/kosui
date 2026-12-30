<script lang="ts">
  import {
    MarkdownEditor,
    Markdown,
    type MarkdownPlugin,
    type MarkdownSnippetProps,
    type MarkdownTokens,
  } from "#lib/index.js";

  const CHORD =
    /^\[([A-G][#b]?(?:maj|min|m|sus|add|dim|aug|\d)*(?:\/[A-G][#b]?)?)\](?![[(:])/;

  const chords: MarkdownPlugin = {
    grammar: {
      defineNodes: ["Chord"],
      parseInline: [
        {
          name: "Chord",
          before: "Link",
          parse(context, next, position) {
            if (next !== "[".charCodeAt(0)) return -1;
            const match = CHORD.exec(context.slice(position, context.end));
            if (!match) return -1;
            const end = position + match[0].length;
            return context.addElement(context.elt("Chord", position, end));
          },
        },
      ],
    },
    nodes: { Chord: chord },
    editor: {
      classes: { Chord: "text-m3-primary" },
      lineClasses: { Chord: "leading-[3]" },
    },
  };

  let value = $state(`## Verse 1

A[G]mazing [G7]grace, how [C]sweet the [G]sound
That [G]saved a [Em]wretch like [D]me

See [the full song](https://example.com).`);
</script>

{#snippet chord({ token }: MarkdownSnippetProps<MarkdownTokens["node"]>)}
  <span class="relative leading-[3]">
    <span
      class="absolute bottom-[1.1em] left-0 text-sm font-bold text-m3-primary"
    >
      {token.text.slice(1, -1)}
    </span>&NoBreak;
  </span>
{/snippet}

<div class="grid w-full gap-4 md:grid-cols-2">
  <MarkdownEditor bind:value breaks plugins={[chords]} aria-label="Song" />
  <Markdown {value} breaks plugins={[chords]} class="p-3" />
</div>
