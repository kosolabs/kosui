import { resolve } from "$app/paths";
import {
  AppWindow,
  Bell,
  CalendarDays,
  BookOpen,
  ChevronRight,
  CircleDot,
  CircleUserRound,
  Command,
  Ellipsis,
  PanelLeft,
  PanelRight,
  Navigation,
  Palette,
  PanelBottom,
  Keyboard,
  Layers,
  Link,
  ListCollapse,
  List,
  ListFilter,
  ListTree,
  FolderTree,
  Loader,
  MessageCircleQuestionMark,
  MessageSquare,
  MessageSquareWarning,
  MessageSquareText,
  MousePointerClick,
  Move,
  PanelTop,
  PanelTopDashed,
  PanelsTopLeft,
  Plus,
  RectangleEllipsis,
  SlidersHorizontal,
  SquareCheck,
  SquareChevronDown,
  Square,
  SquareMenu,
  Table2,
  TextCursorInput,
  TextQuote,
  Tag,
  ToggleRight,
  Columns3,
  type LucideIcon,
  FilePenLine,
} from "@lucide/svelte";

export type NavItem = {
  name: string;
  href: string;
  description: string;
  icon: LucideIcon;
};

export type NavCategory = {
  name: string;
  items: NavItem[];
};

export const CATEGORIES: NavCategory[] = [
  {
    name: "Actions",
    items: [
      {
        name: "Button",
        href: resolve("/button"),
        description: "Take an action, like saving or deleting.",
        icon: MousePointerClick,
      },
      {
        name: "Button Group",
        href: resolve("/button-group"),
        description: "Pick one of a few options from connected buttons.",
        icon: Columns3,
      },
      {
        name: "Fab",
        href: resolve("/fab"),
        description: "The main action on a screen, floating above it.",
        icon: Plus,
      },
      {
        name: "Floating Toolbar",
        href: resolve("/floating-toolbar"),
        description:
          "Tools that float above the page and can be dragged aside.",
        icon: Move,
      },
      {
        name: "Chip",
        href: resolve("/chips"),
        description: "Tags, filters and recipients that can be removed.",
        icon: Tag,
      },
    ],
  },
  {
    name: "Inputs",
    items: [
      {
        name: "Input",
        href: resolve("/input"),
        description: "A single line of text, like a name or a search.",
        icon: TextCursorInput,
      },
      {
        name: "Textarea",
        href: resolve("/textarea"),
        description: "Longer text, like a comment or a message.",
        icon: RectangleEllipsis,
      },
      {
        name: "Select",
        href: resolve("/select"),
        description: "One option from a list, like a priority.",
        icon: SquareChevronDown,
      },
      {
        name: "Autocomplete",
        href: resolve("/autocomplete"),
        description: "Suggestions that appear while typing.",
        icon: ListFilter,
      },
      {
        name: "Date Picker",
        href: resolve("/date-picker"),
        description: "A date or a time, typed or picked from a calendar.",
        icon: CalendarDays,
      },
      {
        name: "Slider",
        href: resolve("/slider"),
        description: "A number from a range, picked by dragging.",
        icon: SlidersHorizontal,
      },
      {
        name: "Checkbox",
        href: resolve("/checkbox"),
        description: "Choose any number of options, or agree to something.",
        icon: SquareCheck,
      },
      {
        name: "Radio Group",
        href: resolve("/radio-group"),
        description: "Pick one option from a short list.",
        icon: CircleDot,
      },
      {
        name: "Switch",
        href: resolve("/switch"),
        description: "A setting that turns on or off right away.",
        icon: ToggleRight,
      },
    ],
  },
  {
    name: "Feedback",
    items: [
      {
        name: "Alert",
        href: resolve("/alert"),
        description: "A short, important message.",
        icon: MessageSquareWarning,
      },
      {
        name: "Toast",
        href: resolve("/toast"),
        description: "A brief message about something that just happened.",
        icon: MessageSquareText,
      },
      {
        name: "Badge",
        href: resolve("/badge"),
        description: "A count or status on the corner of an element.",
        icon: Bell,
      },
      {
        name: "Progress",
        href: resolve("/progress-indicators"),
        description: "Show that something is loading, and how far along.",
        icon: Loader,
      },
      {
        name: "Skeleton",
        href: resolve("/skeleton"),
        description: "A placeholder in the shape of loading content.",
        icon: PanelTop,
      },
    ],
  },
  {
    name: "Overlays",
    items: [
      {
        name: "Tooltip",
        href: resolve("/tooltips"),
        description: "A short label on hover or focus.",
        icon: MessageSquare,
      },
      {
        name: "Popover",
        href: resolve("/popover"),
        description: "Content floating next to the element that opened it.",
        icon: Layers,
      },
      {
        name: "Menu",
        href: resolve("/menus"),
        description: "A list of actions or choices from a button.",
        icon: SquareMenu,
      },
      {
        name: "Modal",
        href: resolve("/modal"),
        description: "A task in front of the page that blocks the rest.",
        icon: AppWindow,
      },
      {
        name: "Dialog",
        href: resolve("/dialogs"),
        description: "Alerts, confirmations and prompts.",
        icon: MessageCircleQuestionMark,
      },
      {
        name: "Drawer",
        href: resolve("/drawer"),
        description: "Navigation or a panel that slides in from the edge.",
        icon: PanelLeft,
      },
      {
        name: "Sheet",
        href: resolve("/sheet"),
        description: "Supporting content beside or below the page.",
        icon: PanelRight,
      },
      {
        name: "Command Palette",
        href: resolve("/command"),
        description: "Search every action and run one from the keyboard.",
        icon: Command,
      },
    ],
  },
  {
    name: "Navigation",
    items: [
      {
        name: "Link",
        href: resolve("/links"),
        description: "Go to another page or place on the page.",
        icon: Link,
      },
      {
        name: "Navigation Bar",
        href: resolve("/navigation-bar"),
        description:
          "An app's top destinations, along the bottom or down the side.",
        icon: PanelBottom,
      },
      {
        name: "Nav Item",
        href: resolve("/nav-item"),
        description: "Links in a sidebar or drawer, with the current page.",
        icon: Navigation,
      },
      {
        name: "Top App Bar",
        href: resolve("/top-app-bar"),
        description: "A screen's title, navigation and actions, at the top.",
        icon: PanelTopDashed,
      },
      {
        name: "Breadcrumbs",
        href: resolve("/breadcrumbs"),
        description: "Where a page sits in a hierarchy.",
        icon: ChevronRight,
      },
      {
        name: "Pagination",
        href: resolve("/pagination"),
        description: "Move between the pages of a long list.",
        icon: Ellipsis,
      },
      {
        name: "Tabs",
        href: resolve("/tabs"),
        description: "Switch between views of related content.",
        icon: PanelsTopLeft,
      },
    ],
  },
  {
    name: "Content",
    items: [
      {
        name: "Avatar",
        href: resolve("/avatar"),
        description: "A person's picture, initials or icon.",
        icon: CircleUserRound,
      },
      {
        name: "Disclosure",
        href: resolve("/disclosure"),
        description: "Content that opens under a summary, like an accordion.",
        icon: ListCollapse,
      },
      {
        name: "List",
        href: resolve("/list"),
        description: "Rows of related items, like files or people.",
        icon: List,
      },
      {
        name: "Markdown",
        href: resolve("/markdown"),
        description: "Markdown that people write, rendered safely.",
        icon: TextQuote,
      },
      {
        name: "Markdown Editor",
        href: resolve("/markdown-editor"),
        description: "Markdown that renders as you write it.",
        icon: FilePenLine,
      },
      {
        name: "Shortcut",
        href: resolve("/shortcuts"),
        description: "Keyboard shortcuts that work on every platform.",
        icon: Keyboard,
      },
      {
        name: "Table",
        href: resolve("/table"),
        description: "Rows and columns of data.",
        icon: Table2,
      },
      {
        name: "Tree",
        href: resolve("/tree"),
        description:
          "Items inside other items, like folders, opened and closed.",
        icon: ListTree,
      },
      {
        name: "Tree Grid",
        href: resolve("/tree-grid"),
        description: "A tree with columns, whose rows open and close.",
        icon: FolderTree,
      },
      {
        name: "Surface",
        href: resolve("/surface"),
        description: "A container that speaks the design language.",
        icon: Square,
      },
    ],
  },
];

export const COMPONENTS: NavItem[] = CATEGORIES.flatMap(
  (category) => category.items,
).toSorted((a, b) => a.name.localeCompare(b.name));

export const GUIDES: NavItem[] = [
  {
    name: "Design Language",
    href: resolve("/design-language"),
    description: "The principles and shared props behind every component.",
    icon: BookOpen,
  },
  {
    name: "Theme Generator",
    href: resolve("/theme-generator"),
    description: "Make a light and dark theme from one color.",
    icon: Palette,
  },
];

export function findPage(pathname: string): NavItem | undefined {
  return [...GUIDES, ...COMPONENTS].find((item) => item.href === pathname);
}
