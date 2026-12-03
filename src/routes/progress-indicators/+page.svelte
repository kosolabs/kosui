<script lang="ts">
  import {
    CircularProgress,
    COLORS,
    LinearProgress,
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

  const INDICATORS = ["circular", "linear"];
  const PROGRESSES = ["indeterminate", "0%", "25%", "60%", "100%"];

  let indicator = $state("circular");
  let shown = $state("60%");
  let size: Size = $state("lg");
  let color: Color = $state("primary");
  let label = $state(true);

  let progress = $derived(
    shown === "indeterminate" ? undefined : parseInt(shown) / 100,
  );
  let text = $derived(label && progress !== undefined ? shown : undefined);
  import { docs } from "./docs.js";
</script>

<DocPage {docs}>
  {#snippet playground()}
    <Playground>
      {#snippet component()}
        {#if indicator === "circular"}
          <CircularProgress {progress} {size} {color}>{text}</CircularProgress>
        {:else}
          <LinearProgress {progress} {color} class="max-w-sm" />
        {/if}
      {/snippet}
      {#snippet controls()}
        <ToggleButtonSetting
          bind:value={indicator}
          options={INDICATORS}
          label="Indicator"
        />
        <ToggleButtonSetting
          bind:value={shown}
          options={PROGRESSES}
          label="Progress"
        />
        <ToggleButtonSetting
          bind:value={color}
          options={[...COLORS]}
          label="Color"
        />
        {#if indicator === "circular"}
          <ToggleButtonSetting
            bind:value={size}
            options={[...SIZES]}
            label="Size"
          />
          <SwitchSetting label="Percentage" bind:value={label} />
        {/if}
      {/snippet}
      {#snippet code()}
        {#if indicator === "circular"}
          <Code
            component="CircularProgress"
            defaults={{ size: "sm", color: "primary" }}
            values={{ size, color }}
            expressions={{ progress: progress?.toString() }}
            children={text}
          />
        {:else}
          <Code
            component="LinearProgress"
            defaults={{ color: "primary" }}
            values={{ color }}
            expressions={{ progress: progress?.toString() }}
          />
        {/if}
      {/snippet}
    </Playground>
  {/snippet}
</DocPage>
