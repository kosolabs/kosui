<script lang="ts">
  import { Select, ToggleButton, ToggleGroup } from "#lib/index.js";
  import { Setting } from "#ui";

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
  <ToggleGroup class="max-sm:hidden" aria-label={label} bind:value>
    {#each options as value (value)}
      <ToggleButton {value}>{value}</ToggleButton>
    {/each}
  </ToggleGroup>
  <Select id={label} class="sm:hidden" bind:value>
    {#each options as value (value)}
      <option {value}>{value}</option>
    {/each}
  </Select>
</Setting>
