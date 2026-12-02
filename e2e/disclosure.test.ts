import { expect, test, type Page } from "@playwright/test";

test.describe.configure({ mode: "parallel" });

test.describe("Disclosure Component Tests", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/disclosure");
  });

  const preview = (page: Page) => page.getByTestId("preview");
  const summary = (page: Page) =>
    preview(page).locator("summary", { hasText: "What's included?" });
  const details = (page: Page) =>
    preview(page).getByText("Unlimited projects", { exact: false });
  const accordion = (page: Page) => page.getByTestId("example").first();
  const choose = (page: Page, setting: string, value: string) =>
    page
      .getByRole("radiogroup", { name: setting })
      .getByRole("radio", { name: value, exact: true })
      .click();

  test("clicking the summary opens and closes the content", async ({
    page,
  }) => {
    await expect(details(page)).toBeHidden();
    await summary(page).click();
    await expect(details(page)).toBeVisible();
    await summary(page).click();
    await expect(details(page)).toBeHidden();
  });

  test("Enter and Space open and close the content", async ({ page }) => {
    await summary(page).focus();
    await page.keyboard.press("Enter");
    await expect(details(page)).toBeVisible();
    await page.keyboard.press("Space");
    await expect(details(page)).toBeHidden();
  });

  test("the summary stays put when the content opens", async ({ page }) => {
    const offset = () =>
      summary(page).evaluate(async (el) => {
        await document.fonts.ready;
        const preview = el.closest('[data-testid="preview"]')!;
        return el.getBoundingClientRect().y - preview.getBoundingClientRect().y;
      });
    const before = await offset();
    await summary(page).click();
    await expect(details(page)).toBeVisible();
    expect(await offset()).toBe(before);
  });

  test("disclosures with the same name open one at a time", async ({
    page,
  }) => {
    const answer = (text: string) => accordion(page).getByText(text);
    await accordion(page).getByText("Can I change plans later?").click();
    await expect(answer("Changes take effect")).toBeVisible();
    await accordion(page).getByText("Do you offer refunds?").click();
    await expect(answer("Within 30 days")).toBeVisible();
    await expect(answer("Changes take effect")).toBeHidden();
  });

  test("binding open expands and collapses them all", async ({ page }) => {
    const example = page.getByTestId("example").nth(1);
    const expand = example.getByRole("button", { name: "Expand all" });
    const collapse = example.getByRole("button", { name: "Collapse all" });
    const contents = example.locator("details p");
    await expect(collapse).toBeDisabled();
    await expand.click();
    for (const content of await contents.all()) {
      await expect(content).toBeVisible();
    }
    await expect(expand).toBeDisabled();
    await collapse.click();
    for (const content of await contents.all()) {
      await expect(content).toBeHidden();
    }
    await example.getByText("Configure", { exact: true }).click();
    await expect(expand).toBeEnabled();
    await expect(collapse).toBeEnabled();
  });

  test("the summary fills the shared row at each size", async ({ page }) => {
    for (const [size, height] of Object.entries({
      xs: 28,
      sm: 36,
      md: 44,
      lg: 52,
      xl: 60,
    })) {
      await choose(page, "Size", size);
      await expect
        .poll(async () =>
          Math.round((await summary(page).boundingBox())!.height),
        )
        .toBe(height);
    }
  });
});
