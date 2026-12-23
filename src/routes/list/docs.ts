import type { ComponentDocs } from "#ui";
import ActionsExample from "./examples/actions.svelte";
import ColumnsExample from "./examples/columns.svelte";
import LinksWithActionsExample from "./examples/links-with-actions.svelte";
import PeopleExample from "./examples/people.svelte";
import SettingsExample from "./examples/settings.svelte";
import actionsSource from "./examples/actions.svelte?raw";
import columnsSource from "./examples/columns.svelte?raw";
import linksWithActionsSource from "./examples/links-with-actions.svelte?raw";
import peopleSource from "./examples/people.svelte?raw";
import settingsSource from "./examples/settings.svelte?raw";

export const docs: ComponentDocs = {
  intro:
    "A list shows rows of related items, like files, people or settings. It's Material 3's list: each `ListItem` has a headline, optional supporting text under it, and content before and after, like an icon, an [Avatar](/avatar), a button or a [Switch](/switch). A row with an `href` is a link, a row with an `onclick` is a button, and a `reorderable` row can be dragged into a new place.",
  examples: [
    {
      title: "Links with actions",
      description:
        'With `href`, the headline, supporting text and leading content are one link. Trailing content stays outside the link, so it can hold buttons; name each after its row, like "Delete Clair de lune". Draw lines between rows with `divide-y` on the list.',
      source: linksWithActionsSource,
      component: LinksWithActionsExample,
    },
    {
      title: "Actions",
      description:
        "With `onclick`, a row is a button, so actions sit beside links and look the same. Link attributes like `target` go to a row's link.",
      source: actionsSource,
      component: ActionsExample,
    },
    {
      title: "People",
      description:
        "Leading content sits before the text, like an avatar. Trailing content can be text too, like a role.",
      source: peopleSource,
      component: PeopleExample,
    },
    {
      title: "Settings",
      description:
        "A control in a row needs a name. Here each switch is named by its row's headline with `aria-labelledby`.",
      source: settingsSource,
      component: SettingsExample,
    },
    {
      title: "Choosing and ordering",
      description:
        'A `reorderable` row has a handle at its end, or at its start with `handle="leading"` on the list. Drag it with a finger, a pen or a mouse, or focus it and press the up and down arrows. The list calls `onReorder` with the row\'s index before and after the move, and you move the item in your array. Render the rows with a keyed `{#each}`, so each row keeps its handle focused as it moves. Here only the shown columns can be moved, and the list sits in a [Popover](/popover), which stays open while you drag.',
      source: columnsSource,
      component: ColumnsExample,
    },
  ],
  accessibility: [
    'List renders a native `<ul>` with `role="list"`, which Safari otherwise drops from a list without bullets. Screen readers announce how many items it has. Name it with `aria-label` when there\'s more than one list on the page.',
    "Each `ListItem` is an `<li>`. With `href`, its headline, supporting text and leading content are one `<a>`, and with `onclick` one `<button>`, so the row's name is its headline and supporting text.",
    "Trailing content isn't part of the link, so buttons and switches there are reached with Tab after it, and never nested inside it.",
    "Icons in leading content are decorative; the headline names the row.",
    'A `reorderable` row\'s handle is a button named "Move" and the row\'s headline, like "Move Size". It comes first or last in the row\'s tab order, depending on the list\'s `handle`. The up and down arrows move the row one place, and the list announces where it went, like "Size moved to position 1 of 5".',
    "Dragging the handle moves the row at once, with a mouse, a finger or Apple Pencil. Touching anywhere else on the row scrolls as usual, and dragging a row to the top or bottom edge scrolls the list.",
  ],
  api: [
    {
      name: "List",
      rows: [
        {
          name: "children",
          type: "Snippet",
          description: "The list's `ListItem`s.",
        },
        {
          name: "onReorder",
          type: "(from: number, to: number) => void",
          description:
            "Called when a `reorderable` row is dragged or moved with the arrow keys. `from` and `to` are the row's index among the list's rows before and after the move: move the item with `items.splice(to, 0, ...items.splice(from, 1))`.",
        },
        {
          name: "el",
          type: "HTMLElement",
          description: "Bindable. The `<ul>`.",
        },
        {
          name: "class",
          type: "ClassValue",
          description:
            "Classes for the list, like `divide-y` for lines between rows. Your classes override the list's.",
        },
        {
          name: "handle",
          type: `"leading" | "trailing"`,
          default: `"trailing"`,
          description:
            "Which end of a `reorderable` row its handle sits at: before the leading content, or after the trailing content. A leading handle sits outside a row's link, like trailing content.",
        },
      ],
      note: "Every other attribute, event handler and attachment passes through to the `<ul>`.",
    },
    {
      name: "ListItem",
      rows: [
        {
          name: "children",
          type: "Snippet",
          description: "The headline.",
        },
        {
          name: "supporting",
          type: "string | Snippet",
          description: "Text under the headline, like a date or an email.",
        },
        {
          name: "leading",
          type: "Snippet",
          description: "Content before the text, like an icon or an avatar.",
        },
        {
          name: "trailing",
          type: "Snippet",
          description:
            "Content after the text, like a count, a button or a switch. It isn't part of the link.",
        },
        {
          name: "href",
          type: "string",
          description:
            "Makes the headline, supporting text and leading content a link. The other attributes only a link has, like `target`, `rel` and `download`, go to it too.",
        },
        {
          name: "onclick",
          type: "MouseEventHandler<HTMLButtonElement>",
          description:
            "Without `href`, makes the headline, supporting text and leading content a button that calls it.",
        },
        {
          name: "reorderable",
          type: "boolean",
          default: "false",
          description:
            "Adds a handle at the end of the row the list's `handle` picks, which moves the row by dragging or with the up and down arrows. The list's `onReorder` does the move.",
        },
        {
          name: "el",
          type: "HTMLElement",
          description: "Bindable. The `<li>`.",
        },
        {
          name: "class",
          type: "ClassValue",
          description:
            "Classes for the `<li>`. Your classes override the item's.",
        },
      ],
      note: "Every other attribute, event handler and attachment passes through to the `<li>`.",
    },
  ],
};
