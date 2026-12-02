import type { ComponentDocs } from "#ui";
import FormFieldExample from "./examples/form-field.svelte";
import GroupedExample from "./examples/grouped.svelte";
import formFieldSource from "./examples/form-field.svelte?raw";
import groupedSource from "./examples/grouped.svelte?raw";

export const docs: ComponentDocs = {
  intro:
    "Selects let people pick one option from a list, like a priority or a time zone. To let people filter a long list by typing, use Autocomplete.",
  examples: [
    {
      title: "Form field",
      description:
        "Name a select with a `<label>`. To make people choose, start on a disabled option with an empty value and mark the select `required`: it shows in the error color if someone tries to submit without choosing.",
      source: formFieldSource,
      component: FormFieldExample,
    },
    {
      title: "Grouped options",
      description:
        "Group options under headings with `<optgroup>`. A select can apply its choice right away, with no form or submit button.",
      source: groupedSource,
      component: GroupedExample,
    },
  ],
  accessibility: [
    "Select renders a native `<select>`, so the keyboard, screen readers and touch work the way they do everywhere else on the platform. Give it a name with a `<label>` or `aria-label`.",
    "Where the browser supports customizable select, the open list looks like a Kosui Menu. Elsewhere, the browser shows its own list.",
    "Focus draws a 2-pixel outline in the select's color, in every variant and color.",
    'Invalid selects turn the error color: after someone submits a `required` select without choosing, or whenever `aria-invalid` is `"true"`. Describe the error in text too, and connect it with `aria-describedby`.',
  ],
  api: [
    {
      rows: [
        {
          name: "value",
          type: "any",
          description:
            "Bindable. The value of the selected option. Options can have any value, not only strings.",
        },
        {
          name: "children",
          type: "Snippet",
          description: "The `<option>` and `<optgroup>` elements.",
        },
        {
          name: "variant",
          type: `"outlined" | "filled" | "plain"`,
          default: `"outlined"`,
          description:
            "An outline, a fill with a bottom line, or no container for selects that sit in their own surface.",
        },
        {
          name: "color",
          type: `"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,
          default: `"primary"`,
          description: "The color of the focus outline.",
        },
        {
          name: "size",
          type: `"xs" | "sm" | "md" | "lg" | "xl"`,
          default: `"sm"`,
          description:
            "The row height: 28, 36, 44, 52 or 60 pixels. Text is 16 pixels up to `md`, so iOS doesn't zoom in on focus. Selects line up with inputs and buttons of the same size.",
        },
        {
          name: "shape",
          type: `"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,
          default: `"xs"`,
          description: "Corner rounding.",
        },
        {
          name: "el",
          type: "HTMLSelectElement",
          description: "Bindable. The `<select>`.",
        },
        {
          name: "class",
          type: "ClassValue",
          description:
            "Classes for the select. Your classes override the select's.",
        },
      ],
      note: "Every other attribute, event handler and attachment passes through to the `<select>`, including `name`, `required`, `disabled` and `autocomplete`. Select picks one option, so it doesn't take `multiple`.",
    },
  ],
};
