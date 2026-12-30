<script lang="ts">
  import { Button, Dialog, MarkdownEditor } from "#lib/index.js";

  let open = $state(false);
  let note = $state("");
  let saved = $state("");
</script>

<div class="flex flex-col items-center gap-4">
  <Button onclick={() => (open = true)}>Write a note</Button>
  <p class="text-sm" aria-live="polite">
    {saved ? `Saved ${saved.length} characters` : "Not saved yet"}
  </p>
</div>

<Dialog
  bind:open
  title="Note"
  onSelect={(value: string | undefined) => (saved = value ?? saved)}
>
  <MarkdownEditor
    bind:value={note}
    aria-label="Note"
    class="max-h-[50dvh] min-h-52"
  />
  {#snippet actions(select)}
    <Button variant="plain" onclick={() => select(undefined)}>Cancel</Button>
    <Button variant="plain" onclick={() => select(note)}>Save</Button>
  {/snippet}
</Dialog>
