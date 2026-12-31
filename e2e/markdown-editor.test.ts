import { expect, test, type Page } from "./fixtures.js";

test.describe.configure({ mode: "parallel" });

test.beforeEach(async ({ page }) => {
  await page.goto("/markdown-editor");
});

const update = (page: Page) => page.getByRole("textbox", { name: "Update" });

function example(page: Page, text: string) {
  const root = page.getByTestId("example").filter({ hasText: text });
  return { root, editor: root.getByRole("textbox") };
}

async function replace(page: Page, text: string) {
  await update(page).press("ControlOrMeta+a");
  await update(page).press("Delete");
  await update(page).pressSequentially(text);
}

test("marks show only around the cursor", async ({ page }) => {
  await replace(page, "a **bold** word");
  await expect(update(page)).toHaveText("a bold word");
  await page.keyboard.press("Home");
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowRight");
  await expect(update(page)).toHaveText("a **bold** word");
});

test("without preview, all of it is source", async ({ page }) => {
  await expect(update(page)).not.toContainText("**bold**");
  await page.getByRole("switch", { name: "Preview" }).click();
  await expect(update(page)).toContainText("**bold**");
});

test("clicking a table shows its source", async ({ page }) => {
  await update(page).getByRole("cell", { name: "Raj" }).click();
  await expect(update(page).getByRole("table")).toHaveCount(0);
  await expect(update(page)).toContainText("| Settings |  Raj  |");
});

test("clicking a code block edits its source where it was clicked", async ({
  page,
}) => {
  await replace(page, "a\n\n```ts\none\ntwo\nthree\nfour\n```");
  await page.keyboard.press("ControlOrMeta+Home");
  await page.keyboard.press("ArrowLeft");
  const code = update(page).locator("pre");
  await expect(code).toHaveText("one\ntwo\nthree\nfour");
  const { x, y, height } = (await code.boundingBox())!;
  await page.mouse.click(x + 60, y + height - 20);
  await expect(code).toHaveCount(0);
  await expect(update(page)).toContainText("```ts");
  await page.keyboard.type("!");
  await expect(update(page)).toContainText("four!");
});

test("arrow keys step into a rendered table from both sides", async ({
  page,
}) => {
  await replace(page, "a\n\n| b |\n| - |\n\nc");
  await expect(update(page).getByRole("table")).toBeVisible();
  await page.keyboard.press("ArrowUp");
  await page.keyboard.press("ArrowUp");
  await expect(update(page).getByRole("table")).toHaveCount(0);
  await page.keyboard.press("ControlOrMeta+a");
  await page.keyboard.press("ArrowLeft");
  await expect(update(page).getByRole("table")).toBeVisible();
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("ArrowDown");
  await expect(update(page).getByRole("table")).toHaveCount(0);
});

test("Enter continues a list, and ends it on an empty item", async ({
  page,
}) => {
  await replace(page, "1. one");
  await page.keyboard.press("Enter");
  await page.keyboard.type("two");
  await expect(update(page).locator(".cm-line")).toHaveText([
    "1. one",
    "2. two",
  ]);
  await page.keyboard.press("Enter");
  await page.keyboard.press("Enter");
  await expect(update(page).locator(".cm-line")).toHaveText([
    "1. one",
    "2. two",
    "",
  ]);
});

test("clicking a link opens it", async ({ page }) => {
  await replace(page, "see [the *docs*](/markdown) now");
  await update(page).getByRole("link", { name: "the docs" }).click();
  await expect(page).toHaveURL(/\/markdown$/);
});

test("Enter opens a focused link", async ({ page, browserName }) => {
  test.skip(
    browserName === "firefox",
    "Firefox can't focus a link in editable text",
  );
  await replace(page, "see [docs](/markdown) now");
  await update(page).getByRole("link").press("Enter");
  await expect(page).toHaveURL(/\/markdown$/);
});

test("a shortcut opens the link at the cursor in a new tab", async ({
  page,
}) => {
  await replace(page, "[docs](/markdown)");
  const opened = page.context().waitForEvent("page");
  await page.keyboard.press("ControlOrMeta+Enter");
  const tab = await opened;
  await expect(tab).toHaveURL(/\/markdown$/);
  await tab.close();
  await expect(update(page)).toHaveText("[docs](/markdown)");
});

