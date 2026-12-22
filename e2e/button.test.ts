import {
  choose,
  expect,
  test,
  toggleVisibility,
  type Page,
} from "./fixtures.js";

test.describe.configure({ mode: "parallel" });

test.describe("Button Component Tests", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/button");
  });

  const preview = (page: Page) => page.getByTestId("preview");
  const save = (page: Page) =>
    preview(page).getByRole("button", { name: "Save" });

  test("button has the button role and its label as its name", async ({
    page,
  }) => {
    await expect(save(page)).toBeVisible();
  });

  test("buttons activate when enter is pressed", async ({ page }) => {
    await save(page).focus();
    await page.keyboard.press("Enter");
    await expect(preview(page)).toContainText("Pressed 1 time");
  });

  test("buttons activate when space is pressed", async ({ page }) => {
    await save(page).focus();
    await page.keyboard.press("Space");
    await expect(preview(page)).toContainText("Pressed 1 time");
  });

  test("buttons activate when clicked", async ({ page }) => {
    await save(page).click();
    await expect(preview(page)).toContainText("Pressed 1 time");
  });

  test("disabled buttons are disabled and not focusable", async ({ page }) => {
    await page.getByRole("switch", { name: "Disabled" }).click();
    await expect(save(page)).toBeDisabled();

    await save(page).focus();
    await expect(save(page)).not.toBeFocused();
  });

  test("buttons with href render a link", async ({ page }) => {
    const getStarted = page
      .getByRole("main")
      .getByRole("link", { name: "Get started" });
    await expect(getStarted).toHaveAttribute(
      "href",
      "https://svelte.dev/docs/svelte",
    );
    await expect(
      page.getByRole("main").getByRole("button", { name: "Get started" }),
    ).toHaveCount(0);
  });

  test("icon-only buttons keep an accessible name", async ({ page }) => {
    await choose(page, "Content", "icon");
    await expect(save(page)).toBeVisible();
    await expect(save(page)).not.toContainText("Save");
  });

  // "plain" shows no shape at rest, so only "filled" morphs its corners.
  for (const variant of ["plain", "filled"]) {
    test(`${variant} buttons hide and show with their container`, async ({
      page,
    }) => {
      await choose(page, "Variant", variant);
      await choose(page, "Content", "icon");
      expect(await toggleVisibility(save(page))).toEqual(["hidden", "visible"]);
    });
  }

  const HEIGHTS = { xs: 32, sm: 40, md: 48, lg: 56, xl: 64 };

  for (const content of ["label", "icon", "both"]) {
    test(`buttons with ${content} content are the same height at each size`, async ({
      page,
    }) => {
      await choose(page, "Content", content);
      for (const [size, height] of Object.entries(HEIGHTS)) {
        await choose(page, "Size", size);
        await expect
          .poll(async () =>
            Math.round((await save(page).boundingBox())!.height),
          )
          .toBe(height);
      }
    });
  }

  test("icon-only buttons are square at each size", async ({ page }) => {
    await choose(page, "Content", "icon");
    for (const [size, height] of Object.entries(HEIGHTS)) {
      await choose(page, "Size", size);
      await expect
        .poll(async () => {
          const box = (await save(page).boundingBox())!;
          return [Math.round(box.width), Math.round(box.height)];
        })
        .toEqual([height, height]);
    }
  });

  test("the icon never shrinks as the button grows", async ({ page }) => {
    await choose(page, "Content", "both");
    const icon = save(page).locator("svg");
    const widths = [];
    for (const size of Object.keys(HEIGHTS)) {
      await choose(page, "Size", size);
      widths.push((await icon.boundingBox())!.width);
    }
    expect(widths).toEqual([...widths].sort((a, b) => a - b));
    expect(widths.at(-1)).toBeGreaterThan(widths[0]);
  });

  test("hover lays the button's own color over it at 8%, in every variant and color", async ({
    page,
  }) => {
    const layer = () =>
      save(page).evaluate((el) => {
        const style = getComputedStyle(el);
        const probe = document.createElement("div");
        const tint = `color-mix(in srgb, ${style.color} 8%, transparent)`;
        probe.style.backgroundImage = `linear-gradient(${tint}, ${tint})`;
        document.body.append(probe);
        const expected = getComputedStyle(probe).backgroundImage;
        probe.remove();
        return style.backgroundImage === "none"
          ? "none"
          : style.backgroundImage === expected
            ? "own color at 8%"
            : style.backgroundImage;
      });
    for (const variant of [
      "elevated",
      "filled",
      "tonal",
      "outlined",
      "plain",
      "text",
    ]) {
      await choose(page, "Variant", variant);
      for (const color of ["primary", "error", "plain"]) {
        await choose(page, "Color", color);
        await page.mouse.move(0, 0);
        await expect.poll(layer).toBe("none");
        await save(page).hover();
        await expect.poll(layer).toBe("own color at 8%");
      }
    }
  });
});

test.describe("Button with tooltip", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/tooltips");
  });

  test("icon-only buttons are named by their tooltip", async ({ page }) => {
    await expect(page.getByRole("button", { name: "Copy link" })).toBeVisible();
  });

  test("keyboard focus shows the tooltip and describes the button", async ({
    page,
  }) => {
    const button = page.getByRole("button", { name: "Duplicate" });
    await button.focus();
    await page.keyboard.press("Shift+Tab");
    await page.keyboard.press("Tab");
    await expect(
      page
        .getByRole("tooltip")
        .filter({ hasText: "Saves a copy you can edit" }),
    ).toBeVisible();
    await expect(button).toHaveAccessibleDescription(
      "Saves a copy you can edit",
    );

    await button.blur();
    await expect(
      page
        .getByRole("tooltip")
        .filter({ hasText: "Saves a copy you can edit" }),
    ).toBeHidden();
  });
});

test.describe("Button focus ring", () => {
  test("shows for keyboard focus but not after a click", async ({ page }) => {
    await page.goto("/button");
    const button = page.getByTestId("preview").getByRole("button", {
      name: "Save",
    });
    const outline = () =>
      button.evaluate((el) => getComputedStyle(el).outlineStyle);

    await button.click();
    expect(await outline()).toBe("none");

    await button.focus();
    await page.keyboard.press("Tab");
    await page.keyboard.press("Shift+Tab");
    await expect(button).toBeFocused();
    expect(await outline()).toBe("solid");
  });
});
