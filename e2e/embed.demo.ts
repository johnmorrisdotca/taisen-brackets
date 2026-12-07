// The embed page draws the bracket from its address and shows the compact credit link.
import { expect, test } from "./demo-fixture.ts";

test("the embed page draws a bracket from its address and shows its credit link", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/embed.html?look=road&theme=dark&locale=ja&size=square&title=Aurora%20Cup");
  const svg = page.locator("#bracket > svg");
  await expect(svg).toBeVisible();
  await expect(svg).toHaveAttribute("lang", "ja");
  await expect(page.locator("html")).toHaveAttribute("lang", "ja");
  const credits = page.locator("kazoku-page-credits[embed]");
  await expect(credits.getByRole("link")).toHaveAttribute("target", "_blank");
  await expect(credits.getByRole("link")).toContainText("データと出典");
  await expect(page.locator("body > *:not(script)")).toHaveCount(2);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  expect(errors).toEqual([]);
});

test("the embed page tells the page around it when the bracket is drawn, and takes the address after a #", async ({ page }) => {
  await page.goto("/embed.html");
  const message = await page.evaluate(
    () =>
      new Promise((resolve) => {
        window.addEventListener("message", (event) => resolve(event.data), { once: true });
        const frame = document.createElement("iframe");
        frame.id = "frame";
        frame.style.cssText = "width:640px;height:360px;border:0";
        frame.src = "/embed.html#look=road&size=wide";
        document.body.append(frame);
      }),
  );
  expect(message).toEqual({ taisen: "load" });
  await expect(page.frameLocator("#frame").locator("#bracket > svg")).toBeVisible();
});
