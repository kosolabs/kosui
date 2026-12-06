<script lang="ts">
  import { SIZES, Table, type Size } from "#lib/index.js";
  import { Code, DocPage, Playground, ToggleButtonSetting } from "#ui";
  import { docs } from "./docs.js";

  const TASKS = [
    { name: "Write the release notes", owner: "Ada", status: "In progress" },
    { name: "Fix the login redirect", owner: "Grace", status: "Done" },
    { name: "Review the new icons", owner: "Alan", status: "To do" },
  ];

  let size: Size = $state("lg");

  const CHILDREN = `<thead>
  <tr><th>Task</th><th>Owner</th><th>Status</th></tr>
</thead>
<tbody>
  <tr><td>Write the release notes</td><td>Ada</td><td>In progress</td></tr>
  <tr><td>Fix the login redirect</td><td>Grace</td><td>Done</td></tr>
  <tr><td>Review the new icons</td><td>Alan</td><td>To do</td></tr>
</tbody>`;
</script>

<DocPage {docs}>
  {#snippet playground()}
    <Playground>
      {#snippet component()}
        <Table {size} aria-label="Tasks">
          <thead>
            <tr><th>Task</th><th>Owner</th><th>Status</th></tr>
          </thead>
          <tbody>
            {#each TASKS as task (task.name)}
              <tr
                ><td>{task.name}</td><td>{task.owner}</td><td>{task.status}</td
                ></tr
              >
            {/each}
          </tbody>
        </Table>
      {/snippet}
      {#snippet controls()}
        <ToggleButtonSetting
          bind:value={size}
          options={[...SIZES]}
          label="Size"
        />
      {/snippet}
      {#snippet code()}
        <Code
          component="Table"
          defaults={{ size: "lg" }}
          values={{ size, "aria-label": "Tasks" }}
          children={CHILDREN}
        />
      {/snippet}
    </Playground>
  {/snippet}
</DocPage>
