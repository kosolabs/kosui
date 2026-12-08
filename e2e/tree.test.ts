import { expect, test } from "./fixtures.js";

test.describe.configure({ mode: "parallel" });

test.describe("Tree Component Tests", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/tree");
  });

  test("rows say where they are in the tree", async ({ page }) => {
    const files = page.getByRole("tree", { name: "Files" });
    await expect(files.getByRole("treeitem")).toHaveText([
      "src",
      "lib",
      "app.html",
      "static",
      "package.json",
    ]);
    const lib = files.getByRole("treeitem", { name: "lib" });
    await expect(lib).toHaveAttribute("aria-level", "2");
    await expect(lib).toHaveAttribute("aria-posinset", "1");
    await expect(lib).toHaveAttribute("aria-setsize", "2");
    await expect(lib).toHaveAttribute("aria-expanded", "false");
    await expect(
      files.getByRole("treeitem", { name: "package.json" }),
    ).not.toHaveAttribute("aria-expanded");
  });

  test("clicking a chevron opens and closes its row", async ({ page }) => {
    const files = page.getByRole("tree", { name: "Files" });
    const src = files.getByRole("treeitem", { name: "src" });
    await src.locator("[data-toggle]").click();
    await expect(src).toHaveAttribute("aria-expanded", "false");
    await expect(files.getByRole("treeitem")).toHaveText([
      "src",
      "static",
      "package.json",
    ]);
    await src.locator("[data-toggle]").click();
    await expect(src).toHaveAttribute("aria-expanded", "true");
  });

  test("clicking a row selects it", async ({ page }) => {
    const files = page.getByRole("tree", { name: "Files" });
    const app = files.getByRole("treeitem", { name: "app.html" });
    await app.click();
    await expect(app).toBeFocused();
    await expect(app).toHaveAttribute("aria-selected", "true");
    await expect(files.getByRole("treeitem", { selected: true })).toHaveCount(
      1,
    );
  });

  test("arrow keys move between rows, and open and close them", async ({
    page,
  }) => {
    const files = page.getByRole("tree", { name: "Files" });
    const row = (name: string) => files.getByRole("treeitem", { name });
    await row("src").click();
    await page.keyboard.press("ArrowDown");
    await expect(row("lib")).toBeFocused();
    await page.keyboard.press("ArrowRight");
    await expect(row("lib")).toHaveAttribute("aria-expanded", "true");
    await expect(row("lib")).toBeFocused();
    await page.keyboard.press("ArrowRight");
    await expect(row("button.svelte")).toBeFocused();
    await page.keyboard.press("ArrowLeft");
    await expect(row("lib")).toBeFocused();
    await page.keyboard.press("ArrowLeft");
    await expect(row("lib")).toHaveAttribute("aria-expanded", "false");
    await page.keyboard.press("End");
    await expect(row("package.json")).toBeFocused();
    await page.keyboard.press("Home");
    await expect(row("src")).toBeFocused();
  });

  test("the tree is one tab stop that returns to the row you left", async ({
    page,
  }) => {
    const files = page.getByRole("tree", { name: "Files" });
    await expect(files.locator('[tabindex="0"]')).toHaveText("src");
    await files.getByRole("treeitem", { name: "static" }).click();
    await expect(files.locator('[tabindex="0"]')).toHaveText("static");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Shift+Tab");
    await expect(files.getByRole("treeitem", { name: "static" })).toBeFocused();
  });

  test("an item under two parents opens in each place on its own", async ({
    page,
  }) => {
    const tree = page.getByRole("tree", { name: "Milestones" });
    const docs = tree.getByRole("treeitem", { name: "Write the docs" });
    await expect(docs).toHaveCount(2);
    await docs.nth(1).locator("[data-toggle]").click();
    await expect(docs.nth(0)).toHaveAttribute("aria-expanded", "false");
    await expect(docs.nth(1)).toHaveAttribute("aria-expanded", "true");
    await expect(
      page.getByText("Expanded: beta, launch, launch/docs"),
    ).toBeVisible();
  });
});
