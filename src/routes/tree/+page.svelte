<script lang="ts">
  import { SIZES, Tree, type Size, type TreeMove } from "#lib/index.js";
  import {
    Code,
    DocPage,
    Playground,
    SwitchSetting,
    ToggleButtonSetting,
  } from "#ui";
  import { FileText, Folder } from "@lucide/svelte";
  import { docs } from "./docs.js";

  type File = { name: string; children?: File[] };

  const files: File[] = $state([
    {
      name: "src",
      children: [
        {
          name: "lib",
          children: [{ name: "button.svelte" }, { name: "index.ts" }],
        },
        { name: "app.html" },
      ],
    },
    { name: "static", children: [{ name: "favicon.png" }] },
    { name: "package.json" },
  ]);

  let size: Size = $state("sm");
  let movable = $state(true);

  const MOVE = `({ item, from, to }) => {
  (from.parent?.children ?? files).splice(from.index, 1);
  (to.parent?.children ?? files).splice(to.index, 0, item);
}`;
  const CAN_DROP = "({ to }) => !to.parent || !!to.parent.children";

  function move({ item, from, to }: TreeMove<File>) {
    (from.parent?.children ?? files).splice(from.index, 1);
    (to.parent?.children ?? files).splice(to.index, 0, item);
  }

  const ITEM = `{#snippet item(file)}
{#if file.children}<Folder size={18} />{:else}<FileText size={18} />{/if}
{file.name}
{/snippet}`;
</script>

<DocPage {docs}>
  {#snippet playground()}
    <Playground>
      {#snippet component()}
        <Tree
          aria-label="Files"
          class="w-full max-w-xs"
          items={files}
          getId={(file) => file.name}
          getChildren={(file) => file.children}
          expanded={new Set(["src"])}
          onMove={movable ? move : undefined}
          canDrop={({ to }) => !to.parent || !!to.parent.children}
          {size}
        >
          {#snippet item(file)}
            {#if file.children}<Folder size={18} />{:else}<FileText
                size={18}
              />{/if}
            {file.name}
          {/snippet}
        </Tree>
      {/snippet}
      {#snippet controls()}
        <SwitchSetting bind:value={movable} label="Movable" />
        <ToggleButtonSetting
          bind:value={size}
          options={[...SIZES]}
          label="Size"
        />
      {/snippet}
      {#snippet code()}
        <Code
          component="Tree"
          defaults={{ size: "sm" }}
          values={{ "aria-label": "Files", size }}
          expressions={{
            items: "files",
            getId: "(file) => file.name",
            getChildren: "(file) => file.children",
            onMove: movable ? MOVE : undefined,
            canDrop: movable ? CAN_DROP : undefined,
          }}
          imports={[`import { FileText, Folder } from "@lucide/svelte";`]}
          children={ITEM}
        />
      {/snippet}
    </Playground>
  {/snippet}
</DocPage>
