import {
  choose,
  emulateSafeAreas,
  expect,
  test,
  type Page,
} from "./fixtures.js";

test.describe.configure({ mode: "parallel" });

test.describe("Sheet Component Tests", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/sheet");
  });

  const opener = (page: Page) =>
    page.getByRole("button", { name: "View", exact: true });
  const sheet = (page: Page) => page.getByRole("dialog", { name: "View" });
  const tab = (page: Page, browserName: string) =>
    page.keyboard.press(browserName === "webkit" ? "Alt+Tab" : "Tab");
  const focusIsInSheet = (page: Page) =>
    page.evaluate(() => !!document.activeElement?.closest("[role=dialog]"));

  test("a standard sheet runs the height of the end edge", async ({ page }) => {
    await opener(page).click();
    await expect(sheet(page)).toBeVisible();
    await expect(opener(page)).toHaveAttribute("aria-expanded", "true");
    const viewport = page.viewportSize()!;
    await expect
      .poll(async () => {
        const box = await sheet(page).boundingBox();
        return [Math.round(box!.x + box!.width), box!.y, box!.height];
      })
      .toEqual([viewport.width, 0, viewport.height]);
  });

  test("the page behind a standard sheet stays usable", async ({ page }) => {
    await opener(page).click();
    await expect(sheet(page)).toBeVisible();
    expect(await sheet(page).evaluate((el) => el.matches(":modal"))).toBe(
      false,
    );
    await sheet(page).getByRole("switch", { name: "Bold" }).click();
    await expect(page.getByText("The quick brown fox")).toHaveCSS(
      "font-weight",
      "700",
    );
    await opener(page).click();
    await expect(sheet(page)).toBeHidden();
  });

  test("focus stays on the opener, and Tab moves through the sheet and on", async ({
    page,
    browserName,
  }) => {
    await opener(page).focus();
    await page.keyboard.press("Enter");
    await expect(sheet(page)).toBeVisible();
    await expect(opener(page)).toBeFocused();
    await tab(page, browserName);
    expect(await focusIsInSheet(page)).toBe(true);
    for (let i = 0; i < 6 && (await focusIsInSheet(page)); i++) {
      await tab(page, browserName);
    }
    expect(await focusIsInSheet(page), "focus stayed in the sheet").toBe(false);
    await expect(sheet(page)).toBeVisible();
  });

  test("Escape inside the sheet closes it and returns focus", async ({
    page,
  }) => {
    await opener(page).focus();
    await page.keyboard.press("Enter");
    const slider = sheet(page).getByRole("slider", { name: "Text size" });
    await slider.focus();
    await page.keyboard.press("Escape");
    await expect(sheet(page)).toBeHidden();
    await expect(opener(page)).toBeFocused();
  });

  test("Escape outside the sheet leaves it open", async ({ page }) => {
    await opener(page).click();
    await expect(sheet(page)).toBeVisible();
    await page.getByRole("heading", { name: "Sheet", level: 1 }).click();
    await page.keyboard.press("Escape");
    await expect(sheet(page)).toBeVisible();
  });

  test("its close button closes it and returns focus", async ({ page }) => {
    await opener(page).focus();
    await page.keyboard.press("Enter");
    await sheet(page).getByRole("button", { name: "Close" }).click();
    await expect(sheet(page)).toBeHidden();
    await expect(opener(page)).toBeFocused();
  });

  test("a side sheet becomes a bottom sheet on a phone", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 800 });
    await opener(page).click();
    await expect
      .poll(async () => {
        const box = await sheet(page).boundingBox();
        return [box!.x, box!.width, Math.round(box!.y + box!.height)];
      })
      .toEqual([0, 390, 800]);
  });

  test("side sheets move to the bottom below Tailwind's sm breakpoint", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 639, height: 800 });
    await opener(page).click();
    await expect
      .poll(async () => {
        const box = await sheet(page).boundingBox();
        return [box!.x, box!.width, Math.round(box!.y + box!.height)];
      })
      .toEqual([0, 639, 800]);
    await page.setViewportSize({ width: 640, height: 800 });
    await expect
      .poll(async () => {
        const box = await sheet(page).boundingBox();
        return [Math.round(box!.x + box!.width), box!.y, box!.height];
      })
      .toEqual([640, 0, 800]);
  });

  test("a standard bottom sheet takes at most half the screen", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 800 });
    await opener(page).click();
    await sheet(page).evaluate((el) => {
      el.append(
        Object.assign(document.createElement("div"), {
          style: "height: 2000px",
        }),
      );
    });
    await expect
      .poll(async () => {
        const box = await sheet(page).boundingBox();
        return [Math.round(box!.y), Math.round(box!.height)];
      })
      .toEqual([400, 400]);
  });

  test("a modal sheet blocks the page until it's dismissed", async ({
    page,
  }) => {
    await page.getByRole("switch", { name: "Modal" }).click();
    await opener(page).click();
    await expect(sheet(page)).toBeVisible();
    expect(await sheet(page).evaluate((el) => el.matches(":modal"))).toBe(true);
    await page.mouse.click(10, page.viewportSize()!.height / 2);
    await expect(sheet(page)).toBeHidden();
  });

  test("a modal sheet takes focus itself, and Tab starts at its first control", async ({
    page,
    browserName,
  }) => {
    await page.getByRole("switch", { name: "Modal" }).click();
    await opener(page).focus();
    await page.keyboard.press("Enter");
    await expect(sheet(page)).toBeFocused();
    await page.keyboard.press(browserName === "webkit" ? "Alt+Tab" : "Tab");
    await expect(
      sheet(page).getByRole("button", { name: "Close" }),
    ).toBeFocused();
  });

  test("start is the right edge in right-to-left pages", async ({ page }) => {
    await choose(page, "Side", "start");
    await page.evaluate(() => (document.documentElement.dir = "rtl"));
    await opener(page).click();
    await expect
      .poll(async () => {
        const box = await sheet(page).boundingBox();
        return Math.round(box!.x + box!.width);
      })
      .toBe(page.viewportSize()!.width);
  });

  test("it doesn't slide when reduced motion is requested", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await opener(page).click();
    expect(await sheet(page).evaluate((el) => el.getAnimations().length)).toBe(
      0,
    );
  });
  test("reaches the screen's edge and keeps its content clear of the home indicator", async ({
    page,
    browserName,
  }) => {
    test.skip(browserName !== "chromium", "Only Chromium emulates safe areas");
    await page.setViewportSize({ width: 390, height: 800 });
    await emulateSafeAreas(page, { top: 59, right: 0, bottom: 34, left: 0 });
    await opener(page).click();
    const bold = sheet(page).getByRole("switch", { name: "Bold" });
    await expect
      .poll(async () => {
        const [outer, inner] = [
          await sheet(page).boundingBox(),
          await bold.boundingBox(),
        ];
        return [
          Math.round(outer!.y + outer!.height),
          inner!.y + inner!.height <= 800 - 34,
        ];
      })
      .toEqual([800, true]);
  });
});
