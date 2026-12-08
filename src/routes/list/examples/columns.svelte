<script lang="ts">
  import { Button, Checkbox, List, ListItem, Popover } from "#lib/index.js";
  import { Columns3 } from "@lucide/svelte";

  const id = $props.id();
  let open = $state(false);
  let anchorEl: HTMLElement | undefined = $state();
  let columns = $state([
    { key: "name", name: "Name", shown: true },
    { key: "modified", name: "Date modified", shown: true },
    { key: "size", name: "Size", shown: true },
    { key: "kind", name: "Kind", shown: false },
    { key: "tags", name: "Tags", shown: false },
  ]);

  const shown = $derived(
    columns
      .filter((column) => column.shown)
      .map((column) => column.name)
      .join(", ") || "None",
  );

  function reorder(from: number, to: number) {
    columns.splice(to, 0, ...columns.splice(from, 1));
  }
</script>

<div class="flex flex-col items-center gap-3">
  <Button
    bind:el={anchorEl}
    icon={Columns3}
    aria-expanded={open}
    aria-controls="{id}-panel"
    onclick={() => (open = !open)}
  >
    Columns
  </Button>
  <Popover
    bind:open
    {anchorEl}
    id="{id}-panel"
    placement="bottom"
    role="dialog"
    aria-label="Columns"
    class="m3-menu w-64 p-0"
  >
    <List aria-label="Columns" onReorder={reorder}>
      {#each columns as column (column.key)}
        <ListItem reorderable={column.shown}>
          {#snippet leading()}
            <Checkbox id="{id}-{column.key}" bind:checked={column.shown} />
          {/snippet}
          <label for="{id}-{column.key}" class="block">{column.name}</label>
        </ListItem>
      {/each}
    </List>
  </Popover>
  <p class="text-sm" aria-live="polite">Columns: {shown}</p>
</div>
