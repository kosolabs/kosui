import { expect, test, type Locator, type Page } from "./fixtures.js";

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

  test.describe("Moving", () => {
    const levelOf = (tree: Locator, name: string) =>
      tree.getByRole("treeitem", { name }).getAttribute("aria-level");

    /**
     * Drags a row to a point in another, as a fraction of its height, holding
     * Alt for the end of the drag if asked.
     */
    async function drag(
      page: Page,
      from: Locator,
      to: Locator,
      y: number,
      { alt = false } = {},
    ) {
      await to.scrollIntoViewIfNeeded();
      const source = (await from.boundingBox())!;
      const target = (await to.boundingBox())!;
      const x = target.x + 40;
      await page.mouse.move(source.x + 40, source.y + source.height / 2);
      await page.mouse.down();
      await page.mouse.move(x, target.y + target.height * y - 2, { steps: 8 });
      if (alt) await page.keyboard.down("Alt");
      await page.mouse.move(x, target.y + target.height * y);
      await page.mouse.up();
      if (alt) await page.keyboard.up("Alt");
    }

    test("alt and the arrows move the focused row and announce it", async ({
      page,
    }) => {
      const files = page.getByRole("tree", { name: "Files" });
      const app = files.getByRole("treeitem", { name: "app.html" });
      await app.click();
      await page.keyboard.press("Alt+ArrowUp");
      await expect(files.getByRole("treeitem")).toHaveText([
        "src",
        "app.html",
        "lib",
        "static",
        "package.json",
      ]);
      await expect(app).toBeFocused();
      await expect(
        page.getByRole("status").filter({ hasText: "app.html" }),
      ).toHaveText("app.html moved to position 1 of 2, level 2");
      await page.keyboard.press("Alt+ArrowLeft");
      await expect(app).toHaveAttribute("aria-level", "1");
      await expect(files.getByRole("treeitem")).toHaveText([
        "src",
        "lib",
        "app.html",
        "static",
        "package.json",
      ]);
    });

    test("alt and right arrow moves a row into the one above and opens it", async ({
      page,
    }) => {
      const files = page.getByRole("tree", { name: "Files" });
      const pkg = files.getByRole("treeitem", { name: "package.json" });
      await pkg.click();
      await page.keyboard.press("Alt+ArrowRight");
      await expect(pkg).toHaveAttribute("aria-level", "2");
      await expect(
        files.getByRole("treeitem", { name: "static" }),
      ).toHaveAttribute("aria-expanded", "true");
      await expect(pkg).toBeFocused();
    });

    test("dropping on the middle of a row moves a row into it", async ({
      page,
    }) => {
      const files = page.getByRole("tree", { name: "Files" });
      const pkg = files.getByRole("treeitem", { name: "package.json" });
      const lib = files.getByRole("treeitem", { name: "lib" });
      await drag(page, pkg, lib, 0.5);
      await expect(pkg).toHaveAttribute("aria-level", "3");
      await expect(lib).toHaveAttribute("aria-expanded", "true");
      await expect(files.getByRole("treeitem")).toHaveText([
        "src",
        "lib",
        "package.json",
        "button.svelte",
        "index.ts",
        "app.html",
        "static",
      ]);
    });

    test("dropping on the top edge of a row moves a row above it", async ({
      page,
    }) => {
      const files = page.getByRole("tree", { name: "Files" });
      const statik = files.getByRole("treeitem", { name: "static" });
      await drag(
        page,
        statik,
        files.getByRole("treeitem", { name: "src" }),
        0.1,
      );
      await expect(files.getByRole("treeitem")).toHaveText([
        "static",
        "src",
        "lib",
        "app.html",
        "package.json",
      ]);
    });

    test("a row can't be dropped inside itself", async ({ page }) => {
      const files = page.getByRole("tree", { name: "Files" });
      await drag(
        page,
        files.getByRole("treeitem", { name: "src" }),
        files.getByRole("treeitem", { name: "lib" }),
        0.5,
      );
      await expect(files.getByRole("treeitem")).toHaveText([
        "src",
        "lib",
        "app.html",
        "static",
        "package.json",
      ]);
      expect(await levelOf(files, "src")).toBe("1");
    });

    test("canDrop keeps rows out of files", async ({ page }) => {
      const files = page.getByRole("tree", { name: "Files" });
      const pkg = files.getByRole("treeitem", { name: "package.json" });
      await drag(
        page,
        pkg,
        files.getByRole("treeitem", { name: "app.html" }),
        0.5,
      );
      await expect(pkg).toHaveAttribute("aria-level", "2");
      await expect(
        files.getByRole("treeitem", { name: "app.html" }),
      ).not.toHaveAttribute("aria-expanded");
    });

    test("alt-dragging adds an item under another parent", async ({ page }) => {
      const tree = page.getByRole("tree", { name: "Milestones" });
      await drag(
        page,
        tree.getByRole("treeitem", { name: "Send invites" }),
        tree.getByRole("treeitem", { name: "Launch" }),
        0.5,
        { alt: true },
      );
      await expect(
        tree.getByRole("treeitem", { name: "Send invites" }),
      ).toHaveCount(2);
      await expect(tree.getByRole("treeitem")).toHaveText([
        "Beta",
        "Write the docs",
        "Send invites",
        "Launch",
        "Send invites",
        "Write the docs",
        "Publish the blog post",
      ]);
    });
  });
});
