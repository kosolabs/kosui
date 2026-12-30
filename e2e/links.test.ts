import { choose, expect, test, type Locator, type Page } from "./fixtures.js";

test.describe.configure({ mode: "parallel" });

test.describe("Link Component Tests", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/links");
  });

  const preview = (page: Page) => page.getByTestId("preview");
  const link = (page: Page) =>
    preview(page).getByRole("link", { name: "Svelte docs" });
  const decoration = (locator: Locator) =>
    locator.evaluate((el) => getComputedStyle(el).textDecorationLine);

  test("renders a link to its href, never a button", async ({ page }) => {
    await expect(link(page)).toHaveAttribute(
      "href",
      "https://svelte.dev/docs/svelte",
    );
    await expect(preview(page).getByRole("button")).toHaveCount(0);
  });

  test("text links are underlined at rest", async ({ page }) => {
    expect(await decoration(link(page))).toBe("underline");
  });

  test("hover underline leaves links undecorated at rest", async ({ page }) => {
    await choose(page, "Underline", "hover");
    expect(await decoration(link(page))).toBe("none");
  });
});
