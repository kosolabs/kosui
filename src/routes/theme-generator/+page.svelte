<script lang="ts">
  import { Alert, Button, Input, Markdown } from "#lib/index.js";
  import themeCss from "#lib/theme.css?raw";
  import { CodeBlock, Section } from "#ui";
  import Showcase from "../showcase.svelte";
  import { getTheme } from "../theme.svelte.js";
  import {
    inlineStyle,
    KOSUI_SOURCE,
    rolesIn,
    scheme,
    themeCssFor,
  } from "./scheme.js";

  const ROLES = rolesIn(themeCss);
  const HEX = /^#[0-9a-f]{6}$/i;
  const COLORS = ["primary", "secondary", "tertiary", "error"] as const;
  const ALERTS = {
    primary: "Your changes are saved.",
    secondary: "Three people are viewing this task.",
    tertiary: "New: assign tasks to a team.",
    error: "Couldn't reach the server.",
  };
  const INTRO =
    'Pick a source color, and this page makes a Material 3 theme from it the way Material does: a light and a dark scheme, with every color role Kosui uses. This whole site takes on the theme while you try it, and keeps it until you reset it. Paste the CSS after `@import "kosui/theme.css"` in your app\'s stylesheet.';

  const CSS_NOTE =
    'Paste this after `@import "kosui/theme.css"`. `:root` holds the light scheme and `.dark` the dark one, for when `<html>` has the `dark` class.';

  const id = $props.id();
  const theme = getTheme();
  let typed = $derived(theme.source);

  const css = $derived(themeCssFor(theme.source, ROLES));
</script>

<div class="flex max-w-5xl flex-col gap-12">
  <Markdown value={INTRO} class="max-w-prose text-lg" />

  <div class="flex w-full max-w-sm flex-col gap-1">
    <label for="{id}-hex" class="text-sm font-medium">Source color</label>
    <div class="flex items-center gap-2">
      <input
        type="color"
        aria-label="Pick a source color"
        class="h-12 w-12 shrink-0 cursor-pointer rounded-sm"
        bind:value={theme.source}
      />
      <Input
        id="{id}-hex"
        class="w-full font-mono"
        pattern="#[0-9a-fA-F]{6}"
        spellcheck="false"
        bind:value={typed}
        oninput={() => {
          if (HEX.test(typed)) theme.source = typed.toLowerCase();
        }}
      />
    </div>
    <Button
      variant="outlined"
      class="mt-3 self-start"
      disabled={theme.source === KOSUI_SOURCE}
      onclick={() => (theme.source = KOSUI_SOURCE)}
    >
      Reset to Kosui's colors
    </Button>
  </div>

  <Section title="Preview">
    <div class="grid gap-4 lg:grid-cols-2">
      {#each [false, true] as dark (dark)}
        {@const name = dark ? "Dark" : "Light"}
        <section
          aria-label={name}
          class="flex flex-col items-center gap-6 rounded-xl border bg-m3-surface p-6 text-m3-on-surface"
          style="{inlineStyle(
            scheme(theme.source, dark, ROLES),
          )} color-scheme: {dark ? 'dark' : 'light'};"
        >
          <h3 class="self-start text-lg">{name}</h3>
          <Showcase />
          <div class="flex flex-wrap justify-center gap-2">
            {#each COLORS as color (color)}
              <Button variant="filled" {color}>{color}</Button>
            {/each}
          </div>
          <div class="flex w-full max-w-md flex-col gap-2">
            {#each COLORS as color (color)}
              <Alert {color}>{ALERTS[color]}</Alert>
            {/each}
          </div>
        </section>
      {/each}
    </div>
  </Section>

  <Section title="CSS">
    <Markdown value={CSS_NOTE} class="max-w-prose" />
    <div
      class="max-h-96 overflow-y-auto rounded-md border bg-m3-surface-container p-4 text-sm"
    >
      <CodeBlock code={css} />
    </div>
  </Section>
</div>
