<script lang="ts">
  import {
    COLORS,
    Pagination,
    SHAPES,
    SIZES,
    type Color,
    type Shape,
    type Size,
  } from "#lib/index.js";
  import { Code, DocPage, Playground, ToggleButtonSetting } from "#ui";
  import { docs } from "./docs.js";

  let pages = $state("10");
  let color: Color = $state("primary");
  let size: Size = $state("sm");
  let shape: Shape = $state("full");

  let count = $derived(Number(pages));
  let page = $derived.by(() => {
    void count;
    return 1;
  });
</script>

<DocPage {docs}>
  {#snippet playground()}
    <Playground>
      {#snippet component()}
        <div class="flex flex-col items-center gap-4">
          <Pagination bind:page {count} {color} {size} {shape} />
          <p class="text-sm" aria-live="polite">Page {page} of {count}</p>
        </div>
      {/snippet}
      {#snippet controls()}
        <ToggleButtonSetting
          bind:value={pages}
          options={["5", "10", "50"]}
          label="Pages"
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
      {/snippet}
      {#snippet code()}
        <Code
          component="Pagination"
          bindables={{ page: 1 }}
          defaults={{ color: "primary", size: "sm", shape: "full" }}
          values={{ color, size, shape }}
          expressions={{ count: String(count) }}
        />
      {/snippet}
    </Playground>
  {/snippet}
</DocPage>
