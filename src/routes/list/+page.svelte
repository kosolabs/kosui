<script lang="ts">
  import { Button, List, ListItem, type ListHandle } from "#lib/index.js";
  import {
    Code,
    DocPage,
    Playground,
    SwitchSetting,
    ToggleButtonSetting,
  } from "#ui";
  import { FileText, Trash2 } from "@lucide/svelte";
  import { docs } from "./docs.js";

  let files = $state([
    { name: "Budget", edited: "Edited today" },
    { name: "Roadmap", edited: "Edited yesterday" },
    { name: "Meeting notes", edited: "Edited Monday" },
  ]);

  let links = $state(true);
  let leading = $state(true);
  let supporting = $state(true);
  let trailing = $state(true);
  let reorderable = $state(true);
  let handle: ListHandle = $state("trailing");

  const REORDER = "(from, to) => files.splice(to, 0, ...files.splice(from, 1))";

  function reorder(from: number, to: number) {
    files.splice(to, 0, ...files.splice(from, 1));
  }

  const children = $derived(
    [
      "<ListItem",
      links && `href="/files/budget"`,
      supporting && `supporting="Edited today"`,
      reorderable && "reorderable",
      ">",
      leading && "{#snippet leading()}\n<FileText />\n{/snippet}",
      "Budget",
      trailing &&
        `{#snippet trailing()}\n<Button variant="plain" icon={Trash2} aria-label="Delete Budget" />\n{/snippet}`,
      "</ListItem>",
    ]
      .filter(Boolean)
      .join("\n"),
  );

  const icons = $derived(
    [leading && "FileText", trailing && "Trash2"].filter(Boolean),
  );
</script>

<DocPage {docs}>
  {#snippet playground()}
    <Playground>
      {#snippet component()}
        <List
          aria-label="Files"
          class="w-full max-w-sm"
          onReorder={reorderable ? reorder : undefined}
          {handle}
        >
          {#each files as file (file.name)}
            <ListItem
              {reorderable}
              href={links ? "#list" : undefined}
              supporting={supporting ? file.edited : undefined}
              leading={leading ? fileIcon : undefined}
              trailing={trailing ? deleteButton : undefined}
            >
              {file.name}
            </ListItem>
            {#snippet deleteButton()}
              <Button
                variant="plain"
                icon={Trash2}
                aria-label="Delete {file.name}"
              />
            {/snippet}
          {/each}
        </List>
        {#snippet fileIcon()}<FileText />{/snippet}
      {/snippet}
      {#snippet controls()}
        <SwitchSetting bind:value={links} label="Links" />
        <SwitchSetting bind:value={leading} label="Leading" />
        <SwitchSetting bind:value={supporting} label="Supporting" />
        <SwitchSetting bind:value={trailing} label="Trailing" />
        <SwitchSetting bind:value={reorderable} label="Reorderable" />
        <ToggleButtonSetting
          bind:value={handle}
          options={["leading", "trailing"]}
          label="Handle"
        />
      {/snippet}
      {#snippet code()}
        <Code
          component="List"
          components={trailing ? ["ListItem", "Button"] : ["ListItem"]}
          defaults={{ handle: "trailing" }}
          values={{ handle: reorderable ? handle : undefined }}
          expressions={{ onReorder: reorderable ? REORDER : undefined }}
          imports={icons.length
            ? [`import { ${icons.join(", ")} } from "@lucide/svelte";`]
            : []}
          {children}
        />
      {/snippet}
    </Playground>
  {/snippet}
</DocPage>
