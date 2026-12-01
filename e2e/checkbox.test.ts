import { expect, test, type Locator, type Page } from "@playwright/test";
import { contrast } from "./contrast.js";

test.describe.configure({ mode: "parallel" });

test.describe("Checkbox Component Tests", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/checkbox");
  });

  const remember = (page: Page) =>
    page.getByTestId("preview").getByRole("checkbox", { name: "Remember me" });
  const choose = (page: Page, setting: string, option: string) =>
    page
      .getByRole("radiogroup", { name: setting })
      .getByRole("radio", { name: option, exact: true })
      .click();
  const look = (locator: Locator) =>
    locator.evaluate((el) => {
      const mark = getComputedStyle(el, "::before");
      return `${getComputedStyle(el).backgroundColor} ${mark.backgroundColor} ${mark.maskImage}`;
    });

  test("clicking, Space and its label toggle a checkbox", async ({ page }) => {
    await remember(page).click();
    await expect(remember(page)).toBeChecked();
    await expect(page.getByText("Checked", { exact: true })).toBeVisible();
    await remember(page).focus();
    await page.keyboard.press("Space");
    await expect(remember(page)).not.toBeChecked();

    const toppings = page.getByRole("group", { name: "Toppings" });
    await toppings.getByText("Olives", { exact: true }).click();
    await expect(
      toppings.getByRole("checkbox", { name: "Olives" }),
    ).toBeChecked();
  });

  test("clicking an indeterminate checkbox checks it", async ({ page }) => {
    await page.getByRole("switch", { name: "Indeterminate" }).click();
    await expect(remember(page)).toBeChecked({ indeterminate: true });
    await expect(page.getByText("Mixed", { exact: true })).toBeVisible();
    await remember(page).click();
    await expect(remember(page)).toBeChecked();
    await expect(
      page.getByRole("switch", { name: "Indeterminate" }),
    ).not.toBeChecked();
  });

  test("a select-all checkbox is mixed until every option matches", async ({
    page,
  }) => {
    const all = page.getByRole("checkbox", { name: "All toppings" });
    const chosen = page.getByText(/^Chosen:|^No toppings$/);
    await expect(all).toBeChecked({ indeterminate: true });

    await all.click();
    await expect(all).toBeChecked();
    await expect(chosen).toHaveText(
      "Chosen: Cheese, Mushrooms, Olives, Peppers",
    );

    await all.click();
    await expect(all).not.toBeChecked();
    await expect(all).not.toBeChecked({ indeterminate: true });
    await expect(chosen).toHaveText("No toppings");

    for (const topping of ["Cheese", "Mushrooms", "Olives", "Peppers"]) {
      await page.getByRole("checkbox", { name: topping }).click();
    }
    await expect(all).toBeChecked();
  });

  test("a disabled checkbox can't be toggled", async ({ page }) => {
    await page.getByRole("switch", { name: "Disabled" }).click();
    await expect(remember(page)).toBeDisabled();
    await remember(page).click({ force: true });
    await expect(remember(page)).not.toBeChecked();
  });

  test("unchecked, checked and mixed look different in every color", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    const indeterminate = page.getByRole("switch", { name: "Indeterminate" });
    for (const color of [
      "primary",
      "secondary",
      "tertiary",
      "error",
      "plain",
      "inherit",
    ]) {
      await choose(page, "Color", color);
      const unchecked = await look(remember(page));
      await remember(page).click();
      await expect.poll(() => look(remember(page))).not.toBe(unchecked);
      const checked = await look(remember(page));
      expect(checked).not.toContain("rgba(0, 0, 0, 0)");
      await indeterminate.click();
      await expect.poll(() => look(remember(page))).not.toBe(checked);
      await remember(page).click();
    }
  });

  test("an unchecked checkbox's edge contrasts at least 3:1", async ({
    page,
  }) => {
    const colors = await remember(page).evaluate((el) => {
      let surface = el.parentElement!;
      while (getComputedStyle(surface).backgroundColor === "rgba(0, 0, 0, 0)")
        surface = surface.parentElement!;
      return {
        edge: getComputedStyle(el).boxShadow.match(
          /((?:rgb|color)\([^)]*\))[^,]*inset/,
        )![1],
        surface: getComputedStyle(surface).backgroundColor,
      };
    });
    expect(
      await contrast(page, colors.edge, colors.surface),
    ).toBeGreaterThanOrEqual(3);
  });

  test("a checkbox sits inside the shared row", async ({ page }) => {
    for (const [size, pixels] of Object.entries({
      xs: 14,
      sm: 18,
      md: 20,
      lg: 24,
      xl: 28,
    })) {
      await choose(page, "Size", size);
      await expect
        .poll(async () => {
          const box = (await remember(page).boundingBox())!;
          return [Math.round(box.height), Math.round(box.width)];
        })
        .toEqual([pixels, pixels]);
    }
  });

  test("a checkbox submits with its form, and required blocks submitting", async ({
    page,
  }) => {
    const signUp = page.getByRole("button", { name: "Sign up" });
    const submitted = page.getByText(/^Submitted:/);
    await signUp.click();
    await expect(submitted).toHaveCount(0);
    await page
      .getByRole("checkbox", { name: "I agree to the terms (required)" })
      .click();
    await signUp.click();
    await expect(submitted).toHaveText("Submitted: terms");
    await page
      .getByRole("checkbox", { name: "Send me the newsletter" })
      .click();
    await signUp.click();
    await expect(submitted).toHaveText("Submitted: newsletter, terms");
  });
});
