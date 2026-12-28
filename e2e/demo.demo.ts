import { expect, openBoard, test } from "./demo-fixture.ts";

const examples = ["nhl2024", "nhl1984", "nba2024", "nba2024playin", "mlb2022", "mlb2025", "nfl2024", "cfl2024", "mls2024", "poster", "wc2022", "wc1938", "generic32", "twoLegs", "cupGroups", "softballGroups"];

test("the demo draws a bracket and does not scroll sideways", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await expect(page.locator("#stage > svg")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  expect(errors).toEqual([]);
});

test("every example draws, and at the width of the page: a phone gets the tall drawing", async ({ page }, info) => {
  // Fifteen page loads: about 11 s alone, over 30 s in CI with three browsers at once.
  test.setTimeout(120_000);
  const phone = info.project.name.includes("phone");
  for (const key of examples) {
    await page.goto(`/?ex=${key}`);
    const box = await page.locator("#stage > svg").boundingBox();
    expect(box!.width).toBeGreaterThan(200);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    const viewBox = await page.locator("#stage > svg").getAttribute("viewBox");
    const [, , w, h] = viewBox!.split(" ").map(Number);
    if (phone) expect(w).toBe(390);
    else expect(w).toBe(1200);
    if (phone) expect(h).toBeGreaterThan(w);
  }
});

test("the controls change the drawing and the address, and a tap on the gallery opens an example", async ({ page }) => {
  await page.goto("/?ex=wc2022");
  await page.getByRole("button", { name: "Poster", exact: true }).click();
  await expect(page.locator("#stage > svg")).toHaveClass(/taisen/);
  expect(page.url()).toContain("theme=poster");
  await page.getByRole("button", { name: "Square", exact: true }).click();
  await expect(page.locator("#stage")).toHaveAttribute("data-size", "square");
  await page.getByRole("button", { name: "Champion", exact: true }).click();
  await expect(page.locator("#stage > svg")).not.toContainText("CHAMPION");
  await openBoard(page, "examples");
  await page.locator("#gallery button[data-value=nhl2024]").click();
  await expect(page.locator("#stage > svg")).toBeVisible();
  await expect(page.locator("#note")).toContainText("Best-of-seven");
});

test("the table and the call are there, and 44 pixels is the least a control gives a finger", async ({ page, hasTouch }) => {
  await page.goto("/?ex=wc2022");
  await page.locator("#tab-table").click();
  await expect(page.locator("#table table tbody tr")).toHaveCount(16);
  await expect(page.locator("#table-panel")).toBeVisible();
  await page.locator("#tab-call").click();
  await expect(page.locator("#code")).toContainText("drawBracket(wc2022");
  await expect(page.locator("#code-panel")).toBeVisible();
  for (const button of await page.locator("#sport button, #example button, #size button, #view button, #look button, #layout button, #lang button, #bg button, .fam-chip").all()) {
    // A control the example has no use for is hidden (the AT chip outside the columns layout).
    if (!(await button.isVisible())) continue;
    const box = await button.boundingBox();
    if (hasTouch) expect(box!.height).toBeGreaterThanOrEqual(43.5);
  }
});

test("a sport picker opens each sport, and the examples of a sport are its editions", async ({ page }) => {
  await page.goto("/");
  for (const [sport, key, note] of [["NBA", "nba2024", "conferences"], ["NFL", "nfl2024", "Super Bowl"], ["CFL", "cfl2024", "Grey Cup"], ["MLS", "mls2024", "best-of-three"], ["MLB", "mlb2022", "byes"], ["World Cup", "poster", "poster look"]]) {
    await page.locator("#sport").getByRole("button", { name: sport, exact: true }).click();
    await expect(page.locator("#note")).toContainText(note);
    expect(page.url()).toContain(`ex=${key}`);
  }
  await page.locator("#sport").getByRole("button", { name: "NHL", exact: true }).click();
  await expect(page.locator("#example-row")).toBeVisible();
  await page.locator("#example").getByRole("button", { name: "1984, Campbell and Wales" }).click();
  await expect(page.locator("#stage > svg")).toContainText(/clarence campbell conference/i);
});

