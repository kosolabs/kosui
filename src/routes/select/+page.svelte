<script lang="ts">
  import {
    COLORS,
    INPUT_VARIANTS,
    Select,
    SHAPES,
    SIZES,
    type Color,
    type InputVariant,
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

  let variant: InputVariant = $state("outlined");
  let color: Color = $state("primary");
  let size: Size = $state("md");
  let shape: Shape = $state("xs");
  let disabled = $state(false);
  let invalid = $state(false);
  let value = $state("medium");
</script>

<DocPage {docs}>
  {#snippet playground()}
    <Playground>
      {#snippet component()}
        <div class="flex flex-col items-center gap-2">
          <Select
            bind:value
            {variant}
            {color}
            {size}
            {shape}
            {disabled}
            aria-invalid={invalid || undefined}
            aria-label="Priority"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </Select>
          <p class="text-sm" aria-live="polite">Priority is {value}.</p>
        </div>
      {/snippet}
      {#snippet controls()}
        <ToggleButtonSetting
          bind:value={variant}
          options={[...INPUT_VARIANTS]}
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
        <SwitchSetting label="Disabled" bind:value={disabled} />
        <SwitchSetting label="Invalid" bind:value={invalid} />
      {/snippet}
      {#snippet code()}
        <Code
          component="Select"
          bindables={{ value: "medium" }}
          defaults={{
            variant: "outlined",
            color: "primary",
            size: "md",
            shape: "xs",
            disabled: false,
            "aria-invalid": false,
            "aria-label": "",
          }}
          values={{
            variant,
            color,
            size,
            shape,
            disabled,
            "aria-invalid": invalid,
            "aria-label": "Priority",
          }}
          children={`<option value="low">Low</option>
<option value="medium">Medium</option>
<option value="high">High</option>`}
        />
      {/snippet}
    </Playground>
  {/snippet}
</DocPage>
