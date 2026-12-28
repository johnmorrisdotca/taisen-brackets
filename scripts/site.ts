// Builds the demo pages, scripts, styles and compiled library into ./site for GitHub Pages.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

import { build } from "esbuild";
import { pageProblems } from "@johnmorrisdotca/kazoku-ui/page-frame";

import { publishThumbnails, thumbnailHead, type PackageJson } from "./family-thumbnail.mjs";
import { renderPage } from "./page.ts";

/** What the family's card shows (scripts/screenshots.ts makes it): the words of og:image:alt and of the README's top picture. */
const ALT = "Taisen Brackets: the knockout stage of the 2022 World Cup in two halves that meet at the final, with a round flag for each nation, the scores and Argentina under a cup as champion.";

rmSync("site", { recursive: true, force: true });
mkdirSync("site", { recursive: true });
cpSync("demo", "site", { recursive: true, filter: (from) => !/\.d\.ts$/.test(from) });
// The declarations are for editors, not for a browser.
cpSync("dist", "site/dist", { recursive: true, filter: (from) => !/\.d\.ts$/.test(from) });
// The trophies of the demo: the emblems package's compiled files, loaded one module per emblem.
cpSync("node_modules/@johnmorrisdotca/dougu-sports/dist", "site/dougu-sports", { recursive: true, filter: (from) => !/\.d\.ts$/.test(from) });
// The demo's page carries the family's card in its <head> (og:image, twitter:image, the icon); the three pictures are published beside it.
const pkg = JSON.parse(readFileSync("package.json", "utf8")) as PackageJson;
for (const file of (["index.html", "builder.html", "embed.html"] as const)) {
  const html = renderPage(file);
  const problems = file === "index.html" ? [] : pageProblems(html, { embed: file === "embed.html" });
  if (problems.length > 0) throw new Error(`${file}: ${problems.join(", ")}`);
  writeFileSync(`site/${file}`, file === "index.html" ? html.replace("</head>", `  ${thumbnailHead(pkg, { alt: ALT })}\n</head>`) : html);
}
publishThumbnails(".", "site");
// The family's embed panel for the builder page, as one small module.
await build({
  stdin: { contents: 'import "@johnmorrisdotca/kazoku-ui/embed-panel/define";\n', resolveDir: process.cwd() },
  outfile: "site/embed-panel.js",
  bundle: true,
  format: "esm",
  minify: true,
  logLevel: "silent",
});
console.log("site/ is ready");
