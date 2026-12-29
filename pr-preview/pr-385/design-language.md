# Design Language

> The principles and shared props behind every component.

Kosui's components speak one design language. A handful of principles decide how each component behaves, and a shared vocabulary of props means the same thing on every component that takes it.

## Principles

These principles are listed in order of priority. When they conflict, the higher principle wins.

**Svelte First** — Write idiomatic, current Svelte. Use runes, snippets, and attachments, and reach for Svelte's built-ins before writing our own: `$derived` (writable when needed) over effects that sync state, `createContext` for context, `$props.id()` for ids. When Svelte adds a built-in for something we hand-rolled, adopt it.

**Be Parsimonious** — Keep components as simple as possible. Reach for CSS first; use JavaScript only when CSS can't do it. Don't add abstractions that aren't earning their weight.

**Accessible by Default** — ARIA roles, keyboard navigation, and focus management are built in, not bolted on. A component isn't done until it works without a mouse.

**Convention over Invention** — If a component is standard across major platforms and frameworks — iOS, Android, Windows, macOS, and the web — it belongs in the library. Its behavior should be unsurprising: implement it the way those platforms do, not the way we imagine it might work.

**Shared Vocabulary** — A concept has one name across the library. `variant`, `color`, `shape`, `size`, `orientation` and `underline` take the same values and mean the same thing on every component that uses them, so a prop learned once works everywhere. A `size` is a row height (`xs` 32px, `sm` 40px, `md` 48px, `lg` 56px, `xl` 64px): components at the same size line up in a row, each defaulting to the height Material 3 gives it. A `shape` is a corner radius on Material 3's scale (`none`, `xs` 4px, `sm` 8px, `md` 12px, `lg` 16px, `xl` 28px, `full`), and each component defaults to the shape Material 3 gives it. Without a `color`, each `variant` takes Material 3's color for it: `secondary` for tonal, `plain` for outlined and plain, and `primary` for the rest. Components adopt a shared prop wherever its concept applies, and never reuse a shared name for something else.

**Transparent Props** — Components behave like the element they render. Every component spreads `...restProps` onto that element, attachments included, and provides an `el` binding. Props like `class` accept whatever the native element accepts.

**Composable over Configurable** — Prefer Svelte snippets and composition over a proliferation of boolean props and string options. When a component needs customization, reach for `{#snippet}` before adding another prop.

**Minimal Dependencies** — As few external dependencies as possible. Every dependency is a maintenance burden and a potential breaking change. A little copied, well-understood code beats a large transitive dependency graph.

**Latest Tech, Polyfilled Back** — Build on the latest platform features as soon as they're Baseline, and polyfill them back to the oldest browser people can't reasonably update past. That's set by the device, not by usage share. Firefox and Chromium update whatever the age of the hardware, so expect their latest versions. Safari comes with the operating system, so support the newest version that older devices can get: today that's Safari on the last release of iOS 18, where the iPhone XS and XR stop. Keep a polyfill small and separate, so removing it leaves only the native code, and skip it where the feature is an enhancement that can go missing without harm.

## Shared vocabulary

Learn a prop once and it works everywhere. Each component picks its own defaults, but a value like `variant="tonal"` or `size="md"` looks and behaves the same wherever it appears.

### Variant

How much attention a component draws.

| Variant | Use it for |
| --- | --- |
| `elevated` | A container with a shadow, to stand out from busy backgrounds. |
| `filled` | The strongest emphasis, in a solid theme color. |
| `tonal` | A softer container color, for weight without dominating. |
| `outlined` | A thin outline and no fill, for medium emphasis. |
| `plain` | No container until hover, for low emphasis. |
| `text` | Just text, for the lightest touch in dense layouts. |

### Color

Which theme color a component uses.

| Color | Use it for |
| --- | --- |
| `primary` | Your theme's main color. |
| `secondary` | Your theme's secondary color, for less prominence. |
| `tertiary` | Your theme's tertiary color, for contrasting accents. |
| `error` | Errors and destructive actions. |
| `plain` | Neutral: your theme's surface colors, for menus, cards and controls that shouldn't draw the eye. |
| `inherit` | The surrounding text color, to match whatever the component sits in. |

### Shape

How rounded a component's corners are, on Material 3's shape scale. Each component defaults to the shape Material 3 gives it: buttons are pills, chips are slightly rounded, and text fields are nearly square. For a one-off radius, use `class`.

| Shape | Use it for |
| --- | --- |
| `none` | Square corners. |
| `xs` | 4 pixels, for text fields, menus and checkboxes. |
| `sm` | 8 pixels, for chips. |
| `md` | 12 pixels, for cards and alerts. |
| `lg` | 16 pixels, for Fabs. |
| `xl` | 28 pixels, for large surfaces like dialogs. |
| `full` | Fully round ends: a pill when there's a label, a circle when the component is square. For buttons, avatars, switches and sliders. |

### Size

A size is the height of a row. Controls like Button and Fab fill the row, and smaller components like Chip sit inside it, so components of the same size line up. Text and icons grow with the row. Sizes are names, not numbers; for a one-off height, use `class`.

| Size | Use it for |
| --- | --- |
| `xs` | A 32-pixel row. |
| `sm` | A 40-pixel row. |
| `md` | A 48-pixel row. |
| `lg` | A 56-pixel row. |
| `xl` | A 64-pixel row. |

### Where each prop appears

| Prop | Values | Components |
| --- | --- | --- |
| `variant` | elevated, filled, tonal, outlined, plain, text | Alert, Avatar, Badge, Button, Chip, Fab, Skeleton, Surface. Button Group takes elevated, filled, tonal and outlined. Input and Textarea take outlined, filled and plain. |
| `color` | primary, secondary, tertiary, error, plain, inherit | Alert, Avatar, Badge, Breadcrumbs, Button, Button Group, Checkbox, Chip, Circular Progress, Fab, Input, Link, Menu Item, Pagination, Radio Group, Skeleton, Slider, Surface, Switch, Tabs, Textarea |
| `shape` | none, xs, sm, md, lg, xl, full | Alert, Avatar, Button, Button Group, Checkbox, Chip, Dialog, Drawer, Fab, Floating Toolbar, Input, Menu, Modal, Nav Item, Pagination, Skeleton, Slider, Surface, Switch, Textarea |
| `size` | xs, sm, md, lg, xl | Avatar, Button, Button Group, Checkbox, Chip, Circular Progress, Disclosure, Fab, Input, Nav Item, Pagination, Radio Group, Slider, Switch, Table, Tabs, Textarea |
| `orientation` | horizontal, vertical | Button Group, Floating Toolbar, Navigation Bar. Floating Toolbar also takes auto. |
| `underline` | always, hover, none | Link |
