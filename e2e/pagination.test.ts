import { expect, test, type Page } from "@playwright/test";

test.describe.configure({ mode: "parallel" });

test.describe("Pagination Component Tests", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/pagination");
  });

  const pagination = (page: Page) =>
    page.getByTestId("preview").getByRole("navigation", { name: "Pagination" });
  const status = (page: Page) =>
    page.getByTestId("preview").getByText(/^Page \d+ of \d+$/);
  const recipes = (page: Page) =>
    page.getByRole("navigation", { name: "Recipe pages" });
  const choose = (page: Page, setting: string, option: string) =>
    page
      .getByRole("radiogroup", { name: setting })
      .getByRole("radio", { name: option, exact: true })
      .click();
  const labels = (nav: ReturnType<typeof pagination>) =>
    nav
      .getByRole("listitem")
      .evaluateAll((items) =>
        items.map(
          (item) =>
            item.firstElementChild?.getAttribute("aria-label") ??
            item.textContent,
        ),
      );

  test("starts on the first page with previous disabled", async ({ page }) => {
    const nav = pagination(page);
    await expect(
      nav.getByRole("button", { name: "Page 1", exact: true }),
    ).toHaveAttribute("aria-current", "page");
    await expect(
      nav.getByRole("button", { name: "Previous page" }),
    ).toBeDisabled();
    await expect(status(page)).toHaveText("Page 1 of 10");
  });

  test("choosing a page makes it current", async ({ page }) => {
    const nav = pagination(page);
    await nav.getByRole("button", { name: "Page 3", exact: true }).click();
    await expect(
      nav.getByRole("button", { name: "Page 3", exact: true }),
    ).toHaveAttribute("aria-current", "page");
    await expect(
      nav.getByRole("button", { name: "Page 1", exact: true }),
    ).not.toHaveAttribute("aria-current");
    await expect(status(page)).toHaveText("Page 3 of 10");
  });

  test("next and previous move one page, by keyboard too", async ({ page }) => {
    const nav = pagination(page);
    await nav.getByRole("button", { name: "Next page" }).focus();
    await page.keyboard.press("Enter");
    await expect(status(page)).toHaveText("Page 2 of 10");
    await nav.getByRole("button", { name: "Previous page" }).focus();
    await page.keyboard.press("Space");
    await expect(status(page)).toHaveText("Page 1 of 10");
  });

  test("next is disabled on the last page", async ({ page }) => {
    const nav = pagination(page);
    await nav.getByRole("button", { name: "Page 10", exact: true }).click();
    await expect(nav.getByRole("button", { name: "Next page" })).toBeDisabled();
    await expect(
      nav.getByRole("button", { name: "Previous page" }),
    ).toBeEnabled();
  });

  test("many pages collapse around the current one", async ({ page }) => {
    await choose(page, "Pages", "50");
    const nav = pagination(page);
    await expect
      .poll(() => labels(nav))
      .toEqual([
        "Previous page",
        "Page 1",
        "Page 2",
        "Page 3",
        "…",
        "Page 50",
        "Next page",
      ]);

    await nav.getByRole("button", { name: "Page 3", exact: true }).click();
    await nav.getByRole("button", { name: "Next page" }).click();
    await expect
      .poll(() => labels(nav))
      .toEqual([
        "Previous page",
        "Page 1",
        "…",
        "Page 4",
        "…",
        "Page 50",
        "Next page",
      ]);
  });

  test("pages fit on one line on a phone", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    for (const nav of [pagination(page), recipes(page)]) {
      await expect
        .poll(() =>
          nav
            .getByRole("listitem")
            .evaluateAll(
              (items) =>
                new Set(items.map((item) => item.getBoundingClientRect().top))
                  .size,
            ),
        )
        .toBe(1);
    }
  });

  test("changing the number of pages starts over on page 1", async ({
    page,
  }) => {
    await pagination(page)
      .getByRole("button", { name: "Page 3", exact: true })
      .click();
    await choose(page, "Pages", "5");
    await expect(status(page)).toHaveText("Page 1 of 5");
  });

  test("with href, pages are links to their URLs", async ({ page }) => {
    const nav = recipes(page);
    await expect(
      nav.getByRole("link", { name: "Page 2", exact: true }),
    ).toHaveAttribute("href", "?recipes=2");
    await expect(
      nav.getByRole("link", { name: "Page 1", exact: true }),
    ).toHaveAttribute("aria-current", "page");
  });

  test("with href, previous is a disabled link on the first page", async ({
    page,
  }) => {
    const previous = recipes(page).getByRole("link", { name: "Previous page" });
    await expect(previous).toHaveAttribute("aria-disabled", "true");
    await expect(previous).not.toHaveAttribute("href");
  });

  test("following a link changes the page", async ({ page }) => {
    const nav = recipes(page);
    await nav.getByRole("link", { name: "Next page" }).click();
    await expect(page).toHaveURL(/\?recipes=2$/);
    await expect(
      nav.getByRole("link", { name: "Page 2", exact: true }),
    ).toHaveAttribute("aria-current", "page");
    await expect(page.getByText("Recipe 5", { exact: true })).toBeVisible();

    await page.goBack();
    await expect(
      nav.getByRole("link", { name: "Page 1", exact: true }),
    ).toHaveAttribute("aria-current", "page");
  });
});
