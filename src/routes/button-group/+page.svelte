<script lang="ts">
  import {
    ButtonGroup,
    COLORS,
    defaultColor,
    ORIENTATIONS,
    SHAPES,
    SIZES,
    ToggleButton,
    type Color,
    type Orientation,
    type Shape,
    type Size,
  } from "#lib/index.js";
  import { Code, DocPage, Playground, ToggleButtonSetting } from "#ui";
  import { docs } from "./docs.js";

  const VARIANTS = ["elevated", "filled", "tonal", "outlined"] as const;

  let variant: (typeof VARIANTS)[number] = $state("filled");
  let color: Color = $derived(defaultColor(variant));
  let size: Size = $state("sm");
  let shape: Shape = $state("full");
  let orientation: Orientation = $state("horizontal");
  let view = $state("week");
</script>

<DocPage {docs}>
  {#snippet playground()}
    <Playground>
      {#snippet component()}
        <div class="flex flex-col items-center gap-3">
          <ButtonGroup
            bind:value={view}
            {variant}
            {color}
            {size}
            {shape}
            {orientation}
            aria-label="View"
          >
            <ToggleButton value="day">Day</ToggleButton>
            <ToggleButton value="week">Week</ToggleButton>
            <ToggleButton value="month">Month</ToggleButton>
          </ButtonGroup>
          <p class="text-sm" aria-live="polite">Showing the {view}</p>
        </div>
      {/snippet}
      {#snippet controls()}
        <ToggleButtonSetting
          bind:value={variant}
          options={[...VARIANTS]}
          label="Variant"
        />
        <ToggleButtonSetting
          bind:value={color}
          options={[...COLORS]}
          label="Color"
        />
        <ToggleButtonSetting
          bind:value={size}
          options={[...SIZES]}
          label="Size"
        />
        <ToggleButtonSetting
          bind:value={shape}
          options={[...SHAPES]}
          label="Shape"
        />
        <ToggleButtonSetting
          bind:value={orientation}
          options={[...ORIENTATIONS]}
          label="Orientation"
        />
      {/snippet}
      {#snippet code()}
        <Code
          component="ButtonGroup"
          components={["ToggleButton"]}
          bindables={{ value: "week" }}
          defaults={{
            variant: "filled",
            color: defaultColor(variant),
            size: "sm",
            shape: "full",
            orientation: "horizontal",
            "aria-label": "",
          }}
          values={{
            variant,
            color,
            size,
            shape,
            orientation,
            "aria-label": "View",
          }}
          children={`<ToggleButton value="day">Day</ToggleButton>
      <ToggleButton value="week">Week</ToggleButton>
      <ToggleButton value="month">Month</ToggleButton>`}
        />
      {/snippet}
    </Playground>
  {/snippet}
</DocPage>
