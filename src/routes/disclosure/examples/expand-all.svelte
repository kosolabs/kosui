<script lang="ts">
  import { Button, Disclosure } from "#lib/index.js";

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
