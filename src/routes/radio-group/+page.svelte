<script lang="ts">
  import {
    COLORS,
    Radio,
    RadioGroup,
    SIZES,
    type Color,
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

  const OPTIONS = ["Standard", "Express", "Overnight"];

  let color: Color = $state("primary");
  let size: Size = $state("sm");
  let disabled = $state(false);
  let value = $state("Standard");
</script>

<DocPage {docs}>
  {#snippet playground()}
    <Playground>
      {#snippet component()}
        <div class="flex flex-col items-center gap-3">
          <RadioGroup bind:value {color} {size} {disabled}>
            <legend class="mb-3 text-sm font-medium">Delivery</legend>
            {#each OPTIONS as option (option)}
              <label class="flex items-center gap-3 text-sm">
                <Radio value={option} />
                {option}
              </label>
            {/each}
          </RadioGroup>
          <p class="text-sm" aria-live="polite">Chosen: {value}</p>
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
        <SwitchSetting label="Disabled" bind:value={disabled} />
      {/snippet}
      {#snippet code()}
        <Code
          component="RadioGroup"
          components={["Radio"]}
          bindables={{ value: "Standard" }}
          defaults={{ color: "primary", size: "sm", disabled: false }}
          values={{ color, size, disabled }}
          children={[
            '<legend class="mb-3 text-sm font-medium">Delivery</legend>',
            ...OPTIONS.map(
              (option) =>
                `<label class="flex items-center gap-3 text-sm"><Radio value="${option}" /> ${option}</label>`,
            ),
          ].join("\n")}
        />
      {/snippet}
    </Playground>
  {/snippet}
</DocPage>