test("clicking beside a link shows its source to edit", async ({ page }) => {
  await replace(page, "[docs](/markdown)");
  await page.keyboard.press("Enter");
  const link = update(page).getByRole("link", { name: "docs" });
  const { x, y, width, height } = (await link.boundingBox())!;
  await page.mouse.click(x + width + 40, y + height / 2);
  await expect(link).toHaveCount(0);
  await update(page).getByText("/markdown").click();
  await expect(update(page)).toContainText("[docs](/markdown)");
  await expect(page).toHaveURL(/\/markdown-editor$/);
});

test("bare URLs, autolinks and links across lines are links", async ({
  page,
}) => {
  await replace(page, "https://a.example <b@b.example> [c");
  await page.keyboard.press("Enter");
  await page.keyboard.type("d](https://c.example) end");
  const links = update(page).getByRole("link");
  await expect(links).toHaveText(["https://a.example", "b@b.example", /c\s+d/]);
  await expect(links.nth(1)).toHaveAttribute("href", "mailto:b@b.example");
});

test("ticking a task changes its source", async ({ page }) => {
  await update(page).getByRole("checkbox", { name: "Update the docs" }).check();
  await page.getByRole("switch", { name: "Preview" }).click();
  await expect(update(page)).toContainText("- [x] Update the docs");
});

test("shortcuts toggle bold", async ({ page }) => {
  await replace(page, "word");
  await page.keyboard.press("ControlOrMeta+a");
  await page.keyboard.press("ControlOrMeta+b");
  await expect(update(page)).toHaveText("**word**");
  await page.keyboard.press("ControlOrMeta+b");
  await expect(update(page)).toHaveText("word");
});

test("Tab leaves the editor", async ({ page }) => {
  await replace(page, "text");
  await page.keyboard.press("Tab");
  await expect(update(page)).not.toBeFocused();
  await expect(update(page)).toHaveText("text");
});

test("read-only text renders and can't be changed", async ({ page }) => {
  await page.getByRole("switch", { name: "Read-only" }).click();
  await update(page).getByText("Tell the team").click();
  await page.keyboard.type("nope");
  await expect(update(page)).not.toContainText("nope");
  await expect(update(page)).toHaveAttribute("aria-readonly", "true");
});

test("a plugin's syntax renders in place, and a line keeps its height", async ({
  page,
}) => {
  const { root, editor } = example(page, "the full song");
  const line = editor.locator(".cm-line", { hasText: "wretch like" });
  await expect(editor).not.toContainText("[Em]");
  const { height } = (await line.boundingBox())!;
  await line.getByText("Em", { exact: true }).click();
  await expect(line).toContainText("[Em]");
  expect((await line.boundingBox())!.height).toBeCloseTo(height, 0);

  await page.keyboard.press("End");
  await page.keyboard.type(" [Am]again");
  const viewer = root.locator("p", { hasText: "wretch like" });
  await expect(viewer).toContainText("again");
  await expect(viewer).not.toContainText("[Am]");
});

test("a plugin draws a code block until it's clicked", async ({ page }) => {
  const { editor } = example(page, "Click the diagram");
  await editor.locator("svg").first().click();
  await expect(editor.locator("svg")).toHaveCount(0);
  await expect(editor).toContainText("Write --> Test --> Ship");
});

async function openNote(page: Page) {
  await page.getByRole("button", { name: "Write a note" }).click();
  const dialog = page.getByRole("dialog", { name: "Note" });
  const note = dialog.getByRole("textbox");
  await expect(note).toBeFocused();
  return { dialog, note };
}

test("typing works as soon as a dialog with an editor opens", async ({
  page,
}) => {
  const { note } = await openNote(page);
  await page.keyboard.type("Hello");
  await expect(note).toHaveText("Hello");
});

test("clicking below the text of a tall editor puts the cursor in it", async ({
  page,
}) => {
  const { dialog, note } = await openNote(page);
  await page.keyboard.type("Hello");
  const { x, y } = (await note.boundingBox())!;
  await dialog.getByRole("button", { name: "Cancel" }).focus();
  await page.mouse.click(x + 100, y + 190);
  await expect(note).toBeFocused();
  await page.keyboard.type("!");
  await expect(note).toHaveText("Hello!");
});

test("text taller than the editor scrolls", async ({ page }) => {
  const { dialog, note } = await openNote(page);
  for (let line = 0; line < 40; line++) await page.keyboard.press("Enter");
  await page.keyboard.type("The end");
  await expect(note.getByText("The end")).toBeInViewport();
  await expect(dialog.getByRole("button", { name: "Save" })).toBeInViewport();
});
