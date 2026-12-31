# Tabs

> Switch between views of related content.

Tabs switch between sections of related content on the same page, showing one at a time. To change how the same content is shown, like a calendar's day or week view, use a [Button Group](https://kosui.kosolabs.com/button-group.md); to go to another page, use links.

## Examples

### With icons

Put an icon before a tab's label. Tabs share the list's width equally.

```svelte
<script lang="ts">
  import { Tab, TabList, TabPanel, Tabs } from "kosui";
  import { Image, Music, Video } from "@lucide/svelte";

  let media = $state("photos");
</script>

<Tabs bind:value={media} class="w-full max-w-md">
  <TabList aria-label="Media">
    <Tab value="photos"><Image size={18} />Photos</Tab>
    <Tab value="videos"><Video size={18} />Videos</Tab>
    <Tab value="music"><Music size={18} />Music</Tab>
  </TabList>
  <TabPanel value="photos" class="py-4 text-sm">128 photos</TabPanel>
  <TabPanel value="videos" class="py-4 text-sm">12 videos</TabPanel>
  <TabPanel value="music" class="py-4 text-sm">40 songs</TabPanel>
</Tabs>
```

### Secondary tabs

Primary tabs sit at the top of a page and split it into its main sections. Use `level="secondary"` for tabs within one of those sections.

```svelte
<script lang="ts">
  import { Tab, TabList, TabPanel, Tabs } from "kosui";

  let section = $state("movies");
  let list = $state("popular");
</script>

<Tabs bind:value={section} class="w-full max-w-md">
  <TabList aria-label="Library">
    <Tab value="movies">Movies</Tab>
    <Tab value="shows">Shows</Tab>
  </TabList>
  <TabPanel value="movies">
    <Tabs bind:value={list} level="secondary">
      <TabList aria-label="Movies">
        <Tab value="popular">Popular</Tab>
        <Tab value="new">New</Tab>
        <Tab value="watchlist">Watchlist</Tab>
      </TabList>
      <TabPanel value="popular" class="py-4 text-sm">
        The most watched movies this month.
      </TabPanel>
      <TabPanel value="new" class="py-4 text-sm">
        Movies added this week.
      </TabPanel>
      <TabPanel value="watchlist" class="py-4 text-sm">
        Movies you saved for later.
      </TabPanel>
    </Tabs>
  </TabPanel>
  <TabPanel value="shows" class="py-4 text-sm">Shows you're watching.</TabPanel>
</Tabs>
```

### Many tabs

When the tabs don't fit, the list scrolls sideways, and choosing a tab with the keyboard scrolls it into view.

```svelte
<script lang="ts">
  import { Tab, TabList, TabPanel, Tabs } from "kosui";

  const TOPICS = [
    "Top stories",
    "World",
    "Business",
    "Technology",
    "Science",
    "Health",
    "Sports",
    "Entertainment",
  ];

  let topic = $state("Top stories");
</script>

<Tabs bind:value={topic} class="w-full max-w-sm">
  <TabList aria-label="Topics">
    {#each TOPICS as name (name)}
      <Tab value={name}>{name}</Tab>
    {/each}
  </TabList>
  {#each TOPICS as name (name)}
    <TabPanel value={name} class="py-4 text-sm">Stories about {name}.</TabPanel>
  {/each}
</Tabs>
```

## Accessibility

- Tabs follow the ARIA tabs pattern: a `tablist` of `tab` buttons, each controlling the `tabpanel` it shows, and each panel named by its tab.
- Tab moves into the list once, onto the chosen tab, and then into its panel. The left and right arrow keys move between tabs and choose them, and Home and End jump to the first and last.
- Name the list with `aria-label`, unless a heading right above it already says what the tabs are for.
- The chosen tab has an indicator under it as well as a different label color, so it doesn't rely on color alone.
- The arrow keys skip a disabled tab. Panels that aren't chosen are hidden, not removed, so what's in them keeps its state.

## API

### Tabs

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `T` |  | Bindable. The chosen tab's value. |
| `onChange` | `(value: T) => void` |  | Called when someone chooses a different tab. |
| `level` | `"primary" \| "secondary"` | `"primary"` | Primary tabs split a page into its main sections, with a short, thick indicator under the label. Secondary tabs work within a section, with a thin indicator across the whole tab. |
| `color` | `"primary" \| "secondary" \| "tertiary" \| "error" \| "plain" \| "inherit"` | `"primary"` | The color of the indicator, and of the chosen label for primary tabs. Plain uses your theme's neutral text color, and inherit the surrounding text color. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | Each tab fills the shared row of this size. |
| `el` | `HTMLDivElement` |  | Bindable. The `<div>` around the list and its panels. |

Every other attribute, event handler and attachment passes through to the `<div>`.

### TabList

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `el` | `HTMLDivElement` |  | Bindable. The `tablist`. |
| `class` | `ClassValue` |  | Classes for the list, a row by default. |

Every other attribute, event handler and attachment passes through to the `<div>`, including `aria-label`.

### Tab

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `T` |  | The value the tabs take when this tab is chosen. |
| `el` | `HTMLButtonElement` |  | Bindable. The tab's `<button>`. |
| `class` | `ClassValue` |  | Classes for the tab. Your classes override the tab's. |

Every other attribute, event handler and attachment passes through to the `<button>`, including `disabled`.

### TabPanel

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `T` |  | The value of the tab that shows this panel. |
| `el` | `HTMLDivElement` |  | Bindable. The `tabpanel`. |

Every other attribute, event handler and attachment passes through to the `<div>`, including `class`.
