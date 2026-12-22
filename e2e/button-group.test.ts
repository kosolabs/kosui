import {
  choose,
  expect,
  test,
  toggleVisibility,
  type Locator,
  type Page,
} from "./fixtures.js";

test.describe.configure({ mode: "parallel" });

test.describe("Button Group Component Tests", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/button-group");
  });

  const view = (page: Page) => page.getByRole("radiogroup", { name: "View" });
  const option = (page: Page, name: string) =>
    view(page).getByRole("radio", { name, exact: true });
  const look = (radio: Locator) =>
    radio.evaluate((el) => {
      const style = getComputedStyle(el.parentElement!);
      return `${style.backgroundColor} ${style.boxShadow}`;
    });

  test("a button group is a named radio group", async ({ page }) => {
    await expect(option(page, "Week")).toBeChecked();
    await expect(option(page, "Day")).not.toBeChecked();
    await expect(
      page
        .getByRole("radiogroup", { name: "Text alignment" })
        .getByRole("radio", { name: "Center" }),
    ).toBeVisible();
  });

  test("buttons hide and show with their container", async ({ page }) => {
    const button = option(page, "Week").locator("..");
    expect(await toggleVisibility(button)).toEqual(["hidden", "visible"]);
  });

  test("arrow keys choose, and the group is one Tab stop", async ({ page }) => {
    await option(page, "Week").focus();
    await page.keyboard.press("ArrowRight");
    await expect(option(page, "Month")).toBeChecked();
    await expect(option(page, "Month")).toBeFocused();
    await expect(page.getByText("Showing the month")).toBeVisible();
    await page.keyboard.press("Shift+Tab");
    await page.keyboard.press("Tab");
    await expect(option(page, "Month")).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(option(page, "Day")).not.toBeFocused();
    await expect(option(page, "Week")).not.toBeFocused();
  });

  test("clicking chooses and calls onChange once", async ({ page }) => {
    await page.getByRole("radio", { name: "Dark" }).click();
    await expect(page.getByText(/^Theme:/)).toHaveText(
      /Theme: dark \(1 change\)/,
    );
  });

  test("buttons fill the shared row at each size", async ({ page }) => {
    for (const [size, height] of Object.entries({
      xs: 32,
      sm: 40,
      md: 48,
      lg: 56,
      xl: 64,
    })) {
      await choose(page, "Size", size);
      await expect
        .poll(async () =>
          Math.round(
            (await option(page, "Day").locator("..").boundingBox())!.height,
          ),
        )
        .toBe(height);
    }
  });

  test("vertical stacks equal-width buttons, rounded at the ends", async ({
    page,
  }) => {
    await choose(page, "Orientation", "vertical");
    await expect(view(page)).toHaveAttribute("aria-orientation", "vertical");
    await page.emulateMedia({ reducedMotion: "reduce" });
    const layout = () =>
      view(page).evaluate((group) =>
        [...group.children].map((button) => {
          const rect = button.getBoundingClientRect();
          const style = getComputedStyle(button);
          return {
            x: Math.round(rect.x),
            width: Math.round(rect.width),
            corners: `${style.borderTopLeftRadius} ${style.borderBottomLeftRadius}`,
          };
        }),
      );
    await expect
      .poll(layout)
      .toEqual([
        expect.objectContaining({ corners: "20px 8px" }),
        expect.objectContaining({ corners: "20px 20px" }),
        expect.objectContaining({ corners: "8px 20px" }),
      ]);
    const buttons = await layout();
    expect(new Set(buttons.map(({ x, width }) => `${x} ${width}`)).size).toBe(
      1,
    );

    await option(page, "Week").focus();
    await page.keyboard.press("ArrowDown");
    await expect(option(page, "Month")).toBeChecked();
  });

  test("the chosen button looks different in every variant and color", async ({
    page,
  }) => {
    for (const variant of ["elevated", "filled", "tonal", "outlined"]) {
      await choose(page, "Variant", variant);
      await expect
        .poll(
          async () =>
            (await look(option(page, "Week"))) ===
            (await look(option(page, "Day"))),
        )
        .toBe(false);
    }
    for (const color of [
      "primary",
      "secondary",
      "tertiary",
      "error",
      "plain",
      "inherit",
    ]) {
      await choose(page, "Color", color);
      await expect
        .poll(
          async () =>
            (await look(option(page, "Week"))) ===
            (await look(option(page, "Day"))),
        )
        .toBe(false);
    }
  });

  test("the chosen button rounds fully; the rest round only at the ends", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    const corners = () =>
      view(page).evaluate((group) =>
        [...group.children].map((button) => {
          const style = getComputedStyle(button);
          return `${style.borderTopLeftRadius} ${style.borderTopRightRadius}`;
        }),
      );
    await expect.poll(corners).toEqual(["20px 8px", "20px 20px", "8px 20px"]);
    await choose(page, "Shape", "none");
    await expect.poll(corners).toEqual(["0px 8px", "20px 20px", "8px 0px"]);
    await option(page, "Day").check();
    await expect.poll(corners).toEqual(["20px 20px", "8px 8px", "8px 0px"]);
  });

  test("buttons sit 2 pixels apart", async ({ page }) => {
    const gap = () =>
      view(page).evaluate((group) => {
        const [first, second] = group.children;
        return Math.round(
          second.getBoundingClientRect().left -
            first.getBoundingClientRect().right,
        );
      });
    await expect.poll(gap).toBe(2);
  });

  test("choosing a button doesn't change any button's width", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    const widths = () =>
      option(page, "Day")
        .locator("../..")
        .evaluate((group) =>
          [...group.children].map((el) => el.getBoundingClientRect().width),
        );
    for (const size of ["xs", "sm", "md", "lg", "xl"]) {
      await choose(page, "Size", size);
      const before = await widths();
      await option(page, "Month").check();
      await expect.poll(widths).toEqual(before);
      await option(page, "Week").check();
      await expect.poll(widths).toEqual(before);
    }
  });

  test("focus draws a Button's outline above the neighboring buttons", async ({
    page,
  }) => {
    await option(page, "Week").focus();
    await page.keyboard.press("Shift+Tab");
    await page.keyboard.press("Tab");
    await expect(option(page, "Week")).toBeFocused();
    await expect
      .poll(() =>
        option(page, "Week").evaluate((el) => {
          const s = getComputedStyle(el);
          return `${s.outlineStyle} ${s.outlineWidth} ${s.zIndex}`;
        }),
      )
      .toBe("solid 3px 10");
  });

  test("with a name, the group submits its value", async ({ page }) => {
    await page.getByRole("radio", { name: "Yearly" }).click();
    await page.getByRole("button", { name: "Continue" }).click();
    await expect(page.getByText("Submitted billing=yearly")).toBeVisible();
  });

  test("grid classes give every button the same width", async ({ page }) => {
    const widths = (name: string) =>
      page
        .getByRole("radiogroup", { name })
        .evaluate((group) =>
          [...group.children].map((button) =>
            Math.round(button.getBoundingClientRect().width),
          ),
        );
    await expect
      .poll(async () => new Set(await widths("Priority")).size)
      .toBe(1);
    const period = page.getByRole("radiogroup", { name: "Period" });
    await expect
      .poll(async () => {
        const buttons = await widths("Period");
        const gaps = 2 * (buttons.length - 1);
        const total = buttons.reduce((a, b) => a + b) + gaps;
        const group = (await period.boundingBox())!.width;
        return [new Set(buttons).size, Math.abs(total - group) <= 2];
      })
      .toEqual([1, true]);
    expect(new Set(await widths("View")).size).toBeGreaterThan(1);
  });
});
