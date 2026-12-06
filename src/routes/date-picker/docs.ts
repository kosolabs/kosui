import type { ComponentDocs } from "#ui";
import FormFieldExample from "./examples/form-field.svelte";
import RangeExample from "./examples/range.svelte";
import formFieldSource from "./examples/form-field.svelte?raw";
import rangeSource from "./examples/range.svelte?raw";

export const docs: ComponentDocs = {
  intro:
    'For a date or a time, use an [Input](/input) with `type="date"`, `type="time"` or `type="datetime-local"`. Every browser draws its own picker for these: a calendar on the desktop and the system\'s wheels or calendar on phones, in the person\'s language and with their first day of the week. People can type the date too. The field itself has Input\'s variants, sizes and validation, so it lines up with the rest of a form.',
  examples: [
    {
      title: "Form field",
      description:
        'The value is a string, like `"2026-12-06"` for a date, `"09:30"` for a time and `"2026-12-06T09:30"` for both, or `""` when empty. `min`, `max` and `required` take the same format and are checked like any native validation. To show a date, split the string into a local `Date` and format it with `toLocaleDateString`; `new Date("2026-12-06")` reads it as midnight in UTC, which is the day before in the Americas.',
      source: formFieldSource,
      component: FormFieldExample,
    },
    {
      title: "Date range",
      description:
        "For a range, use two inputs and set the second one's `min` from the first, so people can't pick a check-out before the check-in.",
      source: rangeSource,
      component: RangeExample,
    },
  ],
  accessibility: [
    "A date input is a native `<input>`, so screen readers announce it and each part of the date, and the arrow keys change the part with focus. Name it with a `<label>` or `aria-label`.",
    "The calendar is the browser's own, so it follows the person's language, calendar and accessibility settings.",
    'Native validation, like `required` and `min`, shows in the error color once someone has edited the field or tried to submit. Say what\'s allowed in text too, like "Today or later", and connect it with `aria-describedby`.',
  ],
  api: [
    {
      rows: [
        {
          name: "type",
          type: `"date" | "time" | "datetime-local"`,
          description: "What the input holds: a date, a time of day, or both.",
        },
        {
          name: "value",
          type: "string",
          description:
            'Bindable. `"YYYY-MM-DD"` for a date, `"HH:MM"` for a time, `"YYYY-MM-DDTHH:MM"` for both, or `""` when empty.',
        },
        {
          name: "min, max",
          type: "string",
          description:
            "The earliest and latest values allowed, in the same format as `value`.",
        },
        {
          name: "step",
          type: "number",
          description:
            "For times, the step in seconds, like `900` for quarter hours. For dates, in days.",
        },
      ],
      note: "These are Input's props for dates and times. Every other Input prop works too, like `variant`, `size` and `required`; see [Input](/input).",
    },
  ],
};
