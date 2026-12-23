import { expect, test, type Locator, type Page } from "./fixtures.js";

test.describe.configure({ mode: "parallel" });

test.describe("List Component Tests", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/list");
  });

  test("a list is a list of items, even without bullets", async ({ page }) => {
    const files = page.getByRole("list", { name: "Files" });
    await expect(files.getByRole("listitem")).toHaveCount(3);
  });

  test("a row with href is a link named by its headline and supporting text", async ({
    page,
  }) => {
    const files = page.getByRole("list", { name: "Files" });
    await expect(
      files.getByRole("link", { name: "Budget Edited today" }),
    ).toBeVisible();
    await page.getByRole("switch", { name: "Links" }).click();
    await expect(files.getByRole("link")).toHaveCount(0);
    await expect(files.getByText("Budget")).toBeVisible();
  });

  test("a row with onclick is a button, and link attributes go to the link", async ({
    page,
  }) => {
    const piece = page.getByRole("list", { name: "Piece actions" });
    await piece.getByRole("button", { name: "Share" }).click();
    await expect(page.getByText("Shared", { exact: true })).toBeVisible();
    await expect(
      piece.getByRole("link", { name: "Open the docs in a new tab" }),
    ).toHaveAttribute("target", "_blank");
    const width = async (name: string) =>
      (await piece
        .getByRole(name === "Settings" ? "link" : "button", { name })
        .boundingBox())!.width;
    expect(await width("Sign out")).toBe(await width("Settings"));
  });

  test("trailing buttons sit outside the link and come after it in tab order", async ({
    page,
  }) => {
    const pieces = page.getByRole("list", { name: "Pieces" });
    const link = pieces.getByRole("link", { name: /^Clair de lune/ });
    await expect(link.getByRole("button")).toHaveCount(0);
    await link.focus();
    await page.keyboard.press("Tab");
    await expect(
      pieces.getByRole("button", { name: "Rename Clair de lune" }),
    ).toBeFocused();
    await pieces.getByRole("button", { name: "Delete Clair de lune" }).click();
    await expect(pieces.getByRole("listitem")).toHaveCount(2);
  });

  test("rows are at least 56 pixels tall", async ({ page }) => {
    const row = page
      .getByRole("list", { name: "Members" })
      .getByRole("listitem")
      .first();
    expect((await row.boundingBox())!.height).toBeGreaterThanOrEqual(56);
  });

  test("a control in a row is named by the row's headline", async ({
    page,
  }) => {
    const wifi = page
      .getByRole("list", { name: "Settings" })
      .getByRole("switch", { name: "Wi-Fi" });
    await expect(wifi).toBeChecked();
    await wifi.click();
    await expect(wifi).not.toBeChecked();
  });

  test.describe("Reordering", () => {
    const openColumns = async (page: Page) => {
      await page.getByRole("button", { name: "Columns" }).click();
      const dialog = page.getByRole("dialog", { name: "Columns" });
      await dialog.evaluate((el) =>
        Promise.allSettled(el.getAnimations().map((a) => a.finished)),
      );
      return dialog.getByRole("list", { name: "Columns" });
    };
    const handle = (list: Locator, name: string) =>
      list.getByRole("button", { name: `Move ${name}` });
    const dragTo = async (page: Page, handle: Locator, ...ys: number[]) => {
      const box = (await handle.boundingBox())!;
      const x = box.x + box.width / 2;
      await page.mouse.move(x, box.y + box.height / 2);
      await page.mouse.down();
      for (const y of ys) await page.mouse.move(x, y, { steps: 5 });
      await page.mouse.up();
    };
    const rowBox = async (list: Locator, index: number) =>
      (await list.getByRole("listitem").nth(index).boundingBox())!;

    test("only reorderable rows have a handle, named after the row", async ({
      page,
    }) => {
      const list = await openColumns(page);
      await expect(list.getByRole("button", { name: /^Move / })).toHaveCount(3);
      await expect(handle(list, "Kind")).toHaveCount(0);
      await list.getByRole("checkbox", { name: "Kind" }).check();
      await expect(handle(list, "Kind")).toBeVisible();
    });

    test("dragging a handle moves its row and keeps the popover open", async ({
      page,
    }) => {
      const list = await openColumns(page);
      const first = await rowBox(list, 0);
      await dragTo(page, handle(list, "Size"), first.y + 2);
      await expect(list.getByRole("listitem")).toHaveText([
        "Size",
        "Name",
        "Date modified",
        "Kind",
        "Tags",
      ]);
      await expect(list).toBeVisible();
      await expect(
        page.getByText("Columns: Size, Name, Date modified"),
      ).toBeVisible();
    });

    test("a drag that ends where it started leaves the order alone", async ({
      page,
    }) => {
      const list = await openColumns(page);
      const name = await rowBox(list, 0);
      const middle = name.y + name.height / 2;
      await dragTo(page, handle(list, "Name"), middle + 200, middle);
      await expect(list.getByRole("listitem")).toHaveText([
        "Name",
        "Date modified",
        "Size",
        "Kind",
        "Tags",
      ]);
    });

    test("dragging past the end of the list makes a row the last", async ({
      page,
    }) => {
      const list = await openColumns(page);
      const last = await rowBox(list, 4);
      await dragTo(page, handle(list, "Name"), last.y + last.height - 2);
      await expect(list.getByRole("listitem")).toHaveText([
        "Date modified",
        "Size",
        "Kind",
        "Tags",
        "Name",
      ]);
    });

    test("the row follows the pointer while the others slide aside", async ({
      page,
    }) => {
      const files = page.getByRole("list", { name: "Files" });
      const rows = files.getByRole("listitem");
      await handle(files, "Budget").scrollIntoViewIfNeeded();
      const { height } = await rowBox(files, 0);
      const grip = (await handle(files, "Budget").boundingBox())!;
      const x = grip.x + grip.width / 2;
      const y = grip.y + grip.height / 2;
      await page.mouse.move(x, y);
      await page.mouse.down();
      await page.mouse.move(x, y + 50);
      await expect(rows.nth(0)).toHaveCSS("translate", "0px 50px");
      await expect(rows.nth(1)).toHaveCSS("translate", `0px -${height}px`);
      await expect(rows.nth(2)).toHaveCSS("translate", "none");
      await page.mouse.up();
    });

    test("an interrupted drag leaves the order alone", async ({ page }) => {
      const list = await openColumns(page);
      const grip = handle(list, "Name");
      const last = await rowBox(list, 4);
      const box = (await grip.boundingBox())!;
      const x = box.x + box.width / 2;
      await grip.evaluate((el: HTMLElement) =>
        el.addEventListener("pointermove", ({ pointerId }) =>
          el.setAttribute("data-pointer", `${pointerId}`),
        ),
      );
      await page.mouse.move(x, box.y + box.height / 2);
      await page.mouse.down();
      await page.mouse.move(x, last.y + last.height, { steps: 5 });
      await expect(list.getByRole("listitem").last()).not.toHaveCSS(
        "translate",
        "none",
      );
      const pointerId = Number(await grip.getAttribute("data-pointer"));
      await grip.dispatchEvent("pointercancel", { pointerId });
      await expect(list.getByRole("listitem").last()).toHaveCSS(
        "translate",
        "none",
      );
      await page.mouse.up();
      await expect(list.getByRole("listitem").first()).toHaveText("Name");
    });

    for (const scroller of ["dialog", "list"] as const) {
      test(`holding a row at the edge of a scrolling ${scroller} scrolls it`, async ({
        page,
      }) => {
        const list = await openColumns(page);
        const box = page.getByRole(scroller, { name: "Columns" });
        await box.evaluate((el) => {
          el.style.maxHeight = "160px";
          el.style.overflowY = "auto";
        });
        const scrollTop = () => box.evaluate((el) => el.scrollTop);
        const end = await box.evaluate(
          (el) => el.scrollHeight - el.clientHeight,
        );
        const { y, height } = (await box.boundingBox())!;
        const grip = (await handle(list, "Name").boundingBox())!;
        const x = grip.x + grip.width / 2;
        await page.mouse.move(x, grip.y + grip.height / 2);
        await page.mouse.down();
        await page.mouse.move(x, y + height - 2, { steps: 5 });
        await expect.poll(scrollTop).toBeGreaterThan(end - 2);
        await page.mouse.up();
        await expect(list.getByRole("listitem").last()).toHaveText("Name");
        expect(await scrollTop()).toBeGreaterThan(end - 2);

        const moved = (await handle(list, "Name").boundingBox())!;
        await page.mouse.move(x, moved.y + moved.height / 2);
        await page.mouse.down();
        await page.mouse.move(x, y + 2, { steps: 5 });
        await expect.poll(scrollTop).toBeLessThan(2);
        await page.mouse.up();
        await expect(list.getByRole("listitem").first()).toHaveText("Name");
      });
    }

    test("the handle takes touches for itself, so a drag doesn't scroll", async ({
      page,
    }) => {
      const list = await openColumns(page);
      await expect(handle(list, "Name")).toHaveCSS("touch-action", "none");
    });

    test("arrow keys move the focused row and announce where it went", async ({
      page,
    }) => {
      const list = await openColumns(page);
      await handle(list, "Name").focus();
      await page.keyboard.press("ArrowDown");
      await page.keyboard.press("ArrowDown");
      await expect(list.getByRole("listitem")).toHaveText([
        "Date modified",
        "Size",
        "Name",
        "Kind",
        "Tags",
      ]);
      await expect(handle(list, "Name")).toBeFocused();
      await expect(
        page.getByRole("dialog", { name: "Columns" }).getByRole("status"),
      ).toHaveText("Name moved to position 3 of 5");
      await page.keyboard.press("ArrowUp");
      await expect(list.getByRole("listitem").first()).toHaveText(
        "Date modified",
      );
      await expect(list.getByRole("listitem").nth(1)).toHaveText("Name");
    });

    test("a leading handle sits before the row's link and still moves it", async ({
      page,
    }) => {
      await page
        .getByRole("radiogroup", { name: "Handle" })
        .getByRole("radio", { name: "leading", exact: true })
        .click();
      const files = page.getByRole("list", { name: "Files" });
      const move = files.getByRole("button", { name: "Move Budget" });
      const link = files.getByRole("link", { name: /^Budget/ });
      expect((await move.boundingBox())!.x).toBeLessThan(
        (await link.boundingBox())!.x,
      );
      await move.focus();
      await page.keyboard.press("ArrowDown");
      await expect(files.getByRole("listitem").nth(1)).toContainText("Budget");
    });

    test("with leading handles, a row's content stays put without one", async ({
      page,
    }) => {
      await page
        .getByRole("radiogroup", { name: "Handle" })
        .getByRole("radio", { name: "leading", exact: true })
        .click();
      const files = page.getByRole("list", { name: "Files" });
      const budget = files.getByText("Budget", { exact: true });
      const before = (await budget.boundingBox())!.x;
      await page.getByRole("switch", { name: "Reorderable" }).click();
      await expect(files.getByRole("button", { name: /^Move / })).toHaveCount(
        0,
      );
      expect((await budget.boundingBox())!.x).toBeCloseTo(before, 0);
    });
  });
});
