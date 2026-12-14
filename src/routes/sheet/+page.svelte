<script lang="ts">
  import {
    Button,
    SHAPES,
    Sheet,
    Slider,
    Switch,
    type Shape,
    type SheetSide,
  } from "#lib/index.js";
  import {
    Code,
    DocPage,
    Playground,
    SwitchSetting,
    ToggleButtonSetting,
  } from "#ui";
  import { Settings2, X } from "@lucide/svelte";
  import { docs } from "./docs.js";

  const id = $props.id();
  const SHEET_CHILDREN = `<h2 id="title">View</h2>…`;

  let open = $state(false);
  let side: SheetSide = $state("end");
  let modal = $state(false);
  let shape: Shape = $state("lg");
  let textSize = $state(20);
  let bold = $state(false);
</script>

<DocPage {docs}>
  {#snippet playground()}
    <Playground>
      {#snippet component()}
        <div class="flex flex-col items-center gap-3">
          <Button
            icon={Settings2}
            variant="tonal"
            aria-haspopup="dialog"
            aria-expanded={open}
            onclick={() => (open = !open)}
          >
            View
          </Button>
          <p
            class="flex h-24 items-center"
            style:font-size="{textSize}px"
            style:font-weight={bold ? 700 : 400}
          >
            The quick brown fox
          </p>
        </div>
        <Sheet bind:open {side} {modal} {shape} aria-labelledby="{id}-title">
          <div class="flex flex-col gap-4">
            <div class="flex items-center justify-between">
              <h2 id="{id}-title" class="text-xl">View</h2>
              <Button
                variant="plain"
                icon={X}
                tooltip="Close"
                onclick={() => (open = false)}
              />
            </div>
            <label class="flex flex-col gap-1 text-sm">
              Text size
              <Slider bind:value={textSize} min={12} max={48} />
            </label>
            <label class="flex items-center justify-between gap-3 text-sm">
              Bold
              <Switch bind:checked={bold} />
            </label>
          </div>
        </Sheet>
      {/snippet}
      {#snippet controls()}
        <ToggleButtonSetting
          bind:value={side}
          options={["start", "end", "bottom"]}
          label="Side"
        />
        <SwitchSetting bind:value={modal} label="Modal" />
        <ToggleButtonSetting
          bind:value={shape}
          options={[...SHAPES]}
          label="Shape"
        />
      {/snippet}
      {#snippet code()}
        <Code
          component="Sheet"
          bindables={{ open: false }}
          defaults={{
            side: "end",
            modal: false,
            shape: side === "bottom" ? "xl" : "lg",
            "aria-labelledby": "",
          }}
          values={{ side, modal, shape, "aria-labelledby": "title" }}
          children={SHEET_CHILDREN}
        />
      {/snippet}
    </Playground>
  {/snippet}
</DocPage>
