import { emulateSafeAreas, expect, test, type Locator } from "./fixtures.js";

test.describe.configure({ mode: "parallel" });

test.describe("Top App Bar Component Tests", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/top-app-bar");
  });

  const background = (bar: Locator) =>
    bar.evaluate((el) => getComputedStyle(el).backgroundColor);
  const color = (bar: Locator, name: string) =>
    bar.evaluate((el, name) => {
      const probe = document.createElement("div");
      probe.style.backgroundColor = `var(--md-sys-color-${name})`;
      el.append(probe);
      const color = getComputedStyle(probe).backgroundColor;
      probe.remove();
      return color;
    }, name);

  test("rises to a container color when content scrolls under it, and stays at the top", async ({
    page,
  }) => {
    const frame = page.getByTestId("frame");
    const bar = frame.locator("header");
    await expect.poll(() => background(bar)).not.toBe("rgba(0, 0, 0, 0)");
    const surface = await color(bar, "surface");
    const container = await color(bar, "surface-container");
    expect(surface).not.toBe(container);
    await expect.poll(() => background(bar)).toBe(surface);

    await frame.evaluate((el) => (el.scrollTop = 200));
    await expect.poll(() => background(bar)).toBe(container);
    const offset = await bar.evaluate(
      (el) =>
        el.getBoundingClientRect().top -
        el.parentElement!.getBoundingClientRect().top,
    );
    expect(Math.round(offset)).toBe(1);

    await frame.evaluate((el) => (el.scrollTop = 0));
    await expect.poll(() => background(bar)).toBe(surface);
  });

  test("follows a named scroller beside it", async ({ page }) => {
    const bar = page.locator("header", { hasText: "Projects" });
    await expect.poll(() => background(bar)).not.toBe("rgba(0, 0, 0, 0)");
    const surface = await color(bar, "surface");
    await expect.poll(() => background(bar)).toBe(surface);
    await bar.evaluate((el) => (el.nextElementSibling!.scrollTop = 200));
    await expect
      .poll(() => background(bar))
      .toBe(await color(bar, "surface-container"));
  });

  test("leading and trailing content sit around the title", async ({
    page,
  }) => {
    const bar = page.getByTestId("frame").locator("header");
    const back = bar.getByRole("button", { name: "Back" });
    const title = bar.getByRole("heading", { name: "Inbox" });
    const share = bar.getByRole("button", { name: "Share" });
    const x = async (locator: Locator) => (await locator.boundingBox())!.x;
    expect(await x(back)).toBeLessThan(await x(title));
    expect(await x(title)).toBeLessThan(await x(share));

    await page.getByRole("switch", { name: "Leading" }).click();
    await expect(back).toHaveCount(0);
    await page.getByRole("switch", { name: "Trailing" }).click();
    await expect(share).toHaveCount(0);
  });

  test("a long title truncates and leaves the actions in place", async ({
    page,
  }) => {
    const title = page.getByRole("heading", {
      name: "Variations on a Theme by Paganini",
    });
    await expect
      .poll(() =>
        title.evaluate(async (el) => {
          await document.fonts.ready;
          return el.scrollWidth > el.clientWidth;
        }),
      )
      .toBe(true);
    await page.getByRole("button", { name: "More actions" }).click();
    await page.getByRole("menuitem", { name: "Share" }).click();
    await expect(page.getByText("Shared", { exact: true })).toBeVisible();
  });
  test("keeps its content below the status bar", async ({
    page,
    browserName,
  }) => {
    test.skip(browserName !== "chromium", "Only Chromium emulates safe areas");
    await emulateSafeAreas(page, { top: 59, right: 0, bottom: 34, left: 0 });
    const bar = page.locator("header", { hasText: "Projects" });
    const title = bar.getByText("Projects", { exact: true });
    await expect
      .poll(async () => {
        const [outer, inner] = [
          await bar.boundingBox(),
          await title.boundingBox(),
        ];
        return inner!.y - outer!.y >= 59;
      })
      .toBe(true);
  });
});
