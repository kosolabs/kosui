<script lang="ts">
  import { Button, Dialog, getToasts, Input } from "#lib/index.js";

  const toasts = getToasts();
  let open = $state(false);
  let invited: string[] = $state([]);

  async function invite(
    event: SubmitEvent & { currentTarget: HTMLFormElement },
  ) {
    event.preventDefault();
    const form = event.currentTarget;
    const person = String(new FormData(form).get("email"));
    form.reset();
    invited = [...invited, person];
    const undone = await toasts.show({
      message: `Invited ${person}`,
      action: "Undo",
    });
    if (undone) invited = invited.filter((other) => other !== person);
  }
</script>

<div class="flex flex-col items-center gap-3">
  <Button variant="tonal" onclick={() => (open = true)}>Invite people</Button>
  <p class="text-sm" aria-live="polite">
    {invited.length ? `Invited ${invited.join(", ")}` : "No one invited yet"}
  </p>
</div>

<Dialog bind:open title="Invite people">
  <form class="flex items-end gap-2" onsubmit={invite}>
    <label class="flex grow flex-col gap-1">
      Email
      <Input type="email" name="email" required />
    </label>
    <Button type="submit" variant="tonal">Invite</Button>
  </form>
  {#snippet actions()}
    <Button variant="filled" onclick={() => (open = false)}>Done</Button>
  {/snippet}
</Dialog>
