import type { ComponentDocs } from "#ui";
import LinksWithActionsExample from "./examples/links-with-actions.svelte";
import PeopleExample from "./examples/people.svelte";
import SettingsExample from "./examples/settings.svelte";
import linksWithActionsSource from "./examples/links-with-actions.svelte?raw";
import peopleSource from "./examples/people.svelte?raw";
import settingsSource from "./examples/settings.svelte?raw";

export const docs: ComponentDocs = {
  intro:
    "A list shows rows of related items, like files, people or settings. It's Material 3's list: each `ListItem` has a headline, optional supporting text under it, and content before and after, like an icon, an [Avatar](/avatar), a button or a [Switch](/switch). A row with an `href` is a link.",
  examples: [
    {
      title: "Links with actions",
      description:
        'With `href`, the headline, supporting text and leading content are one link. Trailing content stays outside the link, so it can hold buttons; name each after its row, like "Delete Clair de lune". Draw lines between rows with `divide-y` on the list.',
      source: linksWithActionsSource,
      component: LinksWithActionsExample,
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
  ],
  accessibility: [
    'List renders a native `<ul>` with `role="list"`, which Safari otherwise drops from a list without bullets. Screen readers announce how many items it has. Name it with `aria-label` when there\'s more than one list on the page.',
    "Each `ListItem` is an `<li>`. With `href`, its headline, supporting text and leading content are one `<a>`, so the link's name is the headline and supporting text.",
    "Trailing content isn't part of the link, so buttons and switches there are reached with Tab after it, and never nested inside it.",
    "Icons in leading content are decorative; the headline names the row.",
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
            "Makes the headline, supporting text and leading content a link.",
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
