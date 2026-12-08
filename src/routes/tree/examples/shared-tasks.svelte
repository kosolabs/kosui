<script lang="ts">
  import { Tree, type TreeMove } from "#lib/index.js";

  type Task = { id: string; name: string; children: string[] };

  const tasks: Record<string, Task> = $state({
    beta: { id: "beta", name: "Beta", children: ["docs", "invites"] },
    launch: { id: "launch", name: "Launch", children: ["docs", "post"] },
    docs: { id: "docs", name: "Write the docs", children: ["api", "guide"] },
    invites: { id: "invites", name: "Send invites", children: [] },
    post: { id: "post", name: "Publish the blog post", children: [] },
    api: { id: "api", name: "API reference", children: [] },
    guide: { id: "guide", name: "Getting started guide", children: [] },
  });
  const milestones = $state(["beta", "launch"]);

  let expanded: ReadonlySet<string> = $state(new Set(["beta", "launch"]));

  const childrenOf = (task: Task | undefined) =>
    task ? task.children : milestones;

  function move({ item, from, to }: TreeMove<Task>) {
    childrenOf(from.parent).splice(from.index, 1);
    childrenOf(to.parent).splice(to.index, 0, item.id);
  }

  function copy({ item, to }: TreeMove<Task>) {
    childrenOf(to.parent).splice(to.index, 0, item.id);
  }
</script>

<div class="flex flex-col items-center gap-3">
  <Tree
    aria-label="Milestones"
    class="w-full max-w-xs"
    items={milestones.map((id) => tasks[id])}
    getId={(task) => task.id}
    getChildren={(task) => task.children.map((id) => tasks[id])}
    bind:expanded
    onMove={move}
    onCopy={copy}
  >
    {#snippet item(task)}{task.name}{/snippet}
  </Tree>
  <p class="text-sm" aria-live="polite">
    Expanded: {[...expanded].join(", ") || "None"}
  </p>
</div>
