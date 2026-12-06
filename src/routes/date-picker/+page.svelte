<script lang="ts">
  import {
    Input,
    INPUT_VARIANTS,
    SIZES,
    type InputVariant,
    type Size,
  } from "#lib/index.js";
  import { Code, DocPage, Playground, ToggleButtonSetting } from "#ui";
  import { docs } from "./docs.js";

  const TYPES = ["date", "time", "datetime-local"] as const;
  type DateType = (typeof TYPES)[number];
  const LABELS: Record<DateType, string> = {
    date: "Date",
    time: "Time",
    "datetime-local": "Date and time",
  };

  let type: DateType = $state("date");
  let variant: InputVariant = $state("outlined");
  let size: Size = $state("sm");
  let value = $state("");
</script>

<DocPage {docs}>
  {#snippet playground()}
    <Playground>
      {#snippet component()}
        <div class="flex flex-col items-center gap-3">
          {#key type}
            <Input
              bind:value
              {type}
              {variant}
              {size}
              aria-label={LABELS[type]}
            />
          {/key}
          <p class="text-sm" aria-live="polite">
            Value: {value ? `"${value}"` : "empty"}
          </p>
        </div>
      {/snippet}
      {#snippet controls()}
        <ToggleButtonSetting
          bind:value={type}
          options={[...TYPES]}
          label="Type"
        />
        <ToggleButtonSetting
          bind:value={variant}
          options={[...INPUT_VARIANTS]}
          label="Variant"
        />
        <ToggleButtonSetting
          bind:value={size}
          options={[...SIZES]}
          label="Size"
        />
      {/snippet}
      {#snippet code()}
        <Code
          component="Input"
          bindables={{ value: "" }}
          defaults={{ variant: "outlined", size: "sm" }}
          values={{ type, variant, size, "aria-label": LABELS[type] }}
        />
      {/snippet}
    </Playground>
  {/snippet}
</DocPage>
