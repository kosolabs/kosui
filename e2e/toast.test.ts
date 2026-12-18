import { choose, expect, test, type Page } from "./fixtures.js";

test.describe.configure({ mode: "parallel" });

test.describe("Toast Component Tests", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/toast");
  });

  const region = (page: Page) =>
    page.getByRole("region", { name: "Notifications" });
  const archive = (page: Page) =>
    page.getByRole("button", { name: "Archive", exact: true });
  const result = (page: Page) =>
    page.getByTestId("preview").locator("[aria-live]");
  const visible = (page: Page, text: string) =>
    region(page).locator('[aria-hidden="true"]', { hasText: text });

  test("announces the message without taking focus", async ({ page }) => {
    await expect(region(page).getByRole("status")).toHaveText("");
    await archive(page).focus();
    await page.keyboard.press("Enter");
    await expect(region(page).getByRole("status")).toHaveText(
      "Message archived",
    );
    await expect(visible(page, "Message archived")).toBeVisible();
    await expect(archive(page)).toBeFocused();
  });

  test("resolves true when someone takes the action", async ({ page }) => {
    await archive(page).click();
    await region(page).getByRole("button", { name: "Undo" }).click();
    await expect(result(page)).toHaveText("Undone");
    await expect(region(page).getByRole("button")).toHaveCount(0);
    await expect(region(page).getByRole("status")).toHaveText("");
  });

  test("resolves false when dismissed, with the button or Escape", async ({
    page,
  }) => {
    await archive(page).click();
    await region(page).getByRole("button", { name: "Dismiss" }).click();
    await expect(result(page)).toHaveText("Dismissed");

    await page.getByRole("switch", { name: "Action" }).click();
    await archive(page).click();
    await expect(
      region(page).getByRole("button", { name: "Undo" }),
    ).toHaveCount(0);
    await region(page).getByRole("button", { name: "Dismiss" }).focus();
    await page.keyboard.press("Escape");
    await expect(region(page).getByRole("button")).toHaveCount(0);
  });

  test("times out, but not while the pointer is over it", async ({ page }) => {
    await choose(page, "Duration", "short");
    await archive(page).click();
    const toast = visible(page, "Message archived");
    await toast.hover();
    await page.waitForTimeout(3500);
    await expect(toast).toBeVisible();
    await page.mouse.move(0, 0);
    await expect(toast).toBeHidden({ timeout: 5000 });
    await expect(result(page)).toHaveText("Dismissed");
  });

  test("shows one at a time, in order", async ({ page }) => {
    await choose(page, "Duration", "forever");
    await archive(page).click();
    await archive(page).click();
    const dismiss = region(page).getByRole("button", { name: "Dismiss" });
    await expect(dismiss).toHaveCount(1);
    await dismiss.click();
    await expect(dismiss).toHaveCount(1);
    await dismiss.click();
    await expect(dismiss).toHaveCount(0);
  });

  test("Tab reaches the toast from the control that showed it, and focus returns when it closes", async ({
    page,
  }) => {
    await archive(page).focus();
    await page.keyboard.press("Enter");
    await page.keyboard.press("Tab");
    await expect(
      region(page).getByRole("button", { name: "Undo" }),
    ).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(result(page)).toHaveText("Undone");
    await expect(archive(page)).toBeFocused();

    await page.keyboard.press("Enter");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Escape");
    await expect(region(page).getByRole("button")).toHaveCount(0);
    await expect(archive(page)).toBeFocused();
  });

  test("withdraws toasts when their signal aborts, showing or waiting", async ({
    page,
  }) => {
    const share = page.getByRole("button", { name: "Share as Sam" });
    await share.click();
    await share.click();
    await expect(visible(page, "Sam shared Roadmap.pdf")).toBeVisible();
    await page.getByRole("button", { name: "Stop sharing" }).click();
    await expect(region(page).getByRole("button")).toHaveCount(0);
    await expect(region(page).getByRole("status")).toHaveText("");
    await expect(page.locator("p[aria-live]", { hasText: /Sam/ })).toHaveText(
      "Sam stopped sharing Roadmap.pdf",
    );
  });

  test("focus goes back when a toast is withdrawn from under it", async ({
    page,
  }) => {
    const share = page.getByRole("button", { name: "Share as Sam" });
    await share.focus();
    await page.keyboard.press("Enter");
    await page.keyboard.press("Tab");
    await expect(
      region(page).getByRole("button", { name: "Open" }),
    ).toBeFocused();
    await page
      .getByRole("button", { name: "Stop sharing" })
      .dispatchEvent("click");
    await expect(region(page).getByRole("button")).toHaveCount(0);
    await expect(share).toBeFocused();
  });

  test("a toast shown from a dialog appears in it, and its action works", async ({
    page,
  }) => {
    const status = page.locator("p[aria-live]", { hasText: /invited/i });
    await page.getByRole("button", { name: "Invite people" }).click();
    const dialog = page.getByRole("dialog", { name: "Invite people" });
    await dialog
      .getByRole("textbox", { name: "Email" })
      .fill("sam@example.com");
    await dialog.getByRole("button", { name: "Invite", exact: true }).click();
    await expect(status).toHaveText("Invited sam@example.com");
    const inDialog = dialog.getByRole("region", { name: "Notifications" });
    await expect(inDialog.getByRole("status")).toHaveText(
      "Invited sam@example.com",
    );
    await inDialog.getByRole("button", { name: "Undo" }).click();
    await expect(status).toHaveText("No one invited yet");
    await expect(dialog).toBeVisible();

    await dialog.getByRole("button", { name: "Done" }).click();
    await expect(dialog).toBeHidden();
    await archive(page).click();
    await region(page).getByRole("button", { name: "Undo" }).click();
    await expect(result(page)).toHaveText("Undone");
  });

  test("the undo example puts the file back where it was", async ({ page }) => {
    const files = page.getByRole("list", { name: "Files" });
    await files.getByRole("button", { name: "Delete Roadmap.pdf" }).click();
    await expect(files.getByRole("listitem")).toHaveCount(2);
    await expect(region(page).getByRole("status")).toHaveText(
      "Deleted Roadmap.pdf",
    );
    await region(page).getByRole("button", { name: "Undo" }).click();
    await expect(files.getByRole("listitem")).toHaveText([
      "Budget.xlsx",
      "Roadmap.pdf",
      "Team photo.jpg",
    ]);
  });
});
