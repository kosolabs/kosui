<script lang="ts">
  import { Button, getToasts } from "#lib/index.js";
  import {
    CodeBlock,
    DocPage,
    Playground,
    SwitchSetting,
    ToggleButtonSetting,
  } from "#ui";
  import { docs } from "./docs.js";

  const DURATIONS = { short: 3000, default: undefined, forever: Infinity };
  type Duration = keyof typeof DURATIONS;
  const DURATION_CODE: Record<Duration, string | undefined> = {
    short: "3000",
    default: undefined,
    forever: "Infinity",
  };

  const toasts = getToasts();
  let action = $state(true);
  let duration: Duration = $state("default");
  let result = $state("Not shown yet");

  async function show() {
    const acted = await toasts.show({
      message: "Message archived",
      action: action ? "Undo" : undefined,
      duration: DURATIONS[duration],
    });
    result = acted === undefined ? "Timed out" : acted ? "Undone" : "Dismissed";
  }

  const options = $derived(
    [
      `message: "Message archived"`,
      action && `action: "Undo"`,
      DURATION_CODE[duration] && `duration: ${DURATION_CODE[duration]}`,
    ].filter(Boolean),
  );
  const source = $derived(`<script lang="ts">
  import { Button, getToasts } from "kosui";

  const toasts = getToasts();

  async function archive() {
    const acted = await toasts.show({
${options.map((option) => `      ${option},`).join("\n")}
    });
  }
</${"script"}>

<Button onclick={archive}>Archive</Button>`);
</script>

<DocPage {docs}>
  {#snippet playground()}
    <Playground>
      {#snippet component()}
        <div class="flex flex-col items-center gap-3">
          <Button variant="filled" onclick={show}>Archive</Button>
          <p class="text-sm" aria-live="polite">{result}</p>
        </div>
      {/snippet}
      {#snippet controls()}
        <SwitchSetting bind:value={action} label="Action" />
        <ToggleButtonSetting
          bind:value={duration}
          options={Object.keys(DURATIONS) as Duration[]}
          label="Duration"
        />
      {/snippet}
      {#snippet code()}
        <CodeBlock code={source} />
      {/snippet}
    </Playground>
  {/snippet}
</DocPage>
