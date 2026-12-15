import {
  emulateSafeAreas,
  choose,
  expect,
  test,
  type Locator,
  type Page,
} from "./fixtures.js";

test.describe.configure({ mode: "parallel" });

test.describe("Floating Toolbar Component Tests", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/floating-toolbar");
  });

  const toolbar = (page: Page, name = "Edit") =>
    page.getByRole("toolbar", { name });
  const grip = (toolbar: Locator) =>
    toolbar.getByRole("button", { name: "Move toolbar" });
  const status = (page: Page) => page.getByText(/^Place: /);

  const gaps = (toolbar: Locator) =>
    toolbar.evaluate(async (el) => {
      await Promise.allSettled(el.getAnimations().map((a) => a.finished));
      const rect = el.getBoundingClientRect();
      const viewport = document.documentElement;
      return {
        left: Math.round(rect.left),
        top: Math.round(rect.top),
        right: Math.round(viewport.clientWidth - rect.right),
        bottom: Math.round(viewport.clientHeight - rect.bottom),
      };
    });

  const expectAt = async (
    toolbar: Locator,
    expected: Partial<Record<"left" | "top" | "right" | "bottom", number>>,
  ) => {
    await expect.poll(() => gaps(toolbar)).toMatchObject(expected);
  };

  const dragBy = async (page: Page, handle: Locator, x: number, y: number) => {
    const box = (await handle.boundingBox())!;
    const from = { x: box.x + box.width / 2, y: box.y + box.height / 2 };
    await page.mouse.move(from.x, from.y);
    await page.mouse.down();
    await page.mouse.move(from.x + x, from.y + y, { steps: 10 });
    await page.mouse.up();
  };

  test("starts at the bottom center, 16px inside the window", async ({
    page,
  }) => {
    const edit = toolbar(page);
    const { left, right } = await gaps(edit);
    expect(Math.abs(left - right)).toBeLessThanOrEqual(1);
    await expectAt(edit, { bottom: 16 });
    await expect(status(page)).toHaveText("Place: x 0.5, y 1");
  });

  test("dragging the grip snaps it to the nearest corner", async ({ page }) => {
    const edit = toolbar(page);
    const { left, top } = await gaps(edit);
    await dragBy(page, grip(edit), 100 - left, 100 - top);
    await expectAt(edit, { left: 16, top: 16 });
    await expect(status(page)).toHaveText("Place: x 0, y 0");
  });

  test("dragging anywhere but the grip leaves it in place", async ({
    page,
  }) => {
    const edit = toolbar(page);
    const before = await gaps(edit);
    await dragBy(page, edit.getByRole("button", { name: "Undo" }), -300, -300);
    await expectAt(edit, before);
    await expect(status(page)).toHaveText("Place: x 0.5, y 1");
  });

  test("arrow keys on the grip move it between corners and edges", async ({
    page,
  }) => {
    const edit = toolbar(page);
    await grip(edit).focus();
    await page.keyboard.press("ArrowLeft");
    await expectAt(edit, { left: 16, bottom: 16 });
    await page.keyboard.press("ArrowUp");
    await expect(status(page)).toHaveText("Place: x 0, y 0.5");
    await page.keyboard.press("ArrowUp");
    await expectAt(edit, { left: 16, top: 16 });
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("ArrowRight");
    await expectAt(edit, { right: 16, top: 16 });
  });

  test("keeps its corner when the window changes shape", async ({ page }) => {
    const edit = toolbar(page);
    await grip(edit).focus();
    await page.keyboard.press("ArrowRight");
    await expectAt(edit, { right: 16, bottom: 16 });
    await page.setViewportSize({ width: 600, height: 900 });
    await expectAt(edit, { right: 16, bottom: 16 });
  });

  const isColumn = (toolbar: Locator) =>
    toolbar.evaluate((el) => {
      const { width, height } = el.getBoundingClientRect();
      return height > width;
    });

  test("vertical stacks the controls in a column", async ({ page }) => {
    const edit = toolbar(page);
    await choose(page, "Orientation", "vertical");
    await expect(edit).toHaveAttribute("aria-orientation", "vertical");
    await expect.poll(() => isColumn(edit)).toBe(true);
    await expectAt(edit, { bottom: 16 });
  });

  test("auto is a column on the sides and a row in the middle", async ({
    page,
  }) => {
    const edit = toolbar(page);
    await choose(page, "Orientation", "auto");
    await expect(edit).toHaveAttribute("aria-orientation", "horizontal");
    await grip(edit).focus();
    await page.keyboard.press("ArrowLeft");
    await expect(edit).toHaveAttribute("aria-orientation", "vertical");
    await expect.poll(() => isColumn(edit)).toBe(true);
    await expectAt(edit, { left: 16, bottom: 16 });
    await expect(grip(edit)).toBeFocused();
    await page.keyboard.press("ArrowUp");
    await expect(edit).toHaveAttribute("aria-orientation", "vertical");
    await page.keyboard.press("ArrowUp");
    await page.keyboard.press("ArrowRight");
    await expect(edit).toHaveAttribute("aria-orientation", "horizontal");
    await expectAt(edit, { top: 16 });
  });

  test("snaps only to the snaps it's given", async ({ page }) => {
    const edit = toolbar(page);
    await choose(page, "Snaps", "corners");
    await dragBy(page, grip(edit), -50, 0);
    await expectAt(edit, { left: 16, bottom: 16 });
    await expect(status(page)).toHaveText("Place: x 0, y 1");
  });

  test("with snapping off, it stays where it's dropped", async ({ page }) => {
    const edit = toolbar(page);
    await choose(page, "Snaps", "none");
    const { left, top } = await gaps(edit);
    await dragBy(page, grip(edit), 300 - left, 200 - top);
    await expectAt(edit, { left: 300, top: 200 });
    await expect(status(page)).not.toHaveText("Place: x 0.5, y 1");
  });

  test("a column dropped at the top goes to the nearer side, not the far bottom", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1180, height: 820 });
    await page.getByRole("switch", { name: "Show the palette" }).check();
    const palette = toolbar(page, "Palette");
    await expect(palette).toHaveAttribute("aria-orientation", "vertical");
    const { left, top, right } = await gaps(palette);
    const middle = (left + (1180 - right)) / 2;
    await dragBy(page, grip(palette), 590 - middle, 16 - top);
    await expect(page.getByText(/^Kept place: x [01], y 0\.5$/)).toBeVisible();
  });

  test("the example keeps its place across a reload, below the header", async ({
    page,
  }) => {
    const show = (page: Page) =>
      page.getByRole("switch", { name: "Show the palette" });
    await show(page).check();
    const palette = toolbar(page, "Palette");
    await expectAt(palette, { right: 16 });
    await expect(palette).toHaveAttribute("aria-orientation", "vertical");
    await expect(
      palette.getByRole("radiogroup", { name: "Tool" }),
    ).toHaveAttribute("aria-orientation", "vertical");
    const { left, top } = await gaps(palette);
    await dragBy(page, grip(palette), 100 - left, 100 - top);
    await expectAt(palette, { left: 16 });
    await expect(page.getByText("Kept place: x 0, y 0.5")).toBeVisible();
    const kept = await gaps(palette);

    await page.reload();
    await expect(page.getByText("Kept place: x 0, y 0.5")).toBeVisible();
    await show(page).check();
    await expectAt(toolbar(page, "Palette"), kept);
  });
  test("keeps clear of the notch and the home indicator", async ({
    page,
    browserName,
  }) => {
    test.skip(browserName !== "chromium", "Only Chromium emulates safe areas");
    await emulateSafeAreas(page, { top: 59, right: 0, bottom: 34, left: 0 });
    const edit = toolbar(page);
    await expectAt(edit, { bottom: 16 + 34 });
    const { left, top } = await gaps(edit);
    await dragBy(page, grip(edit), 100 - left, 100 - top);
    await expectAt(edit, { left: 16, top: 16 + 59 });
  });
});
