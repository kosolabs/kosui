<script lang="ts">
  import {
    Checkbox,
    SIZES,
    TreeGrid,
    type Size,
    type TreeMove,
  } from "#lib/index.js";
  import {
    Code,
    DocPage,
    Playground,
    SwitchSetting,
    ToggleButtonSetting,
  } from "#ui";
  import { docs } from "./docs.js";

  type Task = { name: string; owner: string; done: boolean; tasks: Task[] };

  const task = (name: string, owner: string, tasks: Task[] = []): Task => ({
    name,
    owner,
    done: false,
    tasks,
  });

  const tasks: Task[] = $state([
    task("Beta", "Ada", [
      task("Write the docs", "Grace", [
        task("API reference", "Grace"),
        task("Getting started guide", "Alan"),
      ]),
      task("Send invites", "Ada"),
    ]),
    task("Launch", "Alan", [task("Publish the blog post", "Alan")]),
  ]);

  let size: Size = $state("md");
  let movable = $state(true);

  const MOVE = `({ item, from, to }) => {
  (from.parent?.tasks ?? tasks).splice(from.index, 1);
  (to.parent?.tasks ?? tasks).splice(to.index, 0, item);
}`;

  function move({ item, from, to }: TreeMove<Task>) {
    (from.parent?.tasks ?? tasks).splice(from.index, 1);
    (to.parent?.tasks ?? tasks).splice(to.index, 0, item);
  }

  const CHILDREN = `{#snippet head()}
<th>Task</th><th>Owner</th><th>Done</th>
{/snippet}
{#snippet item(task)}{task.name}{/snippet}
{#snippet cells(task)}
<td>{task.owner}</td>
<td><Checkbox bind:checked={task.done} aria-label="{task.name} done" /></td>
{/snippet}`;
</script>

<DocPage {docs}>
  {#snippet playground()}
    <Playground>
      {#snippet component()}
        <TreeGrid
          aria-label="Tasks"
          class="w-full max-w-lg"
          items={tasks}
          getId={(task) => task.name}
          getChildren={(task) => task.tasks}
          expanded={new Set(["Beta"])}
          onMove={movable ? move : undefined}
          {size}
        >
          {#snippet head()}
            <th>Task</th><th>Owner</th><th>Done</th>
          {/snippet}
          {#snippet item(task)}{task.name}{/snippet}
          {#snippet cells(task)}
            <td>{task.owner}</td>
            <td>
              <Checkbox
                bind:checked={task.done}
                aria-label="{task.name} done"
              />
            </td>
          {/snippet}
        </TreeGrid>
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
          component="TreeGrid"
          components={["Checkbox"]}
          defaults={{ size: "md" }}
          values={{ "aria-label": "Tasks", size }}
          expressions={{
            items: "tasks",
            getId: "(task) => task.name",
            getChildren: "(task) => task.tasks",
            onMove: movable ? MOVE : undefined,
          }}
          children={CHILDREN}
        />
      {/snippet}
    </Playground>
  {/snippet}
</DocPage>
