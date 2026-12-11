// The demo's own tests: a real browser, real taps. `pnpm test:demo` builds the demo and runs them.
// The tests serve the built site through browser routes.
import { defineConfig, devices } from "@playwright/test";

const phone = { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true };
const port = Number(process.env.TEST_PORT ?? 7101);

export default defineConfig({
  testDir: "e2e",
  testMatch: ["*.demo.ts", "docs-site.demo.mjs"],
  // The demo draws many boards and the CI runners are slow, WebKit on a phone most of all: 30 s was too tight for the longest tests.
  timeout: 60_000,
  fullyParallel: true,
  forbidOnly: true,
  reporter: "list",
  use: { baseURL: `https://demo.taisen-brackets.test:${port}`, reducedMotion: "reduce", locale: "en-US" },
  projects: [
    { name: "chromium-phone", use: { ...devices["Desktop Chrome"], ...phone } },
    { name: "chromium-desk", use: { ...devices["Desktop Chrome"], viewport: { width: 1280, height: 900 } } },
    // WebKit on a desktop viewport with touch: `isMobile` is Chromium's to honour.
    { name: "webkit-phone", use: { ...devices["Desktop Safari"], viewport: phone.viewport, hasTouch: true } },
  ],
});
