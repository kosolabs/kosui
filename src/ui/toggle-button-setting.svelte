<script lang="ts">
  import { Select, ToggleButton, ToggleGroup } from "#lib/index.js";
  import { Setting } from "#ui";

  const MAX_SEGMENTS = 5;

  export type ToggleButtonSettingProps = {
    value: string;
    options: string[];
    label: string;
  };
  let {
    value = $bindable(),
    options,
    label,
  }: ToggleButtonSettingProps = $props();
</script>

<Setting {label}>
  {#if options.length <= MAX_SEGMENTS}
    <ToggleGroup
      class="grid w-full auto-cols-fr grid-flow-col max-sm:hidden"
      aria-label={label}
      bind:value
    >
      {#each options as value (value)}
        <ToggleButton {value}>{value}</ToggleButton>
      {/each}
    </ToggleGroup>
  {/if}
  <Select
    id={label}
    size="sm"
    shape="full"
    class={options.length <= MAX_SEGMENTS ? "sm:hidden" : undefined}
    bind:value
  >
    {#each options as value (value)}
      <option {value}>{value}</option>
    {/each}
  </Select>
</Setting>
