import type { ComponentDocs } from "#ui";
import FormExample from "./examples/form.svelte";
import PlansExample from "./examples/plans.svelte";
import formSource from "./examples/form.svelte?raw";
import plansSource from "./examples/plans.svelte?raw";

export const docs: ComponentDocs = {
  intro:
    "Radio groups pick one option from a list, usually in a form, where options can have longer labels and explanations. For a few short options that take effect right away, like a view or a mode, use a [Button Group](/button-group).",
  examples: [
    {
      title: "Options with explanations",
      description:
        "Name each radio with a `<label>` and connect its explanation with `aria-describedby`.",
      source: plansSource,
      component: PlansExample,
    },
    {
      title: "In a form",
      description:
        "With a `name`, the group submits its value with a form. Put `required` on its radios to make choosing one required.",
      source: formSource,
      component: FormExample,
    },
  ],
  accessibility: [
    "A radio group is a `<fieldset>` with the `radiogroup` role, holding native radio buttons. Tab moves into the group once, onto the chosen radio, and the arrow keys move between radios and choose them.",
    "Name the group with a `<legend>` as its first child, and each radio with a `<label>`. Wrap the radio and its text in the `<label>`, so clicking the text chooses it too and the target is bigger than the circle.",
    "Unchosen, the ring contrasts at least 3:1 with the page; chosen, it takes the group's color and gains a dot, so it doesn't rely on color alone.",
    "`disabled` on the group disables every radio in it, as it does on any `<fieldset>`.",
  ],
  api: [
    {
      name: "RadioGroup",
      rows: [
        {
          name: "value",
          type: "T",
          description: "Bindable. The chosen radio's value.",
        },
        {
          name: "onChange",
          type: "(value: T) => void",
          description: "Called when someone chooses a radio.",
        },
        {
          name: "name",
          type: "string",
          description:
            "The name the value submits under in a form. Without it, the group has a generated name.",
        },
        {
          name: "color",
          type: `"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,
          default: `"primary"`,
          description:
            "The color of the chosen radio. Error and inherit color the unchosen rings too. Plain uses your theme's neutral text color, and inherit the surrounding text color.",
        },
        {
          name: "size",
          type: `"xs" | "sm" | "md" | "lg" | "xl"`,
          default: `"sm"`,
          description:
            "Each radio, 16, 20, 22, 26 or 30 pixels across, sits inside the shared row of the same size.",
        },
        {
          name: "el",
          type: "HTMLFieldSetElement",
          description: "Bindable. The group's `<fieldset>`.",
        },
        {
          name: "class",
          type: "ClassValue",
          description:
            "Classes for the group, a column by default. Use `flex-row` to lay the radios out in a row.",
        },
      ],
      note: "Every other attribute, event handler and attachment passes through to the `<fieldset>`, including `disabled`.",
    },
    {
      name: "Radio",
      rows: [
        {
          name: "value",
          type: "T",
          description: "The value the group takes when this radio is chosen.",
        },
        {
          name: "el",
          type: "HTMLInputElement",
          description: "Bindable. The radio `<input>`.",
        },
        {
          name: "class",
          type: "ClassValue",
          description:
            "Classes for the radio. Your classes override the radio's.",
        },
      ],
      note: "Every other attribute, event handler and attachment passes through to the `<input>`, including `required`, `disabled` and `aria-describedby`.",
    },
  ],
};
