<script lang="ts">
  import {
    Checkbox,
    COLORS,
    SHAPES,
    SIZES,
    type Color,
    type Shape,
    type Size,
  } from "#lib/index.js";
  import {
    Code,
    DocPage,
    Playground,
    SwitchSetting,
    ToggleButtonSetting,
  } from "#ui";
  import { docs } from "./docs.js";

  let color: Color = $state("primary");
  let size: Size = $state("sm");
  let shape: Shape = $state("xs");
  let disabled = $state(false);
  let checked = $state(false);
  let indeterminate = $state(false);
</script>

<DocPage {docs}>
  {#snippet playground()}
    <Playground>
      {#snippet component()}
        <div class="flex flex-col items-center gap-3">
          <Checkbox
            bind:checked
            bind:indeterminate
            {color}
            {size}
            {shape}
            {disabled}
            aria-label="Remember me"
          />
          <p class="text-sm" aria-live="polite">
            {indeterminate ? "Mixed" : checked ? "Checked" : "Not checked"}
          </p>
        </div>
      {/snippet}
      {#snippet controls()}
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
        <SwitchSetting label="Indeterminate" bind:value={indeterminate} />
        <SwitchSetting label="Disabled" bind:value={disabled} />
      {/snippet}
      {#snippet code()}
        <Code
          component="Checkbox"
          bindables={{ checked: false, indeterminate: false }}
          defaults={{
            color: "primary",
            size: "sm",
            shape: "xs",
            disabled: false,
            "aria-label": "",
          }}
          values={{
            color,
            size,
            shape,
            disabled,
            "aria-label": "Remember me",
          }}
        />
      {/snippet}
    </Playground>
  {/snippet}
</DocPage>
