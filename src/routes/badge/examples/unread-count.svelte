<script lang="ts">
  import { Button } from "#lib/index.js";
  import { Inbox } from "@lucide/svelte";

  let unread = $state(3);
</script>

<div class="flex items-center gap-4">
  <Button
    variant="plain"
    icon={Inbox}
    badge={unread ? String(unread) : ""}
    aria-label={unread ? `Inbox, ${unread} unread` : "Inbox"}
    onclick={() => (unread = 0)}
  />
  <Button variant="text" onclick={() => unread++}>Receive a message</Button>
</div>
