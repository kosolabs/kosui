<script lang="ts">
  import { Label } from "#ui";
  import type { Snippet } from "svelte";

  export type SettingProps = {
    label: string;
    children: Snippet;
  };
  let { label, children }: SettingProps = $props();
</script>

<div class="stack">
  <Label for={label}>{label}</Label>
  {@render children()}
</div>

<style>
  .stack {
    display: flex;
    flex-direction: column;
    gap: calc(var(--spacing) * 2);
  }
</style>
