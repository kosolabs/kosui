import { expect, test, type Locator, type Page } from "@playwright/test";

test.describe.configure({ mode: "parallel" });

test.describe("Select Component Tests", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/select");
  });

  const playground = (page: Page) =>
    page.getByTestId("preview").getByRole("combobox", { name: "Priority" });
  const priority = (page: Page) =>
    page.getByRole("main").getByRole("combobox", { name: "Priority" }).nth(1);
  const zone = (page: Page) =>
    page.getByRole("combobox", { name: "Time zone" });
  const choose = (page: Page, setting: string, option: string) =>
    page
      .getByRole("radiogroup", { name: setting })
      .getByRole("radio", { name: option, exact: true })
      .click();
  const outline = (select: Locator) =>
    select.evaluate((el) => {
      const style = getComputedStyle(el);
      return `${style.outlineStyle} ${style.outlineWidth} ${style.outlineColor}`;
    });

  test("a label names the select and a hint describes it", async ({ page }) => {
    await expect(priority(page)).toHaveAccessibleDescription(
      "High priority tasks go to the top of everyone's list.",
    );
    await expect(zone(page)).toBeVisible();
  });

  test("value binds both ways", async ({ page }) => {
    await expect(zone(page)).toHaveValue("America/Los_Angeles");
    await expect(page.getByText("standup is at 9:00 AM")).toBeVisible();
    await zone(page).selectOption("Tokyo");
    await expect(page.getByText("standup is at 2:00 AM")).toBeVisible();
  });

  test("the keyboard picks an option from the open list", async ({
    page,
    browserName,
  }) => {
    test.skip(
      browserName === "firefox",
      "Firefox opens an OS list that Playwright can't reach",
    );
    await playground(page).focus();
    await page.keyboard.press("Space");
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("Enter");
    await expect(
      page.getByText("Priority is high.", { exact: true }),
    ).toBeVisible();
    await expect(playground(page)).toBeFocused();
  });

  test("a select fills the shared row at each size", async ({ page }) => {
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
          Math.round((await playground(page).boundingBox())!.height),
        )
        .toBe(height);
    }
  });

  test("keyboard focus draws a 2-pixel outline", async ({ page }) => {
    const resting = await outline(playground(page));
    await playground(page).focus();
    await page.keyboard.press("Shift+Tab");
    await page.keyboard.press("Tab");
    await expect(playground(page)).toBeFocused();
    await expect.poll(() => outline(playground(page))).toMatch(/^solid 2px /);
    expect(await outline(playground(page))).not.toBe(resting);
  });

  test("a required select shows the error color after an empty submit", async ({
    page,
  }) => {
    const error = await page
      .getByTestId("preview")
      .evaluate(() =>
        getComputedStyle(document.documentElement).getPropertyValue(
          "--md-sys-color-error",
        ),
      );
    const errorColor = await page.evaluate((color) => {
      const probe = document.createElement("div");
      probe.style.color = color;
      document.body.append(probe);
      const resolved = getComputedStyle(probe).color;
      probe.remove();
      return resolved;
    }, error);
    expect(await outline(priority(page))).not.toContain(errorColor);
    await page.getByRole("button", { name: "File task" }).click();
    await expect.poll(() => outline(priority(page))).toContain(errorColor);
    await expect(
      page.getByText("Not filed yet.", { exact: true }),
    ).toBeVisible();
    await priority(page).selectOption("Low");
    await page.getByRole("button", { name: "File task" }).click();
    await expect(
      page.getByText("Filed a low priority task.", { exact: true }),
    ).toBeVisible();
  });

  test("a disabled select can't be changed", async ({ page }) => {
    await page.getByRole("switch", { name: "Disabled" }).click();
    await expect(playground(page)).toBeDisabled();
  });
});
