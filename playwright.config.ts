import { devices, type PlaywrightTestConfig } from "@playwright/test";

const port = 5175;

const config: PlaywrightTestConfig = {
  webServer: {
    command: `pnpm build && pnpm preview --port ${port}`,
    port,
    reuseExistingServer: true,
    stdout: "pipe",
  },
  testDir: "e2e",
  fullyParallel: true,
  workers: process.env.CI ? "100%" : undefined,
  use: { trace: process.env.CI ? "retain-on-failure" : "off" },
  projects: [
    { name: "chromium", use: devices["Desktop Chrome"] },
    { name: "firefox", use: devices["Desktop Firefox"] },
    { name: "webkit", use: devices["Desktop Safari"] },
  ],
};

export default config;
