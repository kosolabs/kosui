<script lang="ts">
  import {
    Button,
    FLOATING_TOOLBAR_SNAPS,
    FloatingToolbar,
    ORIENTATIONS,
    SHAPES,
    type Orientation,
    type Shape,
  } from "#lib/index.js";
  import {
    Code,
    DocPage,
    Playground,
    SwitchSetting,
    ToggleButtonSetting,
  } from "#ui";
  import { Redo2, Trash2, Undo2 } from "@lucide/svelte";
  import { docs } from "./docs.js";

  let place = $state({ x: 0.5, y: 1 });
  let shape: Shape = $state("full");
  let orientation: Orientation | "auto" = $state("horizontal");
  let shown = $state(true);
  let snapping: keyof typeof SNAPS = $state("default");

  const SNAPS = {
    default: FLOATING_TOOLBAR_SNAPS,
    corners: FLOATING_TOOLBAR_SNAPS.filter(
      ({ x, y }) => x !== 0.5 && y !== 0.5,
    ),
    none: [],
  };

  const SNAPS_CODE = {
    default: undefined,
    corners:
      "FLOATING_TOOLBAR_SNAPS.filter(({ x, y }) => x !== 0.5 && y !== 0.5)",
    none: "[]",
  };

  const round = (fraction: number) => Math.round(fraction * 100) / 100;
</script>

<DocPage {docs}>
  {#snippet playground()}
    <Playground>
      {#snippet component()}
        <div class="flex flex-col items-center gap-4 text-center">
          <p class="text-sm text-m3-on-surface-variant">
            Drag the toolbar by its grip, or focus the grip and press the arrow
            keys. By default, it snaps to the nearest corner or middle of an
            edge.
          </p>
          <p class="text-sm" aria-live="polite">
            Place: x {round(place.x)}, y {round(place.y)}
          </p>
        </div>
        {#if shown}
          <FloatingToolbar
            bind:place
            {shape}
            {orientation}
            snaps={SNAPS[snapping]}
            aria-label="Edit"
          >
            <Button variant="plain" icon={Undo2} tooltip="Undo" />
            <Button variant="plain" icon={Redo2} tooltip="Redo" />
            <Button variant="plain" icon={Trash2} tooltip="Clear" />
          </FloatingToolbar>
        {/if}
      {/snippet}
      {#snippet controls()}
        <ToggleButtonSetting
          bind:value={shape}
          options={[...SHAPES]}
          label="Shape"
        />
        <ToggleButtonSetting
          bind:value={snapping}
          options={Object.keys(SNAPS) as (keyof typeof SNAPS)[]}
          label="Snaps"
        />
        <ToggleButtonSetting
          bind:value={orientation}
          options={[...ORIENTATIONS, "auto"]}
          label="Orientation"
        />
        <SwitchSetting label="Shown" bind:value={shown} />
      {/snippet}
      {#snippet code()}
        <Code
          component="FloatingToolbar"
          components={snapping === "corners"
            ? ["Button", "FLOATING_TOOLBAR_SNAPS"]
            : ["Button"]}
          bindables={{ place: { x: 0.5, y: 1 } }}
          defaults={{ shape: "full", orientation: "horizontal" }}
          values={{ shape, orientation, "aria-label": "Edit" }}
          expressions={{ snaps: SNAPS_CODE[snapping] }}
          imports={[`import { Redo2, Trash2, Undo2 } from "@lucide/svelte";`]}
          children={[
            `<Button variant="plain" icon={Undo2} tooltip="Undo" />`,
            `<Button variant="plain" icon={Redo2} tooltip="Redo" />`,
            `<Button variant="plain" icon={Trash2} tooltip="Clear" />`,
          ].join("\n")}
        />
      {/snippet}
    </Playground>
  {/snippet}
</DocPage>
