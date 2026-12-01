import { expect, test, type Locator, type Page } from "@playwright/test";
import { contrast } from "./contrast.js";

test.describe.configure({ mode: "parallel" });

test.describe("Radio Group Component Tests", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/radio-group");
  });

  const delivery = (page: Page) =>
    page.getByTestId("preview").getByRole("radiogroup", { name: "Delivery" });
  const option = (page: Page, name: string) =>
    delivery(page).getByRole("radio", { name });
  const status = (page: Page) =>
    page.getByTestId("preview").getByText(/^Chosen:/);
  const choose = (page: Page, setting: string, value: string) =>
    page
      .getByRole("radiogroup", { name: setting })
      .getByRole("radio", { name: value, exact: true })
      .click();
  const ring = (locator: Locator) =>
    locator.evaluate(
      (el) =>
        getComputedStyle(el).boxShadow.match(
          /((?:rgb|color)\([^)]*\))[^,]*inset/,
        )![1],
    );
  const dot = (locator: Locator) =>
    locator.evaluate((el) => getComputedStyle(el, "::before").backgroundColor);

  test("clicking a radio or its label chooses it", async ({ page }) => {
    await expect(option(page, "Standard")).toBeChecked();
    await option(page, "Express").click();
    await expect(option(page, "Express")).toBeChecked();
    await expect(option(page, "Standard")).not.toBeChecked();
    await expect(status(page)).toHaveText("Chosen: Express");
    await delivery(page).getByText("Overnight", { exact: true }).click();
    await expect(status(page)).toHaveText("Chosen: Overnight");
  });

  test("the arrow keys choose the next radio", async ({ page }) => {
    await option(page, "Express").click();
    await option(page, "Express").focus();
    await page.keyboard.press("ArrowDown");
    await expect(option(page, "Overnight")).toBeFocused();
    await expect(status(page)).toHaveText("Chosen: Overnight");
    await page.keyboard.press("ArrowUp");
    await expect(status(page)).toHaveText("Chosen: Express");
  });

  test("a disabled group disables every radio", async ({ page }) => {
    await page.getByRole("switch", { name: "Disabled" }).click();
    for (const name of ["Standard", "Express", "Overnight"]) {
      await expect(option(page, name)).toBeDisabled();
    }
    await option(page, "Express").click({ force: true });
    await expect(status(page)).toHaveText("Chosen: Standard");
  });

  test("chosen and unchosen look different in every color", async ({
    page,
  }) => {
    for (const color of [
      "primary",
      "secondary",
      "tertiary",
      "error",
      "plain",
      "inherit",
    ]) {
      await choose(page, "Color", color);
      const [chosen, unchosen] = [
        option(page, "Standard"),
        option(page, "Express"),
      ];
      expect(await dot(chosen)).not.toBe("rgba(0, 0, 0, 0)");
      expect(await dot(unchosen)).toBe("rgba(0, 0, 0, 0)");
      if (color !== "error" && color !== "inherit") {
        expect(await ring(unchosen)).not.toBe(await ring(chosen));
      }
    }
  });

  test("an unchosen radio's ring contrasts at least 3:1", async ({ page }) => {
    const surface = await option(page, "Express").evaluate((el) => {
      let surface = el.parentElement!;
      while (getComputedStyle(surface).backgroundColor === "rgba(0, 0, 0, 0)")
        surface = surface.parentElement!;
      return getComputedStyle(surface).backgroundColor;
    });
    expect(
      await contrast(page, await ring(option(page, "Express")), surface),
    ).toBeGreaterThanOrEqual(3);
  });

  test("a radio sits inside the shared row", async ({ page }) => {
    for (const [size, pixels] of Object.entries({
      xs: 16,
      sm: 20,
      md: 22,
      lg: 26,
      xl: 30,
    })) {
      await choose(page, "Size", size);
      await expect
        .poll(async () => {
          const box = (await option(page, "Standard").boundingBox())!;
          return [Math.round(box.height), Math.round(box.width)];
        })
        .toEqual([pixels, pixels]);
    }
  });

  test("an explanation describes its radio", async ({ page }) => {
    await expect(
      page.getByRole("radiogroup", { name: "Plan" }).getByRole("radio", {
        name: "Pro",
      }),
    ).toHaveAccessibleDescription(
      "Unlimited projects and history, $8 a month.",
    );
  });

  test("a group submits with its form, and required blocks submitting", async ({
    page,
  }) => {
    const addToCart = page.getByRole("button", { name: "Add to cart" });
    const submitted = page.getByText(/^Submitted size=/);
    await addToCart.click();
    await expect(submitted).toHaveCount(0);
    // Firefox's validation bubble opens below Small and swallows clicks on Medium.
    await page
      .getByRole("radiogroup", { name: "Size (required)" })
      .getByRole("radio", { name: "Small" })
      .click();
    await addToCart.click();
    await expect(submitted).toHaveText("Submitted size=small");
  });
});
