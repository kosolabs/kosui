<script lang="ts">
  import {
    COLORS,
    SHAPES,
    Surface,
    VARIANTS,
    type Color,
    type Shape,
    type Variant,
  } from "#lib/index.js";
  import { Code, DocPage, Playground, ToggleButtonSetting } from "#ui";

  let variant: Variant = $state("elevated");
  let color: Color = $state("primary");
  let shape: Shape = $state("md");
  import { docs } from "./docs.js";
</script>

<DocPage {docs}>
  {#snippet playground()}
    <Playground>
      {#snippet component()}
        <Surface {variant} {color} {shape} class="p-4">
          Content on a surface
        </Surface>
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
          bind:value={shape}
          options={[...SHAPES]}
          label="Shape"
        />
      {/snippet}
      {#snippet code()}
        <Code
          component="Surface"
          defaults={{}}
          values={{ variant, color, shape, class: "p-4" }}
          children="Content on a surface"
        />
      {/snippet}
    </Playground>
  {/snippet}
</DocPage>
