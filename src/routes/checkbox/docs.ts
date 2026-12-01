import type { ComponentDocs } from "#ui";
import FormExample from "./examples/form.svelte";
import SelectAllExample from "./examples/select-all.svelte";
import formSource from "./examples/form.svelte?raw";
import selectAllSource from "./examples/select-all.svelte?raw";

export const docs: ComponentDocs = {
  intro:
    "Checkboxes pick any number of options from a set, or agree to one thing, like terms. Unlike a [Switch](/switch), the choice usually takes effect when a form is submitted.",
  examples: [
    {
      title: "Select all",
      description:
        "Group related checkboxes in a `<fieldset>` with a `<legend>`. A checkbox that controls the rest is `indeterminate` while only some are checked; clicking it then checks them all.",
      source: selectAllSource,
      component: SelectAllExample,
    },
    {
      title: "In a form",
      description:
        "Checkbox is a native checkbox, so it submits its `name` and `value` with a form when it's checked, and `required` works too.",
      source: formSource,
      component: FormExample,
    },
  ],
  accessibility: [
    'Checkbox renders `<input type="checkbox">`, so screen readers announce it as checked, not checked or mixed, and Space toggles it.',
    "Give it a name with a `<label>` or `aria-label`. Wrap the checkbox and its text in the `<label>`, so clicking the text toggles it too and the target is bigger than the box.",
    "Unchecked, the edge contrasts at least 3:1 with the page; checked, the box fills with its color. The check mark and the dash show the state too, so it doesn't rely on color alone.",
  ],
  api: [
    {
      rows: [
        {
          name: "checked",
          type: "boolean",
          default: "false",
          description: "Bindable. Whether the checkbox is checked.",
        },
        {
          name: "indeterminate",
          type: "boolean",
          default: "false",
          description:
            "Bindable. Shows a dash instead of a check, for a checkbox whose options are only partly checked. Clicking the checkbox clears it.",
        },
        {
          name: "color",
          type: `"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,
          default: `"primary"`,
          description:
            "The color of the box when checked. Error and inherit color the unchecked edge too. Plain uses your theme's neutral text color, and inherit the surrounding text color.",
        },
        {
          name: "size",
          type: `"xs" | "sm" | "md" | "lg" | "xl"`,
          default: `"sm"`,
          description:
            "The box, 14, 18, 20, 24 or 28 pixels square, sits inside the shared row of the same size.",
        },
        {
          name: "shape",
          type: `"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,
          default: `"xs"`,
          description: "Corner rounding of the box.",
        },
        {
          name: "el",
          type: "HTMLInputElement",
          description: "Bindable. The `<input>`.",
        },
        {
          name: "class",
          type: "ClassValue",
          description:
            "Classes for the checkbox. Your classes override the checkbox's.",
        },
      ],
      note: "Every other attribute, event handler and attachment passes through to the `<input>`, including `name`, `value`, `required`, `disabled` and `onchange`.",
    },
  ],
};
