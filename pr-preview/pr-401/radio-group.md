# Radio Group

> Pick one option from a short list.

Radio groups pick one option from a list, usually in a form, where options can have longer labels and explanations. For a few short options that take effect right away, like a view or a mode, use a [Button Group](https://kosui.kosolabs.com/button-group.md).

## Examples

### Options with explanations

Name each radio with a `<label>` and connect its explanation with `aria-describedby`.

```svelte
<script lang="ts">
  import { Radio, RadioGroup } from "kosui";

  const PLANS = [
    { value: "free", label: "Free", hint: "Up to three projects." },
    {
      value: "pro",
      label: "Pro",
      hint: "Unlimited projects and history, $8 a month.",
    },
    {
      value: "team",
      label: "Team",
      hint: "Everything in Pro, plus shared billing, $20 a month.",
    },
  ];

  const id = $props.id();
  let plan = $state("free");
</script>

<RadioGroup bind:value={plan} class="w-full max-w-sm">
  <legend class="mb-3 text-sm font-medium">Plan</legend>
  {#each PLANS as option (option.value)}
    <div class="flex items-start gap-3">
      <Radio
        value={option.value}
        id="{id}-{option.value}"
        aria-describedby="{id}-{option.value}-hint"
      />
      <div>
        <label for="{id}-{option.value}" class="block text-sm font-medium">
          {option.label}
        </label>
        <p
          id="{id}-{option.value}-hint"
          class="text-xs text-m3-on-surface-variant"
        >
          {option.hint}
        </p>
      </div>
    </div>
  {/each}
  <p class="text-sm" aria-live="polite">Plan: {plan}</p>
</RadioGroup>
```

### In a form

With a `name`, the group submits its value with a form. Put `required` on its radios to make choosing one required.

```svelte
<script lang="ts">
  import { Button, Radio, RadioGroup } from "kosui";

  const SIZES = ["Small", "Medium", "Large"];

  let submitted: string | undefined = $state();
</script>

<form
  class="flex w-full max-w-sm flex-col gap-3"
  onsubmit={(event) => {
    event.preventDefault();
    submitted = new FormData(event.currentTarget).get("size")?.toString();
  }}
>
  <RadioGroup name="size">
    <legend class="mb-3 text-sm font-medium">Size (required)</legend>
    {#each SIZES as size (size)}
      <label class="flex items-center gap-3 text-sm">
        <Radio value={size.toLowerCase()} required />
        {size}
      </label>
    {/each}
  </RadioGroup>
  <Button type="submit" variant="filled" class="self-start">Add to cart</Button>
  <p class="text-sm" aria-live="polite">
    {submitted ? `Submitted size=${submitted}` : "Not submitted yet"}
  </p>
</form>
```

## Accessibility

- A radio group is a `<fieldset>` with the `radiogroup` role, holding native radio buttons. Tab moves into the group once, onto the chosen radio, and the arrow keys move between radios and choose them.
- Name the group with a `<legend>` as its first child, and each radio with a `<label>`. Wrap the radio and its text in the `<label>`, so clicking the text chooses it too and the target is bigger than the circle.
- Unchosen, the ring contrasts at least 3:1 with the page; chosen, it takes the group's color and gains a dot, so it doesn't rely on color alone.
- `disabled` on the group disables every radio in it, as it does on any `<fieldset>`.

## API

### RadioGroup

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `T` |  | Bindable. The chosen radio's value. |
| `onChange` | `(value: T) => void` |  | Called when someone chooses a radio. |
| `name` | `string` |  | The name the value submits under in a form. Without it, the group has a generated name. |
| `color` | `"primary" \| "secondary" \| "tertiary" \| "error" \| "plain" \| "inherit"` | `"primary"` | The color of the chosen radio. Error and inherit color the unchosen rings too. Plain uses your theme's neutral text color, and inherit the surrounding text color. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"sm"` | Each radio, 16, 20, 22, 26 or 30 pixels across, sits inside the shared row of the same size. |
| `el` | `HTMLFieldSetElement` |  | Bindable. The group's `<fieldset>`. |
| `class` | `ClassValue` |  | Classes for the group, a column by default. Use `flex-row` to lay the radios out in a row. |

Every other attribute, event handler and attachment passes through to the `<fieldset>`, including `disabled`.

### Radio

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `T` |  | The value the group takes when this radio is chosen. |
| `el` | `HTMLInputElement` |  | Bindable. The radio `<input>`. |
| `class` | `ClassValue` |  | Classes for the radio. Your classes override the radio's. |

Every other attribute, event handler and attachment passes through to the `<input>`, including `required`, `disabled` and `aria-describedby`.
