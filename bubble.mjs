import { webkit } from "@playwright/test";
async function once(mode) {
  const browser = await webkit.launch();
  const page = await browser.newPage();
  await page.goto("http://localhost:5175/textarea");
  const field = page.getByRole("textbox", { name: "Feedback" });
  await field.waitFor();
  if (mode === "prevented")
    await field.evaluate((el) =>
      el.addEventListener("invalid", (event) => event.preventDefault()),
    );
  await page.waitForTimeout(500);
  await page.getByRole("button", { name: "Send" }).click();
  let slowest = 0;
  for (let i = 0; i < 10; i++) {
    const start = performance.now();
    await field.evaluate((el) => getComputedStyle(el).outlineColor);
    slowest = Math.max(slowest, performance.now() - start);
    await page.waitForTimeout(50);
  }
  const invalid = await field.evaluate((el) => el.matches(":user-invalid"));
  await browser.close();
  return { slowest: Math.round(slowest), invalid };
}
for (const mode of ["prevented", "bubble", "prevented", "bubble"]) {
  const results = [];
  for (let round = 0; round < 4; round++)
    results.push(...(await Promise.all([1, 2, 3, 4].map(() => once(mode)))));
  console.log(
    mode,
    "slowest read in ms, in order:",
    results.map((r) => r.slowest).join(" "),
    "| user-invalid in",
    results.filter((r) => r.invalid).length,
    "of",
    results.length,
  );
}
