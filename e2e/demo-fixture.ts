import { existsSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { test as base, type Page } from "@playwright/test";

export { expect } from "@playwright/test";

const site = fileURLToPath(new URL("../site/", import.meta.url));

export const test = base.extend({
  page: async ({ page, baseURL }, use) => {
    await page.route(`${baseURL}/**`, async (route) => {
      const { pathname } = new URL(route.request().url());
      const file = join(site, decodeURIComponent(pathname.endsWith("/") ? `${pathname}index.html` : pathname));
      await route.fulfill(existsSync(file) ? { path: file } : { status: 404, body: "Not found" });
    });
    await use(page);
  },
});

/** Open one of the boards, which are shown one at a time on the Boards tab. */
export async function openBoard(page: Page, name: string) {
  await page.locator("#tab-boards-all").click();
  await page.locator(`[data-panel="${name}"]`).click();
}
