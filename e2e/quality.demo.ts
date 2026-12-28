import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "./demo-fixture.ts";

const views = [
  { name: "playground", path: "/?ex=wc2022&play=0&theme=light&size=wide", drawing: "#stage > svg" },
  { name: "builder", path: "/builder.html", drawing: "#stage > svg" },
  { name: "embed", path: "/embed.html?size=wide&theme=light", drawing: "#bracket > svg" },
] as const;

test.use({ colorScheme: "light" });

const tabs = [
  { name: "boards", path: "/?theme=light#board", drawing: "#board-stage > svg" },
  { name: "use it", path: "/#use", drawing: "#use pre >> nth=0" },
] as const;

for (const { name, path, drawing } of [...views, ...tabs]) {
  test(`${name} accessibility`, async ({ page }, testInfo) => {
    await page.goto(path);
    await expect(page.locator(drawing)).toBeVisible();
    await page.evaluate(async () => { await document.fonts.ready; });
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"])
      .analyze();
    if (violations.length > 0) {
      await testInfo.attach("axe violations", { body: JSON.stringify(violations, null, 2), contentType: "application/json" });
    }
    const unexpected = violations.flatMap(({ id, nodes }) => nodes
      // KAZOKU-UI-180 tracks the shared light palette's contrast for this exact pair.
      .filter((node) => id !== "color-contrast" || !node.any.some(({ data }) =>
        data?.fgColor === "#6b6f68" && data?.bgColor === "#f4efe4"))
      .map(({ target, failureSummary }) => ({ rule: id, target, failure: failureSummary })));
    expect(unexpected).toEqual([]);
  });

}

for (const { name, path, drawing } of views) {
  test(`${name} drawing`, async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "chromium-desk" || process.platform !== "linux" || process.arch !== "x64",
      "The screenshot baselines use Chromium on x64 Linux at desktop width.");
    await page.goto(path);
    const svg = page.locator(drawing);
    await expect(svg).toBeVisible();
    await page.evaluate(async () => { await document.fonts.ready; });
    await expect(svg).toHaveScreenshot(`${name}.png`, { animations: "disabled" });
  });
}
