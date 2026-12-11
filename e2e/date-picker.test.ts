import { expect, test } from "./fixtures.js";

test.describe.configure({ mode: "parallel" });

test.describe("Date Picker Tests", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/date-picker");
  });

  test("the value is an ISO string for each type", async ({ page }) => {
    const preview = page.getByTestId("preview");
    const status = preview.getByText(/^Value: /);
    await expect(status).toHaveText("Value: empty");
    await preview.getByLabel("Date", { exact: true }).fill("2026-12-06");
    await expect(status).toHaveText('Value: "2026-12-06"');

    await page
      .getByRole("radiogroup", { name: "Type" })
      .getByRole("radio", { name: "time", exact: true })
      .click();
    await preview.getByLabel("Time").fill("09:30");
    await expect(status).toHaveText('Value: "09:30"');
  });

  test("a date field lines up with a text field of the same size", async ({
    page,
  }) => {
    const date = page
      .getByTestId("preview")
      .getByLabel("Date", { exact: true });
    for (const [size, height] of [
      ["xs", 32],
      ["md", 48],
      ["xl", 64],
    ] as const) {
      await page
        .getByRole("radiogroup", { name: "Size" })
        .getByRole("radio", { name: size, exact: true })
        .click();
      await expect
        .poll(async () => Math.round((await date.boundingBox())!.height))
        .toBe(height);
    }
  });

  test("the form field won't book a date before today", async ({ page }) => {
    const field = page.getByLabel("Delivery date");
    await field.fill("2000-01-01");
    await page.getByRole("button", { name: "Book" }).click();
    await expect(
      page.locator("[aria-live]", { hasText: "Nothing booked yet." }),
    ).toBeVisible();
    expect(
      await field.evaluate(
        (el: HTMLInputElement) => el.validity.rangeUnderflow,
      ),
    ).toBe(true);

    await field.fill("2099-01-07");
    await page.getByRole("button", { name: "Book" }).click();
    await expect(
      page.locator("[aria-live]", {
        hasText: /^Booked for Wednesday, January 7/,
      }),
    ).toBeVisible();
  });

  test("the range's check-out can't come before its check-in", async ({
    page,
  }) => {
    const checkIn = page.getByLabel("Check-in");
    const checkOut = page.getByLabel("Check-out");
    await expect(
      page.locator("[aria-live]", { hasText: "Choose your dates." }),
    ).toBeVisible();
    await checkIn.fill("2026-12-30");
    await expect(checkOut).toHaveAttribute("min", "2026-12-31");
    await checkOut.fill("2027-01-02");
    await expect(
      page.locator("[aria-live]", { hasText: "3 nights" }),
    ).toBeVisible();
  });
});
