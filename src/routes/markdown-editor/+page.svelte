<script lang="ts">
  import {
    MarkdownEditor,
    COLORS,
    INPUT_VARIANTS,
    SHAPES,
    type Color,
    type InputVariant,
    type Shape,
  } from "#lib/index.js";
  import {
    Code,
    DocPage,
    Playground,
    SwitchSetting,
    ToggleButtonSetting,
  } from "#ui";
  import { docs } from "./docs.js";

  let value = $state(`# Weekly update

The new editor shipped with **bold**, *italic*, ~~strikethrough~~ and \`inline code\`.

> Keep messages short and link to the details.

## Next steps

1. Review the [design notes](https://svelte.dev)
2. Ship the beta

- Write release notes
- Tell the team

- [x] Fix the menu focus bug
- [ ] Update the docs

| Task     | Owner | Points |
| :------- | :---: | -----: |
| Editor   |  Ana  |      5 |
| Settings |  Raj  |     13 |

\`\`\`ts
const greeting = "hello";
\`\`\`

---

![An example avatar](/avatar-example.svg)`);
  let variant: InputVariant = $state("outlined");
  let color: Color = $state("primary");
  let shape: Shape = $state("xs");
  let preview = $state(true);
  let readonly = $state(false);
  let disabled = $state(false);
</script>

<DocPage {docs}>
  {#snippet playground()}
    <Playground>
      {#snippet component()}
        <MarkdownEditor
          bind:value
          {variant}
          {color}
          {shape}
          {preview}
          {readonly}
          {disabled}
          aria-label="Update"
          placeholder="What happened this week?"
          class="h-120 w-full max-w-2xl"
        />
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
          bind:value={shape}
          options={[...SHAPES]}
          label="Shape"
        />
        <SwitchSetting label="Preview" bind:value={preview} />
        <SwitchSetting label="Read-only" bind:value={readonly} />
        <SwitchSetting label="Disabled" bind:value={disabled} />
      {/snippet}
      {#snippet code()}
        <Code
          component="MarkdownEditor"
          bindables={{ value: "" }}
          defaults={{
            variant: "outlined",
            color: "primary",
            shape: "xs",
            preview: true,
            readonly: false,
            disabled: false,
          }}
          values={{
            variant,
            color,
            shape,
            preview,
            readonly,
            disabled,
            "aria-label": "Update",
            placeholder: "What happened this week?",
          }}
        />
      {/snippet}
    </Playground>
  {/snippet}
</DocPage>
