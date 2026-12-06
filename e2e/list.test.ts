import { expect, test } from "./fixtures.js";

test.describe.configure({ mode: "parallel" });

test.describe("List Component Tests", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/list");
  });

  test("a list is a list of items, even without bullets", async ({ page }) => {
    const files = page.getByRole("list", { name: "Files" });
    await expect(files.getByRole("listitem")).toHaveCount(3);
  });

  test("a row with href is a link named by its headline and supporting text", async ({
    page,
  }) => {
    const files = page.getByRole("list", { name: "Files" });
    await expect(
      files.getByRole("link", { name: "Budget Edited today" }),
    ).toBeVisible();
    await page.getByRole("switch", { name: "Links" }).click();
    await expect(files.getByRole("link")).toHaveCount(0);
    await expect(files.getByText("Budget")).toBeVisible();
  });

  test("trailing buttons sit outside the link and come after it in tab order", async ({
    page,
  }) => {
    const pieces = page.getByRole("list", { name: "Pieces" });
    const link = pieces.getByRole("link", { name: /^Clair de lune/ });
    await expect(link.getByRole("button")).toHaveCount(0);
    await link.focus();
    await page.keyboard.press("Tab");
    await expect(
      pieces.getByRole("button", { name: "Rename Clair de lune" }),
    ).toBeFocused();
    await pieces.getByRole("button", { name: "Delete Clair de lune" }).click();
    await expect(pieces.getByRole("listitem")).toHaveCount(2);
  });

  test("rows are at least 56 pixels tall", async ({ page }) => {
    const row = page
      .getByRole("list", { name: "Members" })
      .getByRole("listitem")
      .first();
    expect((await row.boundingBox())!.height).toBeGreaterThanOrEqual(56);
  });

  test("a control in a row is named by the row's headline", async ({
    page,
  }) => {
    const wifi = page
      .getByRole("list", { name: "Settings" })
      .getByRole("switch", { name: "Wi-Fi" });
    await expect(wifi).toBeChecked();
    await wifi.click();
    await expect(wifi).not.toBeChecked();
  });
});
