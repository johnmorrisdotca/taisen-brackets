// The playground, builder and embed pages use the same templates in the Pages build and dev server.
import { readFileSync } from "node:fs";

import { FAMILY_SCRIPT, familyFooter, familyHead, familyHeader, familyUnreviewed, withFamilyTabs } from "@johnmorrisdotca/kazoku-ui/family-template";
import { pageCreditsHtml, pageHeadHtml, pageHeaderHtml, pageTitle } from "@johnmorrisdotca/kazoku-ui/page-frame";

const id = "taisen-brackets";
const NOTICE = "https://github.com/johnmorrisdotca/taisen-brackets/blob/main/NOTICE.md";
const NAME = "Taisen Brackets 対戦";
const PAGES = {
  "index.html": {
    en: { name: NAME, what: "Knockout brackets as SVG", description: "Knockout brackets as SVG strings: halves that meet at the final, series, two legs, replays, byes, a third-place match, light, dark and a gold-on-navy poster look. Zero dependencies." },
    ja: { name: NAME, what: "SVGのトーナメント表", description: "シリーズ戦、ホーム・アンド・アウェー、再試合、不戦勝、3位決定戦を含むトーナメント表をSVGで描けます。ライト、ダーク、ポスターの表示を選べます。" },
  },
  "builder.html": {
    en: { name: NAME, what: "Build a bracket and copy the code", description: "Choose the number of teams, the size, the look, the theme, the layout and a background, see the bracket, and copy the code that draws it." },
    ja: { name: NAME, what: "トーナメント表の作成とコードのコピー", description: "チーム数、サイズ、スタイル、テーマ、レイアウト、背景を選び、トーナメント表を確認して描画コードをコピーできます。" },
  },
  "embed.html": {
    en: { name: NAME, what: "Embedded bracket", description: "An embeddable knockout bracket that takes its settings from the page address." },
    ja: { name: NAME, what: "埋め込み用トーナメント表", description: "ページのURLで設定を指定できる、埋め込み用のトーナメント表です。" },
  },
};
const CREDITS = JSON.parse(readFileSync(new URL("../docs/site.json", import.meta.url), "utf8")).credits as { en: string; ja: string; href: string };
const SAMPLE_CREDITS = { en: "Sample teams and results are fictional.", ja: "サンプルのチームと試合結果は架空です。" };

/** The words the shared header and footer say for these pages, in both languages. */
const WORDS = {
  en: {
    homePage: "Playground",
    pageDocs: "Docs",
    pageApi: "API",
    pitch: "Knockout brackets as SVG, from a list of ties.",
    name: "Taisen (対戦, たいせん) is Japanese for a matchup: two sides facing each other.",
    nameLink: "The name",
    foot: "Brackets as SVG, with no dependencies.",
  },
  ja: {
    homePage: "試してみる",
    pageDocs: "ドキュメント",
    pageApi: "API",
    pitch: "対戦の一覧から、トーナメント表をSVGで描きます。",
    name: "対戦（たいせん）は、二者が向かい合って勝負することです。",
    nameLink: "名前について",
    foot: "SVGでトーナメント表を描きます。依存パッケージはありません。",
  },
};

/** A demo page with the family's header, tabs, metadata, footer and credits. */
export function renderPage(file: keyof typeof PAGES) {
  const texts = PAGES[file];
  const html = readFileSync(new URL(`../demo/${file}`, import.meta.url), "utf8");
  if (file === "embed.html") {
    return html
      .replace("<!--frame:head-->", pageHeadHtml(texts))
      .replace("<!--frame:credits-->", pageCreditsHtml(undefined, { href: NOTICE, embed: true }));
  }
  const builder = file === "builder.html";
  const title = pageTitle(texts.en, "en");
  const links = [...(builder ? [{ href: "index.html", say: "homePage" }] : []), { href: "docs/index.html", say: "pageDocs" }, { href: "api.html", say: "pageApi" }];
  const page = html
    .replace("<!--family:head-->", familyHead({ id, title, description: texts.en.description, ogTitle: undefined, ogDescription: undefined })
      .replace("<title>", `<title data-text-en="${title}" data-text-ja="${pageTitle(texts.ja, "ja")}">`))
    .replace("<!--family:header-->", familyHeader({ id, links }))
    .replace("<!--frame:header-->", pageHeaderHtml(texts, { home: "./", meta: true }))
    .replace("<!--frame:credits-->", pageCreditsHtml(SAMPLE_CREDITS, { href: NOTICE }))
    .replace("<!--family:unreviewed-->", familyUnreviewed({ id }))
    .replace("<!--family:footer-->", familyFooter({ id, credits: CREDITS.en, creditsJa: CREDITS.ja, creditsHref: CREDITS.href }))
    .replace(
      /<!--family:scripts ([\w.-]+)-->/,
      (_, script) => `<script>${FAMILY_SCRIPT}</script>\n<script type="module" src="kazoku-parts.js"></script>\n<script>familyLanguage({ id: ${JSON.stringify(id)}, words: ${JSON.stringify(WORDS)} });</script>\n<script>(function(){var set=function(l){document.querySelectorAll('header [data-say="pageDocs"]').forEach(function(a){a.setAttribute("href",l==="ja"?"docs/ja/index.html":"docs/index.html")})};set(document.documentElement.lang);document.addEventListener("kazoku-languagechange",function(e){set(e.detail.lang)})})();</script>\n<script type="module" src="${script}"></script>`,
    );
  if (builder) return page;
  return withFamilyTabs(page, { id, own: [{ id: "boards-all", en: "Boards", ja: "ボード" }], docs: "docs/index.html", api: "api.html" });
}
