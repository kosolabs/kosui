<script lang="ts">
  import { Button, TopAppBar } from "#lib/index.js";
  import { Code, DocPage, Playground, SwitchSetting } from "#ui";
  import { ArrowLeft, Search, Share } from "@lucide/svelte";
  import { docs } from "./docs.js";

  let leading = $state(true);
  let trailing = $state(true);

  const children = $derived(
    [
      leading &&
        `{#snippet leading()}\n<Button variant="plain" icon={ArrowLeft} aria-label="Back" />\n{/snippet}`,
      `<h1>Inbox</h1>`,
      trailing &&
        `{#snippet trailing()}\n<Button variant="plain" icon={Search} aria-label="Search" />\n<Button variant="plain" icon={Share} aria-label="Share" />\n{/snippet}`,
    ]
      .filter(Boolean)
      .join("\n"),
  );
  const icons = $derived(
    [leading && "ArrowLeft", trailing && "Search, Share"].filter(Boolean),
  );
</script>

<DocPage {docs}>
  {#snippet playground()}
    <Playground>
      {#snippet component()}
        <div
          data-testid="frame"
          class="h-80 w-full max-w-sm overflow-y-auto rounded-md border"
        >
          <TopAppBar
            leading={leading ? back : undefined}
            trailing={trailing ? actions : undefined}
          >
            <h1>Inbox</h1>
          </TopAppBar>
          <div class="flex flex-col gap-3 p-4 text-sm">
            <p>
              Scroll this frame. The bar rises as the messages pass under it.
            </p>
            {#each { length: 12 }, index (index)}
              <p class="rounded-md bg-m3-surface-container-high p-3">
                Message {index + 1}
              </p>
            {/each}
          </div>
        </div>
        {#snippet back()}
          <Button variant="plain" icon={ArrowLeft} aria-label="Back" />
        {/snippet}
        {#snippet actions()}
          <Button variant="plain" icon={Search} aria-label="Search" />
          <Button variant="plain" icon={Share} aria-label="Share" />
        {/snippet}
      {/snippet}
      {#snippet controls()}
        <SwitchSetting bind:value={leading} label="Leading" />
        <SwitchSetting bind:value={trailing} label="Trailing" />
      {/snippet}
      {#snippet code()}
        <Code
          component="TopAppBar"
          components={leading || trailing ? ["Button"] : []}
          defaults={{}}
          values={{}}
          imports={icons.length
            ? [`import { ${icons.join(", ")} } from "@lucide/svelte";`]
            : []}
          {children}
        />
      {/snippet}
    </Playground>
  {/snippet}
</DocPage>
