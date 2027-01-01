import type { ComponentDocs } from "#ui";
import UndoExample from "./examples/undo.svelte";
import undoSource from "./examples/undo.svelte?raw";
import WithdrawExample from "./examples/withdraw.svelte";
import withdrawSource from "./examples/withdraw.svelte?raw";
import InADialogExample from "./examples/in-a-dialog.svelte";
import inADialogSource from "./examples/in-a-dialog.svelte?raw";

export const docs: ComponentDocs = {
  intro:
    "A toast is a brief message at the bottom of the screen about something that just happened, like \"Message archived\". It's Material 3's snackbar. It can offer one action, like Undo, and goes away on its own. It doesn't take focus or block the page, so people can keep working. Put `<ToastProvider>` around your app once, in the root `+layout.svelte`, and call `getToasts().show()` from anywhere inside it.",
  examples: [
    {
      title: "Undo",
      description:
        "`show` returns a promise that resolves with `true` if someone chose the action, `false` if they dismissed the toast, and `undefined` if it timed out. Do the work right away and undo it if asked, rather than waiting for the toast to go.",
      source: undoSource,
      component: UndoExample,
    },
    {
      title: "Withdraw",
      description:
        "When what a toast offers goes away, abort its `signal`. The toast closes, or never shows if it's still waiting, and `show` resolves `undefined`.",
      source: withdrawSource,
      component: WithdrawExample,
    },
    {
      title: "In a dialog",
      description:
        "A toast shown while a Dialog, Drawer or other Modal is open appears inside it, so its action can still be reached: a modal makes the rest of the page inert.",
      source: inADialogSource,
      component: InADialogExample,
    },
  ],
  accessibility: [
    "The message is announced by a `role=\"status\"` live region that's always on the page, so screen readers read it when it changes without moving focus. The action and dismiss buttons aren't part of the announcement.",
    'Toasts appear in a region named "Notifications", so screen reader users can find one to act on it.',
    "In the tab order, a toast comes right after whatever had focus when it appeared, so Tab reaches its action from there. When a toast that has focus goes away, focus goes back to where it came from.",
    "The timer pauses while the pointer is over the toast or focus is inside it, so people have time to read it and reach its action. Escape dismisses it while it has focus.",
    "Toasts show one at a time; more wait their turn.",
    "Don't put anything only in a toast that people need later. Anything with an action should also be possible some other way, since a toast can time out before someone reaches it.",
    "With reduced motion, toasts appear and disappear without sliding.",
  ],
  api: [
    {
      name: "ToastProvider",
      description:
        "Shows the toasts for everything inside it. Put it around your app once.",
      rows: [
        {
          name: "children",
          type: "Snippet",
          description: "Your app.",
        },
      ],
    },
    {
      name: "getToasts().show(options)",
      description:
        "Shows a toast, after any already showing or waiting. Returns `Promise<boolean | undefined>`: `true` if someone chose the action, `false` if they dismissed the toast, and `undefined` if it timed out or was withdrawn.",
      rows: [
        {
          name: "message",
          type: "string",
          description: "What happened, in a short sentence.",
        },
        {
          name: "action",
          type: "string",
          description: 'The label of a button, like "Undo" or "Retry".',
        },
        {
          name: "duration",
          type: "number",
          default: "5000",
          description:
            "How long the toast shows, in milliseconds, not counting while the pointer or focus is on it. `Infinity` keeps it until it's dismissed.",
        },
        {
          name: "signal",
          type: "AbortSignal",
          description:
            "Withdraws the toast when aborted, whether it's showing or waiting.",
        },
      ],
    },
  ],
};
