<script lang="ts">
  import { Disclosure, SIZES, type Size } from "#lib/index.js";
  import { Code, DocPage, Playground, ToggleButtonSetting } from "#ui";
  import { docs } from "./docs.js";

  const SUMMARY = "What's included?";
  const DETAILS =
    "Unlimited projects, a year of version history and priority support.";

  let size: Size = $state("md");
  let open = $state(false);
</script>

<DocPage {docs}>
  {#snippet playground()}
    <Playground>
      {#snippet component()}
        <div class="h-40 w-full max-w-md">
          <Disclosure bind:open {size}>
            {#snippet summary()}{SUMMARY}{/snippet}
            <p class="text-sm">{DETAILS}</p>
          </Disclosure>
        </div>
      {/snippet}
      {#snippet controls()}
        <ToggleButtonSetting
          bind:value={size}
          options={[...SIZES]}
          label="Size"
        />
      {/snippet}
      {#snippet code()}
        <Code
          component="Disclosure"
          bindables={{ open: false }}
          defaults={{ size: "md" }}
          values={{ size }}
          children={[
            `{#snippet summary()}${SUMMARY}{/snippet}`,
            `<p class="text-sm">${DETAILS}</p>`,
          ].join("\n")}
        />
      {/snippet}
    </Playground>
  {/snippet}
</DocPage>
