# Kosui

Apply the Design Philosophy in the README when deciding how to build or change a component.

Record the conventions you learn while working on Kosui in this file. Write each as a lasting rule, not as a history of how it came about.

## Testing Before a PR

While a change is still being tried out, in the docs site or in an app linked to Kosui like Allaparte, hand each version over as soon as it's written, after `pnpm prepack`, since a linked app reads the packaged `dist`. Run only the tests the change is likely to affect, like the e2e tests for the component you changed.

Once Shad is happy with it, and before pushing, run the lint, the build and the whole e2e suite, `pnpm test:e2e`, not only the tests for the files you changed. The docs layout and global keyboard handling reach every page, so a change in one place can break tests for another component.

## E2E Tests

Import `test` and `expect` from `e2e/fixtures.ts`, not `@playwright/test`, so tests share a loaded page locally. Change global state, like `<html>` attributes or document listeners, only through `page.evaluate`: the fixture then gives the next test a fresh page. `locator.evaluate` is for the elements under test.

When a CI failure turns out to be a flake, add a comment to [#397](https://github.com/kosolabs/kosui/issues/397) before re-running the job, with the test, browser, run link, symptom and evidence. If the same test or symptom is already there, find the cause instead of only re-running.

## Keyboard Listeners

Listen for document-wide keys with `events.on` from `#lib`, not `<svelte:window>` or `<svelte:document>`. `events` runs the newest listener first, so a page or an open dialog can claim a key with `stopImmediatePropagation()` before the docs site's own shortcuts, like the command palette's ⌘K, see it.

## Drag and Drop

To reorder rows within one list by a grip, use pointer events, with `touch-action: none` on the grip, so a row lifts and follows a finger at once, as in native lists.

For other dragging, like dropping items into other items, use the browser's drag and drop (`draggable`, `dragover` and `drop`). It works with touch on iOS and Android, where pressing and holding picks the item up. Accept a drop on `dragenter` as well as `dragover`, and work out where it lands and whether Alt is held from the `drop` event itself: Playwright's WebKit sends `dragover` only when the pointer crosses into another element, and none after a key press. In tests, scroll the target into view before moving the mouse, and press Alt after the drag has started, since Firefox won't start a drag with Alt already held.

## Platform Features

Before you hand-roll something the platform might do, or say that a browser can't do something, look the feature up with `pnpm baseline <words>`, which searches [web-features](https://github.com/web-platform-dx/web-features). If it's Baseline, use it. Baseline means the current version of every core browser has the feature, not that it works well with touch, so still try it on a phone, nor that the oldest Safari we support has it, so compare the Safari version `pnpm baseline` prints with the one in the README's Design Philosophy.

When that Safari lacks a feature and the component doesn't work without it, polyfill it as an attachment on the component's own element, which does nothing in browsers with the feature. Don't patch globals, since apps share them. Playwright's browsers all have the feature, so test the polyfill by hiding the feature from its check, as `e2e/popover.test.ts` does, and try it in an iOS 18 simulator.

Add anything you hand-roll or polyfill to `WORKAROUNDS` in `src/workarounds.test.ts` with its web-features id. The test fails when it's time to change it: once the feature becomes Baseline for something hand-rolled, and once the oldest Safari we support has it for a polyfill.

## Dropdown Lists

Style a list that drops down from a control with the `m3-menu` utility from `theme.css`, and its options with `m3-menu-item`, so Menu, Select, Autocomplete and anything new look the same. Each component adds only what's its own, like width or how an option shows it's highlighted.

## Markdown Editor

MarkdownEditor follows Obsidian's conventions, like its shortcuts and what shows as source while editing. When deciding how it should behave, find out what Obsidian does first, and raise it if something else seems better.

## Row Heights

A row's height, whether a button, field, menu item or list item, comes from the shared size scale in the README's Shared Vocabulary, written as plain Tailwind classes like `h-10` or `py-2.5 text-sm`, so a `class` can override it. Never hard-code a height off the scale. If a component needs one the scale lacks, raise it rather than work around it.

## Text Sizes

Text a person types into is at least 16px at every size, as Material 3's Body Large; iOS zooms the page in when a field with smaller text gets focus. Labels, like those on buttons, chips and menu items, can be smaller and scale with `size`.

## Laying Out Examples

Playgrounds and examples share one layout, so nothing moves when someone tries them:

- **Center a demo in a column.** Put the control first and what it changed underneath, as a `<p class="text-sm" aria-live="polite">`. Never put changing text in the same row as a control: when the text changes length, the row re-centers and the control moves.
- **Always render the status line, with text from the start**, like "Not sent yet". A line that's empty or appears later pushes the layout around the first time.
- **Lay out forms like forms.** Left-align fields, labels and the submit button, and give the form a fixed width with `w-full max-w-sm` or `max-w-md`, so changing text can't resize it.
- **Keep the controls in place.** Disable a button that has nothing to do instead of hiding it, and put content that grows, like a list of posted comments, below the controls.

@README.md
@DEVELOPMENT.md