test("the language switcher changes the rounds, the notes and the countries, and is remembered", async ({ page }) => {
  await page.goto("/?ex=wc2022");
  const terms = { fr: ["HUITIÈMES DE FINALE", "Argentine"], ja: ["ラウンド16", "アルゼンチン"], es: ["OCTAVOS DE FINAL", "Argentina"], de: ["ACHTELFINALE", "Argentinien"] };
  for (const [code, [round, country]] of Object.entries(terms)) {
    await page.locator("#lang").locator(`button[data-value=${code}]`).click();
    await expect(page.locator("#stage > svg")).toHaveAttribute("lang", code);
    await expect(page.locator("#stage > svg")).toContainText(round);
    await expect(page.locator("#stage > svg")).toContainText(country);
    expect(page.url()).toContain(`lang=${code}`);
  }
  // The choice is kept: a visit with no `lang` in the address opens in German.
  await page.goto("/?ex=poster");
  await expect(page.locator("#stage > svg")).toHaveAttribute("lang", "de");
  await expect(page.locator("#stage > svg")).toContainText("SIEGER");
  await expect(page.locator("#table table")).toHaveAttribute("lang", "de");
  await page.locator("#lang").locator("button[data-value=en]").click();
  await page.goto("/?ex=poster");
  await expect(page.locator("#stage > svg")).toHaveAttribute("lang", "en");
});

test("a league's champion gets its emblem, which the Trophy switch and style choice change, and a made-up bracket has none", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/?ex=nhl2024");
  const emblem = page.locator("#stage > svg .tb-emblem");
  await expect(emblem).toBeVisible();
  await expect(page.locator("#code")).toContainText("LEAGUE_EMBLEMS.nhl");
  await page.locator("#estyle").getByRole("button", { name: "Line", exact: true }).click();
  expect(page.url()).toContain("estyle=line");
  await expect(emblem).toBeVisible();
  await page.getByRole("button", { name: "Trophy", exact: true }).click();
  await expect(emblem).toHaveCount(0);
  for (const key of ["nba2024", "mlb2022", "nfl2024", "cfl2024", "mls2024", "wc2022", "poster"]) {
    await page.goto(`/?ex=${key}`);
    await expect(page.locator("#stage > svg .tb-emblem")).toBeVisible();
  }
  await page.goto("/?ex=generic32");
  await expect(page.locator("#stage > svg")).toBeVisible();
  await expect(page.locator("#stage > svg .tb-emblem")).toHaveCount(0);
  await expect(page.locator("#trophy-chip")).toBeHidden();
  expect(errors).toEqual([]);
});

// A one-pixel PNG, the picture a visitor "uploads" below.
const PIXEL = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==", "base64");

test("the background picker: every example opens on its own, twenty-five presets, custom colours, and a picture read in the browser", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/?ex=nhl2024");
  const svg = page.locator("#stage > svg");
  await expect(page.locator("#bg .swatch:not(.swatch-text)")).toHaveCount(25);
  await expect(page.locator("#bg button[data-value=auto]")).toHaveAttribute("aria-pressed", "true");
  await expect(svg.locator("g[clip-path]").first()).toBeAttached();
  await expect(page.locator("#code")).toContainText('"background": "ice"');
  for (const name of ["hardwood", "pitch", "carbon"]) {
    await page.locator(`#bg button[data-value=${name}]`).click();
    await expect(page.locator(`#bg button[data-value=${name}]`)).toHaveAttribute("aria-pressed", "true");
    expect(page.url()).toContain(`bg=${name}`);
    await expect(page.locator("#code")).toContainText(`"background": "${name}"`);
  }
  await page.locator("#bg button[data-value=plain]").click();
  await expect(svg.locator("g[clip-path]")).toHaveCount(0);
  await expect(page.locator("#bg-custom")).toBeHidden();
  await page.locator("#bg button[data-value=custom]").click();
  await expect(page.locator("#bg-custom")).toBeVisible();
  await page.locator("#bg-c0").fill("#112233");
  await expect(svg).toContainText("");
  expect(await svg.evaluate((el) => el.outerHTML.includes("#112233"))).toBe(true);
  expect(page.url()).toContain("bg=custom");
  await page.locator("#bg button[data-value=image]").click();
  await expect(page.locator("#bg-image")).toBeVisible();
  await page.locator("#bg-file").setInputFiles({ name: "pixel.png", mimeType: "image/png", buffer: PIXEL });
  await expect(svg.locator("image[href^='data:image/png']").first()).toBeAttached();
  await expect(page.locator("#bg-file-note")).toContainText("not uploaded");
  await page.locator("#bg-fit").selectOption("contain");
  await expect(svg.locator("image").first()).toHaveAttribute("preserveAspectRatio", /meet/);
  // The gallery of all twenty-five is drawn when it comes into view.
  await openBoard(page, "backgrounds");
  await expect(page.locator("#bg-gallery button")).toHaveCount(25);
  await page.locator("#bg-gallery button[data-value=ice]").click();
  await expect(page.locator("#bg button[data-value=ice]")).toHaveAttribute("aria-pressed", "true");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  expect(errors).toEqual([]);
});

