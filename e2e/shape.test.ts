import { expect, test, type Locator, type Page } from "./fixtures.js";

test.describe.configure({ mode: "parallel" });

const FULL = Infinity;

const radius = (locator: Locator) =>
  locator.evaluate((el) => {
    const style = getComputedStyle(el);
    return el instanceof HTMLInputElement && el.type === "range"
      ? parseFloat(style.getPropertyValue("--radius"))
      : parseFloat(style.borderTopLeftRadius);
  });

const expectRadius = async (locator: Locator, pixels: number) => {
  if (pixels === FULL) {
    await expect.poll(() => radius(locator)).toBeGreaterThan(1000);
  } else {
    await expect.poll(() => radius(locator)).toBe(pixels);
  }
};

test.describe("Shape", () => {
  const preview = (page: Page) => page.getByTestId("preview");

  test("shapes follow Material 3's corner scale", async ({ page }) => {
    await page.goto("/surface");
    const surface = preview(page).getByText("Content on a surface", {
      exact: true,
    });
    const scale = [
      ["none", 0],
      ["xs", 4],
      ["sm", 8],
      ["md", 12],
      ["lg", 16],
      ["xl", 28],
      ["full", FULL],
    ] as const;
    for (const [shape, pixels] of scale) {
      await page
        .getByRole("radiogroup", { name: "Shape" })
        .getByRole("radio", { name: shape, exact: true })
        .click();
      await expectRadius(surface, pixels);
    }
  });

  const defaults: [string, (page: Page) => Locator, number][] = [
    ["/button", (page) => preview(page).getByRole("button"), FULL],
    [
      "/fab",
      (page) => preview(page).getByTestId("container").getByRole("button"),
      16,
    ],
    [
      "/chips",
      (page) =>
        preview(page).getByText("Design", { exact: true }).locator(".."),
      8,
    ],
    ["/alert", (page) => preview(page).getByRole("alert"), 12],
    ["/avatar", (page) => preview(page).locator(":scope > *"), FULL],
    ["/skeleton", (page) => preview(page).locator(":scope > *"), 4],
    ["/input", (page) => preview(page).getByRole("textbox"), 4],
    ["/textarea", (page) => preview(page).getByRole("textbox"), 4],
    ["/checkbox", (page) => preview(page).getByRole("checkbox"), 4],
    ["/switch", (page) => preview(page).getByRole("switch"), FULL],
    ["/slider", (page) => preview(page).getByRole("slider"), FULL],
  ];

  test("a filled field rounds only its top corners", async ({ page }) => {
    await page.goto("/input");
    await page
      .getByRole("radiogroup", { name: "Variant" })
      .getByRole("radio", { name: "filled", exact: true })
      .click();
    const field = preview(page).getByRole("textbox");
    await expect
      .poll(() =>
        field.evaluate((el) => {
          const style = getComputedStyle(el);
          return [
            style.borderTopLeftRadius,
            style.borderTopRightRadius,
            style.borderBottomRightRadius,
            style.borderBottomLeftRadius,
          ];
        }),
      )
      .toEqual(["4px", "4px", "0px", "0px"]);
  });

  test("a rich tooltip has Material 3's medium corners", async ({ page }) => {
    await page.goto("/tooltips");
    await page.getByRole("switch", { name: "Rich" }).check();
    await preview(page).getByRole("button").hover();
    await expectRadius(page.getByRole("tooltip"), 12);
  });

  for (const [path, locate, pixels] of defaults) {
    test(`${path} defaults to Material 3's shape`, async ({ page }) => {
      await page.goto(path);
      await expectRadius(locate(page), pixels);
    });
  }
});
