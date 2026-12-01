import { expect, test, type Locator, type Page } from "@playwright/test";

test.describe.configure({ mode: "parallel" });

test.describe("Tabs Component Tests", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/tabs");
  });

  const project = (page: Page) =>
    page.getByTestId("preview").getByRole("tablist", { name: "Project" });
  const tab = (page: Page, name: string) =>
    project(page).getByRole("tab", { name });
  const panel = (page: Page) =>
    page.getByTestId("preview").getByRole("tabpanel");
  const choose = (page: Page, setting: string, value: string) =>
    page
      .getByRole("radiogroup", { name: setting })
      .getByRole("radio", { name: value, exact: true })
      .click();
  const indicatorHeight = (locator: Locator) =>
    locator.evaluate(
      (el) => getComputedStyle(el.firstElementChild!, "::after").height,
    );

  test("a tab shows its panel, named by the tab", async ({ page }) => {
    await expect(tab(page, "Overview")).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await expect(panel(page)).toHaveAccessibleName("Overview");
    await expect(panel(page)).toHaveText("What the project is for.");
    await tab(page, "Activity").click();
    await expect(tab(page, "Activity")).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await expect(tab(page, "Overview")).toHaveAttribute(
      "aria-selected",
      "false",
    );
    await expect(panel(page)).toHaveAccessibleName("Activity");
    await expect(panel(page)).toHaveText("What changed this week.");
  });

  test("arrow keys, Home and End choose tabs", async ({ page }) => {
    await tab(page, "Overview").focus();
    await page.keyboard.press("ArrowRight");
    await expect(tab(page, "Activity")).toBeFocused();
    await expect(panel(page)).toHaveAccessibleName("Activity");
    await page.keyboard.press("End");
    await expect(panel(page)).toHaveAccessibleName("Settings");
    await page.keyboard.press("ArrowRight");
    await expect(panel(page)).toHaveAccessibleName("Overview");
    await page.keyboard.press("ArrowLeft");
    await expect(panel(page)).toHaveAccessibleName("Settings");
    await page.keyboard.press("Home");
    await expect(tab(page, "Overview")).toBeFocused();
    await expect(panel(page)).toHaveAccessibleName("Overview");
  });

  test("Tab moves from the chosen tab into its panel", async ({ page }) => {
    await tab(page, "Activity").click();
    await page.keyboard.press("Tab");
    await expect(panel(page)).toBeFocused();
    await page.keyboard.press("Shift+Tab");
    await expect(tab(page, "Activity")).toBeFocused();
  });

  test("the arrow keys skip a disabled tab", async ({ page }) => {
    await tab(page, "Activity").evaluate((el) =>
      el.setAttribute("disabled", ""),
    );
    await tab(page, "Overview").focus();
    await page.keyboard.press("ArrowRight");
    await expect(tab(page, "Settings")).toBeFocused();
    await expect(panel(page)).toHaveAccessibleName("Settings");
  });

  test("only the chosen tab has an indicator, thicker for primary tabs", async ({
    page,
  }) => {
    for (const [level, height] of Object.entries({
      primary: "3px",
      secondary: "2px",
    })) {
      await choose(page, "Level", level);
      await expect
        .poll(() => indicatorHeight(tab(page, "Overview")))
        .toBe(height);
      expect(await indicatorHeight(tab(page, "Activity"))).toBe("auto");
    }
  });

  test("tabs fill the shared row at each size", async ({ page }) => {
    for (const [size, height] of Object.entries({
      xs: 28,
      sm: 36,
      md: 44,
      lg: 52,
      xl: 60,
    })) {
      await choose(page, "Size", size);
      await expect
        .poll(async () =>
          Math.round((await tab(page, "Overview").boundingBox())!.height),
        )
        .toBe(height);
    }
  });

  test("choosing a tab out of view scrolls it into view", async ({ page }) => {
    const topics = page.getByRole("tablist", { name: "Topics" });
    const last = topics.getByRole("tab", { name: "Entertainment" });
    await expect(last).not.toBeInViewport();
    await topics.getByRole("tab", { name: "Top stories" }).focus();
    await page.keyboard.press("End");
    await expect(last).toBeInViewport();
    await expect(
      page.getByRole("tabpanel", { name: "Entertainment" }),
    ).toBeVisible();
  });
});
