# Disclosure

> Content that opens under a summary, like an accordion.

A disclosure hides content under a summary that people click to show it, like the answer to a question or settings most people don't need. Several disclosures in a row make an accordion. To switch between sections and always show one, use [Tabs](https://kosui.kosolabs.com/tabs.md).

## Examples

### Accordion

Give disclosures the same `name` and opening one closes the others, so only one is open at a time. Leave `name` out to let any number stay open.

```svelte
<script lang="ts">
  import { Disclosure } from "kosui";

  const QUESTIONS = [
    {
      question: "Can I change plans later?",
      answer: "Yes. Changes take effect at the start of your next bill.",
    },
    {
      question: "Do you offer refunds?",
      answer: "Within 30 days of any payment, no questions asked.",
    },
    {
      question: "Who can see my projects?",
      answer: "Only the people you invite, until you share a link.",
    },
  ];
</script>

<div
  class="w-full max-w-md divide-y divide-m3-outline-variant border-y border-m3-outline-variant"
>
  {#each QUESTIONS as { question, answer } (question)}
    <Disclosure name="faq">
      {#snippet summary()}{question}{/snippet}
      <p class="text-sm">{answer}</p>
    </Disclosure>
  {/each}
</div>
```

### Expand all

Bind `open` to open or close disclosures from code, like with buttons that expand or collapse them all.

```svelte
<script lang="ts">
  import { Button, Disclosure } from "kosui";

  const STEPS = [
    { title: "Install", details: "Add the package with your package manager." },
    { title: "Configure", details: "Import the theme after Tailwind." },
    { title: "Use", details: "Import a component and render it." },
  ];

  let open = $state(STEPS.map(() => false));
</script>

<div class="flex w-full max-w-md flex-col gap-3">
  <div class="flex gap-2">
    <Button disabled={open.every(Boolean)} onclick={() => open.fill(true)}>
      Expand all
    </Button>
    <Button disabled={!open.some(Boolean)} onclick={() => open.fill(false)}>
      Collapse all
    </Button>
  </div>
  <div>
    {#each STEPS as step, i (step.title)}
      <Disclosure bind:open={open[i]}>
        {#snippet summary()}{step.title}{/snippet}
        <p class="text-sm">{step.details}</p>
      </Disclosure>
    {/each}
  </div>
</div>
```

## Accessibility

- Disclosure is a native `<details>` and `<summary>`, so the summary is a button that says whether it's expanded, and Enter and Space open and close it.
- In browsers that support it, find in page searches the hidden content too and opens the disclosure that holds a match.
- Keep the summary short and put interactive content, like links and buttons, in the content instead.
- Opening and closing animate in browsers that can, unless someone has asked for reduced motion.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `summary` | `Snippet` |  | What's always shown, and what people click to open it. |
| `children` | `Snippet` |  | The content that opens and closes. |
| `open` | `boolean` | `false` | Bindable. Whether the content is shown. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | The summary fills at least a row of this size, and grows when its text wraps. |
| `el` | `HTMLDetailsElement` |  | Bindable. The `<details>`. |

Every other attribute, event handler and attachment passes through to the `<details>`, including `name` and `class`.