// One test a language, so that they run side by side and each has its own time: all of them in one test took four minutes on a slow runner (WebKit at a phone's width) and timed out.
for (const code of ["fr", "ja", "es", "de", "zh-Hans", "zh-Hant", "ko"]) {
  test(`every example follows the language (${code}), and none overflows the page`, async ({ page }) => {
    // One page load for each example: a slow runner needs more than the default thirty seconds.
    test.setTimeout(240_000);
    for (const key of examples) {
      await page.goto(`/?ex=${key}&lang=${code}`);
      await expect(page.locator("#stage > svg")).toHaveAttribute("lang", code);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    }
  });
}

// MODULES-113 (2026-11-02): Keep the bracket's table and call beside its picture and use one switch for the road cards so readers can reach them without scrolling to the foot of the page or opening each card.
test("the bracket's picture, table and call are three tabs in one place, and no road card holds a fold", async ({ page }) => {
  await page.goto("/?ex=wc2022");
  await expect(page.locator("#stage > svg")).toBeVisible();
  await expect(page.locator("#table-panel")).toBeHidden();
  await expect(page.locator("#code-panel")).toBeHidden();
  // The tabs are beside the picture: the table and the call open where the picture was, not at the foot of the page.
  const below = async (id: string) => { const tabs = await page.locator("#viewtabs").boundingBox(), box = await page.locator(id).boundingBox(); return box!.y - (tabs!.y + tabs!.height); };
  expect(await below("#stage")).toBeLessThan(40);
  await page.locator("#tab-table").click();
  await expect(page.locator("#stage")).toBeHidden();
  expect(await below("#table-panel")).toBeLessThan(40);
  await expect(page.locator("#tab-table")).toHaveAttribute("aria-selected", "true");
  await page.locator("#tab-table").focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.locator("#code-panel")).toBeVisible();
  await expect(page.locator("#tab-call")).toHaveAttribute("aria-selected", "true");
  await page.locator("#tab-picture").click();
  await expect(page.locator("#stage > svg")).toBeVisible();
  // Nothing on the page folds open.
  await expect(page.locator("details, summary")).toHaveCount(0);
  await expect(page.locator("#road-cards [aria-expanded]")).toHaveCount(0);
});

test("the boards are shown one at a time on their own tab, from a button or from an old address", async ({ page }) => {
  await page.goto("/#medals");
  await expect(page.locator("#medals")).toBeVisible();
  await expect(page.locator("#boards-all > section:visible")).toHaveCount(1);
  for (const button of await page.locator("[data-panel]").all()) {
    await button.click();
    const name = await button.getAttribute("data-panel");
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator(`#${name}`)).toBeVisible();
    await expect(page.locator("#boards-all > section:visible")).toHaveCount(1);
    await expect(page).toHaveURL(new RegExp(`#${name}$`));
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), name ?? "").toBe(true);
  }
});
