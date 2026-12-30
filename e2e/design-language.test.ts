import { expect, test } from "./fixtures.js";

test.describe("Design Language page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/design-language");
  });

  test("shows the README's principles", async ({ page }) => {
    const principles = page.getByRole("region", { name: "Principles" });
    for (const name of ["Svelte First", "Latest Tech, Polyfilled Back"]) {
      await expect(principles.getByText(name, { exact: true })).toBeVisible();
    }
    await expect(principles).not.toContainText("## ");
  });
});
