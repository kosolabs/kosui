import { expect, test, type Locator, type Page } from "./fixtures.js";

test.describe.configure({ mode: "parallel" });

test.describe("Theme Generator Tests", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/theme-generator");
  });

  // Picking a color themes the docs layout, which outlives the route.
  test.afterEach(async ({ page }) => {
    await page.evaluate(() => localStorage.clear());
  });

  const panel = (page: Page, name: "Light" | "Dark") =>
    page.getByRole("region", { name, exact: true });
  const primary = (panel: Locator) =>
    panel.evaluate((el) =>
      getComputedStyle(el).getPropertyValue("--md-sys-color-primary"),
    );
  const css = (page: Page) =>
    page.getByRole("region", { name: "CSS" }).locator("pre");

  test("a source color themes the light and dark previews and the CSS", async ({
    page,
  }) => {
    const light = panel(page, "Light");
    const dark = panel(page, "Dark");
    const before = await primary(light);
    expect(before).not.toBe(await primary(dark));
    await expect(css(page)).toContainText(`--md-sys-color-primary: ${before};`);

    await page
      .getByRole("textbox", { name: "Source color", exact: true })
      .fill("#e91e63");
    await expect.poll(() => primary(light)).not.toBe(before);
    const after = await primary(light);
    await expect(css(page)).toContainText(`--md-sys-color-primary: ${after};`);
    await expect(light.getByRole("button", { name: "Create task" })).toHaveCSS(
      "background-color",
      after.replaceAll(" ", ", "),
    );
  });

  test("the whole site takes on the theme until it's reset", async ({
    page,
  }) => {
    const site = () =>
      page.evaluate(() =>
        getComputedStyle(document.documentElement).getPropertyValue(
          "--md-sys-color-primary",
        ),
      );
    await expect.poll(site).not.toBe("");
    const kosui = await site();
    const reset = page.getByRole("button", { name: "Reset to Kosui's colors" });
    await expect(reset).toBeDisabled();

    await page
      .getByRole("textbox", { name: "Source color", exact: true })
      .fill("#e91e63");
    const themed = await primary(panel(page, "Light"));
    await expect.poll(site).toBe(themed);

    await page.goto("/button");
    await page.reload();
    await expect.poll(site).toBe(themed);

    await page.goto("/theme-generator");
    await expect(
      page.getByRole("textbox", { name: "Source color", exact: true }),
    ).toHaveValue("#e91e63");
    await reset.click();
    await expect(reset).toBeDisabled();
    await expect.poll(site).toBe(kosui);
  });

  test("the color picker and the hex field stay in step", async ({ page }) => {
    const hex = page.getByRole("textbox", {
      name: "Source color",
      exact: true,
    });
    await page.getByLabel("Pick a source color").fill("#336699");
    await expect(hex).toHaveValue("#336699");
  });

  test("an unfinished hex color leaves the theme alone", async ({ page }) => {
    const light = panel(page, "Light");
    const before = await primary(light);
    await page
      .getByRole("textbox", { name: "Source color", exact: true })
      .fill("#e91e6");
    await page.waitForTimeout(100);
    expect(await primary(light)).toBe(before);
  });

  test("the CSS sets every color for :root and .dark", async ({ page }) => {
    const text = (await css(page).textContent())!;
    expect(text.startsWith(":root {")).toBe(true);
    expect(text).toContain("}\n\n.dark {");
    const roles = (block: string) =>
      [...block.matchAll(/--md-sys-color-([a-z-]+):/g)].map(([, role]) => role);
    const [root, dark] = text.split(".dark {");
    expect(roles(root).length).toBeGreaterThan(40);
    expect(roles(dark)).toEqual(roles(root));
  });

  test("is linked from the landing page", async ({ page }) => {
    await page.goto("/");
    await page
      .getByRole("link", { name: "theme generator", exact: true })
      .click();
    await expect(page).toHaveURL(/\/theme-generator$/);
  });
});
