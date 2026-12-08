import { expect, test, type Locator, type Page } from "./fixtures.js";

test.describe.configure({ mode: "parallel" });

test.describe("Tree Grid Component Tests", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/tree-grid");
  });

  const grid = (page: Page) => page.getByRole("treegrid", { name: "Tasks" });
  const row = (page: Page, name: string) =>
    grid(page).getByRole("row", { name: new RegExp(`^${name}`) });
  const firstColumn = (page: Page) =>
    grid(page).locator("tbody tr td:first-child");

  test("rows are grid rows with their level and cells", async ({ page }) => {
    await expect(grid(page).getByRole("columnheader")).toHaveText([
      "Task",
      "Owner",
      "Done",
    ]);
    const docs = row(page, "Write the docs");
    await expect(docs).toHaveAttribute("aria-level", "2");
    await expect(docs).toHaveAttribute("aria-expanded", "false");
    await expect(docs.getByRole("gridcell")).toHaveCount(3);
  });

  test("arrow keys move between rows and open them", async ({ page }) => {
    await row(page, "Beta").click();
    await page.keyboard.press("ArrowDown");
    await expect(row(page, "Write the docs")).toBeFocused();
    await page.keyboard.press("ArrowRight");
    await expect(row(page, "Write the docs")).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    await page.keyboard.press("ArrowRight");
    await expect(row(page, "API reference")).toBeFocused();
    await expect(row(page, "API reference")).toHaveAttribute(
      "aria-selected",
      "true",
    );
  });

  test("Tab reaches a row's controls, which keep their own keys", async ({
    page,
  }) => {
    await row(page, "Beta").click();
    await page.keyboard.press("Tab");
    const done = page.getByRole("checkbox", { name: "Beta done" });
    await expect(done).toBeFocused();
    await page.keyboard.press("ArrowDown");
    await expect(done).toBeFocused();
    await page.keyboard.press("Space");
    await expect(done).toBeChecked();
  });

  test("clicking a control selects its row", async ({ page }) => {
    await page.getByRole("checkbox", { name: "Launch done" }).click();
    await expect(row(page, "Launch")).toHaveAttribute("aria-selected", "true");
  });

  test("alt and the arrows move the selected row", async ({ page }) => {
    await row(page, "Send invites").click();
    await page.keyboard.press("Alt+ArrowUp");
    await expect(firstColumn(page)).toHaveText([
      "Beta",
      "Send invites",
      "Write the docs",
      "Launch",
    ]);
    await expect(row(page, "Send invites")).toBeFocused();
    await expect(page.getByRole("status")).toHaveText(
      "Send invites moved to position 1 of 2, level 2",
    );
  });

  async function drag(page: Page, from: Locator, to: Locator, y: number) {
    await to.scrollIntoViewIfNeeded();
    const source = (await from.boundingBox())!;
    const target = (await to.boundingBox())!;
    const x = target.x + 60;
    await page.mouse.move(source.x + 60, source.y + source.height / 2);
    await page.mouse.down();
    await page.mouse.move(x, target.y + target.height * y - 2, { steps: 8 });
    await page.mouse.move(x, target.y + target.height * y);
    await page.mouse.up();
  }

  test("dragging a row's first cell into another row moves it", async ({
    page,
  }) => {
    const cell = (name: string) =>
      row(page, name).getByRole("gridcell").first();
    await drag(page, cell("Send invites"), cell("Launch"), 0.5);
    await expect(row(page, "Send invites")).toHaveAttribute("aria-level", "2");
    await expect(firstColumn(page)).toHaveText([
      "Beta",
      "Write the docs",
      "Launch",
      "Send invites",
      "Publish the blog post",
    ]);
  });

  test("other cells don't start a drag", async ({ page }) => {
    await drag(
      page,
      row(page, "Send invites").getByRole("gridcell").nth(1),
      row(page, "Launch").getByRole("gridcell").first(),
      0.5,
    );
    await expect(row(page, "Send invites")).toHaveAttribute("aria-level", "2");
    await expect(firstColumn(page)).toHaveText([
      "Beta",
      "Write the docs",
      "Send invites",
      "Launch",
    ]);
  });
});
