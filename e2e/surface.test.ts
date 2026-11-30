import { expect, test, type Page } from "@playwright/test";

test.describe.configure({ mode: "parallel" });

test.describe("Surface Component Tests", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/surface");
  });

  const surface = (page: Page) =>
    page
      .getByTestId("preview")
      .getByText("Content on a surface", { exact: true });
  const choose = (page: Page, setting: string, option: string) =>
    page
      .getByRole("radiogroup", { name: setting })
      .getByRole("radio", { name: option, exact: true })
      .click();
  const style = (page: Page, property: string) =>
    surface(page).evaluate(
      (el, property) => getComputedStyle(el).getPropertyValue(property),
      property,
    );

  test("attributes pass through to the surface", async ({ page }) => {
    await expect(
      page.getByRole("region", { name: "Weekly report" }),
    ).toBeVisible();
  });

  test("filled surfaces have a background and plain ones don't", async ({
    page,
  }) => {
    await choose(page, "Variant", "filled");
    await expect
      .poll(() => style(page, "background-color"))
      .not.toBe("rgba(0, 0, 0, 0)");
    await choose(page, "Variant", "plain");
    await expect
      .poll(() => style(page, "background-color"))
      .toBe("rgba(0, 0, 0, 0)");
  });

  test("plain surfaces fill with a neutral color and inherit ones don't", async ({
    page,
  }) => {
    for (const variant of ["filled", "tonal"]) {
      await choose(page, "Variant", variant);
      await choose(page, "Color", "plain");
      await expect
        .poll(() => style(page, "background-color"))
        .not.toBe("rgba(0, 0, 0, 0)");
      await choose(page, "Color", "inherit");
      await expect
        .poll(() => style(page, "background-color"))
        .toBe("rgba(0, 0, 0, 0)");
    }
  });

  test("outlined plain surfaces take the theme's outline color, not the text color", async ({
    page,
  }) => {
    await choose(page, "Variant", "outlined");
    await choose(page, "Color", "inherit");
    const inherit = await style(page, "box-shadow");
    await choose(page, "Color", "plain");
    await expect.poll(() => style(page, "box-shadow")).not.toBe(inherit);
  });

  test("shape sets the corners", async ({ page }) => {
    await choose(page, "Shape", "none");
    await expect.poll(() => style(page, "border-radius")).toBe("0px");
    await choose(page, "Shape", "full");
    await expect
      .poll(async () => parseFloat(await style(page, "border-radius")))
      .toBeGreaterThan(100);
  });
});
