import { expect, test, type Locator } from "./fixtures.js";

test.describe.configure({ mode: "parallel" });

test.describe("Table Component Tests", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/table");
  });

  const style = (locator: Locator, property: string) =>
    locator.evaluate(
      (el, property) => getComputedStyle(el).getPropertyValue(property),
      property,
    );

  test("sizes set the height of a row", async ({ page }) => {
    const row = page
      .getByRole("table", { name: "Tasks" })
      .getByRole("row", { name: /Ada/ });
    for (const [size, height] of [
      ["xs", 32],
      ["sm", 40],
      ["md", 48],
      ["lg", 56],
      ["xl", 64],
    ] as const) {
      await page
        .getByRole("radiogroup", { name: "Size" })
        .getByRole("radio", { name: size, exact: true })
        .click();
      await expect
        .poll(async () => Math.round((await row.boundingBox())!.height))
        .toBe(height);
    }
  });

  test("rows are divided, but the last isn't underlined", async ({ page }) => {
    const table = page.getByRole("table", { name: "Tasks" });
    const cells = table.getByRole("cell", { name: "Ada" });
    expect(await style(cells, "border-bottom-width")).toBe("1px");
    const last = table.getByRole("cell", { name: "Alan" });
    expect(await style(last, "border-bottom-width")).toBe("0px");
  });

  test("a cell's own classes win over the table's", async ({ page }) => {
    const invoice = page.getByRole("table", { name: "Invoice 1042" });
    const hours = invoice.getByRole("columnheader", { name: "Hours" });
    expect(await style(hours, "text-align")).toBe("end");
    const item = invoice.getByRole("columnheader", { name: "Item" });
    expect(await style(item, "text-align")).toBe("start");
  });

  test("the sorting example sorts and announces the order", async ({
    page,
  }) => {
    const table = page.getByRole("table", { name: "Largest cities" });
    const city = table.getByRole("columnheader", { name: "City" });
    const population = table.getByRole("columnheader", { name: "Population" });
    const firstCity = table.getByRole("row").nth(1).getByRole("cell").first();
    await expect(city).toHaveAttribute("aria-sort", "ascending");
    await expect(firstCity).toHaveText("Cairo");

    await population.getByRole("button").click();
    await expect(population).toHaveAttribute("aria-sort", "ascending");
    await expect(city).not.toHaveAttribute("aria-sort");
    await expect(firstCity).toHaveText("Lima");

    await population.getByRole("button").click();
    await expect(population).toHaveAttribute("aria-sort", "descending");
    await expect(firstCity).toHaveText("Cairo");
  });

  test("a wide table scrolls inside a focusable region", async ({ page }) => {
    await page.setViewportSize({ width: 500, height: 800 });
    const region = page.getByRole("region", { name: "Visits by month" });
    const overflow = await region.evaluate(
      (el) => el.scrollWidth > el.clientWidth,
    );
    expect(overflow).toBe(true);
    await region.focus();
    await expect(region).toBeFocused();
  });
});
