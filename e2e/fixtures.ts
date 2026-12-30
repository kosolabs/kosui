import {
  test as isolated,
  type Browser,
  type BrowserContext,
  type BrowserContextOptions,
  type Locator,
  type Page,
} from "@playwright/test";

export * from "@playwright/test";
import { expect } from "@playwright/test";

type SharedPage = { page: Page; spent: boolean };

/**
 * Loading the docs site is most of the CPU a test costs. In shared mode, a
 * worker keeps one loaded page per set of context options, and `page.goto`
 * navigates it client-side, remounting the route. State outside the route,
 * like the docs layout, carries over between tests: when a test fails only in
 * shared mode, rerun it with `E2E_ISOLATE=1`.
 */
const shared = isolated.extend<object, { pages: Map<string, SharedPage> }>({
  pages: [
    // eslint-disable-next-line no-empty-pattern -- Playwright requires destructuring
    async ({}, use) => {
      await use(new Map());
    },
    { scope: "worker" },
  ],

  // _combinedContextOptions is Playwright's internal fixture holding the
  // options it would create this test's context with.
  // @ts-expect-error -- not in Playwright's public types
  page: async ({ browser, pages, _combinedContextOptions }, use) => {
    const options: BrowserContextOptions = _combinedContextOptions;
    const key = JSON.stringify(options);
    const entry = pages.get(key) ?? (await openSharedPage(browser, options));
    pages.set(key, entry);
    await reset(entry.page);
    await use(entry.page);
    if (entry.spent) {
      pages.delete(key);
      await entry.page.context().close();
    }
  },
});

const loaded = isolated.extend({
  context: async ({ context }, use) => {
    await hideValidationBubbles(context);
    await use(context);
  },
});

export const test = process.env.E2E_ISOLATE ? loaded : shared;

/**
 * The bubble a browser shows on an invalid field can cover what a test clicks
 * next, and WebKit on CI's Macs freezes the page while it opens. The field
 * still becomes invalid without it.
 */
function hideValidationBubbles(context: BrowserContext) {
  return context.addInitScript(() =>
    addEventListener("invalid", (event) => event.preventDefault(), true),
  );
}

async function openSharedPage(
  browser: Browser,
  options: BrowserContextOptions,
): Promise<SharedPage> {
  const context = await browser.newContext(options);
  await hideValidationBubbles(context);
  const page = await context.newPage();
  const entry: SharedPage = { page, spent: false };
  const load = page.goto.bind(page);

  // A test that changes the page beyond the route spends it: its next goto
  // loads, and the next test gets a new page. The fixture's own scripts run
  // through page.mainFrame(), which doesn't spend it.
  for (const method of [
    "addInitScript",
    "addScriptTag",
    "addStyleTag",
    "emulateMedia",
    "evaluate",
    "evaluateHandle",
    "exposeBinding",
    "exposeFunction",
    "on",
    "once",
    "route",
    "setViewportSize",
  ] as const) {
    const original = page[method].bind(page) as (...args: unknown[]) => unknown;
    Object.assign(page, {
      [method]: (...args: unknown[]) => {
        entry.spent = true;
        return original(...args);
      },
    });
  }

  page.goto = async (url, gotoOptions) => {
    const target = new URL(url, options.baseURL);
    // A GET form replaces the query with its fields, so a query needs a load.
    if (
      entry.spent ||
      target.search ||
      !page.url().startsWith(options.baseURL!)
    ) {
      return load(url, gotoOptions);
    }
    if (new URL(page.url()).pathname === target.pathname) {
      await navigate(page, otherRoute(target.pathname));
    }
    await navigate(page, target.href);
    return null;
  };

  return entry;
}

function otherRoute(pathname: string): string {
  return pathname === "/badge" ? "/avatar" : "/badge";
}

// Submits a GET form, which SvelteKit routes client-side like a link. A link
// click would be swallowed by a popover's light dismiss left from a test.
// SvelteKit starts routing only once the first page has rendered.
async function navigate(page: Page, href: string) {
  await page.getByRole("main").waitFor();
  await page.mainFrame().evaluate(async (href) => {
    const target = new URL(href, location.href).href;
    const form = Object.assign(document.createElement("form"), {
      method: "get",
      action: target,
    });
    document.body.append(form);
    form.requestSubmit();
    form.remove();
    while (location.href !== target) {
      await new Promise((resolve) => setTimeout(resolve, 10));
    }
    await new Promise((resolve) =>
      requestAnimationFrame(() => requestAnimationFrame(resolve)),
    );
  }, href);
}

async function reset(page: Page) {
  if (page.url() === "about:blank") return;
  await page.mouse.move(0, 0);
  await page.mainFrame().evaluate(() => {
    localStorage.clear();
    sessionStorage.clear();
  });
}

/**
 * Picks an option in a docs playground setting, which is a Button Group for
 * a few options and a Select for more, or on a phone.
 */
export async function choose(page: Page, setting: string, option: string) {
  const select = page.getByRole("combobox", { name: setting, exact: true });
  const group = page.getByRole("radiogroup", { name: setting });
  await expect(select.or(group).first()).toBeAttached();
  if (await select.isVisible()) {
    await select.selectOption(option);
  } else {
    await group.getByRole("radio", { name: option, exact: true }).click();
  }
}

/**
 * Hides an element's parent and shows it again, and returns the element's own
 * visibility a frame after each.
 */
export function toggleVisibility(element: Locator) {
  return element.evaluate(async (el) => {
    const seen = [];
    for (const visibility of ["hidden", "visible"]) {
      el.parentElement!.style.visibility = visibility;
      await new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(resolve)),
      );
      seen.push(getComputedStyle(el).visibility);
    }
    return seen;
  });
}

/**
 * Gives the page the safe areas of a phone with a notch, in Chromium. The
 * shared page is spent, so the next test doesn't inherit them.
 */
export async function emulateSafeAreas(
  page: Page,
  insets: Record<"top" | "right" | "bottom" | "left", number>,
) {
  await page.emulateMedia({});
  const cdp = await page.context().newCDPSession(page);
  await cdp.send("Emulation.setSafeAreaInsetsOverride", { insets });
}
