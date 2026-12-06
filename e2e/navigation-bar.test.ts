import { expect, test, type Locator } from "./fixtures.js";

test.describe.configure({ mode: "parallel" });

test.describe("Navigation Bar Component Tests", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/navigation-bar");
  });

  const box = async (locator: Locator) => (await locator.boundingBox())!;

  test("the current destination is marked for assistive technology", async ({
    page,
  }) => {
    const nav = page.getByRole("navigation", { name: "Main" });
    const home = nav.getByRole("link", { name: "Home" });
    const calendar = nav.getByRole("link", { name: "Calendar" });
    await expect(home).toHaveAttribute("aria-current", "page");
    await calendar.click();
    await expect(calendar).toHaveAttribute("aria-current", "page");
    await expect(nav.locator("[aria-current]")).toHaveCount(1);
    await expect(
      page.getByText("Calendar", { exact: true }).first(),
    ).toBeVisible();
  });

  test("a bar shares its width between destinations", async ({ page }) => {
    const nav = page.getByRole("navigation", { name: "Main" });
    expect(Math.round((await box(nav)).height)).toBe(80);
    const links = await nav.getByRole("link").all();
    const boxes = await Promise.all(links.map(box));
    const widths = boxes.map((b) => b.width);
    expect(Math.max(...widths) - Math.min(...widths)).toBeLessThanOrEqual(1);
    expect(new Set(boxes.map((b) => Math.round(b.y))).size).toBe(1);
  });

  test("a rail stacks its destinations", async ({ page }) => {
    await page
      .getByRole("radiogroup", { name: "Orientation" })
      .getByRole("radio", { name: "vertical" })
      .click();
    const nav = page.getByRole("navigation", { name: "Main" });
    await expect.poll(async () => Math.round((await box(nav)).width)).toBe(80);
    const boxes = await Promise.all(
      (await nav.getByRole("link").all()).map(box),
    );
    expect(new Set(boxes.map((b) => Math.round(b.x + b.width / 2))).size).toBe(
      1,
    );
    for (let i = 1; i < boxes.length; i++) {
      expect(boxes[i].y).toBeGreaterThan(boxes[i - 1].y);
    }
  });

  test("a badge is part of the link's name", async ({ page }) => {
    const nav = page.getByRole("navigation", { name: "Main" });
    await expect(nav.getByRole("link", { name: "3 Inbox" })).toBeVisible();
    await page.getByRole("switch", { name: "Badges" }).click();
    await expect(
      nav.getByRole("link", { name: "Inbox", exact: true }),
    ).toBeVisible();
  });

  test("the responsive example is a rail on wide screens and a bar on narrow ones", async ({
    page,
  }) => {
    const nav = page.getByRole("navigation", { name: "Mail" });
    const compose = nav.getByRole("button", { name: "Compose" });
    await expect(compose).toBeVisible();
    expect(Math.round((await box(nav)).width)).toBe(80);

    await page.setViewportSize({ width: 600, height: 900 });
    await expect(compose).toHaveCount(0);
    await expect.poll(async () => Math.round((await box(nav)).height)).toBe(80);
    const inbox = nav.getByRole("link", { name: "Inbox" });
    await expect(inbox).toHaveAttribute("aria-current", "page");
  });
});
