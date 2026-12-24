// The playground, builder and embed pages use the same templates in the Pages build and dev server.
import { readFileSync } from "node:fs";

import { FAMILY_SCRIPT, familyFooter, familyHead, familyHeader, familyUnreviewed } from "@johnmorrisdotca/kazoku-ui/family-template";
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
const SAMPLE_CREDITS = { en: "Sample teams and results are fictional.", ja: "サンプルのチームと試合結果は架空です。" };

/** The words the shared header and footer say for this page, in both languages. The playground below them is English. */
const WORDS = {
  en: {
    pageDocs: "Docs",
    pageApi: "API",
    pitch: "Knockout brackets as SVG, from a list of ties.",
    name: "Taisen (対戦, たいせん) is Japanese for a matchup: two sides facing each other.",
    nameLink: "The name",
    foot: "Brackets as SVG, with no dependencies.",
  },
  ja: {
    pageDocs: "ドキュメント",
    pageApi: "API",
    pitch: "対戦の一覧から、トーナメント表をSVGで描きます。",
    name: "対戦（たいせん）は、二者が向かい合って勝負することです。",
    nameLink: "名前について",
    foot: "SVGでトーナメント表を描きます。依存パッケージはありません。",
  },
};

/** A demo page with its shared header, metadata and credits. */
export function renderPage(file: keyof typeof PAGES) {
  const texts = PAGES[file];
  const embed = file === "embed.html";
  const html = readFileSync(new URL(`../demo/${file}`, import.meta.url), "utf8")
    .replace("<!--frame:header-->", pageHeaderHtml(texts, { home: "./", meta: true }))
    .replace("<!--frame:credits-->", pageCreditsHtml(file === "builder.html" ? SAMPLE_CREDITS : undefined, { href: NOTICE, embed }));
  if (file !== "index.html") return html.replace("<!--frame:head-->", pageHeadHtml(texts));
  return html
    .replace("<!--family:head-->", familyHead({ id, title: pageTitle(texts.en, "en"), description: texts.en.description, ogTitle: undefined, ogDescription: undefined }))
    .replace("<!--family:header-->", familyHeader({ id, links: [{ href: "docs/index.html", say: "pageDocs" }, { href: "api.html", say: "pageApi" }] }))
    .replace("<!--family:unreviewed-->", familyUnreviewed({ id }))
    .replace("<!--family:footer-->", familyFooter({ id }))
    .replace(
      /<!--family:scripts ([\w.-]+)-->/,
      (_, script) => `<script>${FAMILY_SCRIPT}</script>\n<script type="module" src="kazoku-parts.js"></script>\n<script>familyLanguage({ id: ${JSON.stringify(id)}, words: ${JSON.stringify(WORDS)} });</script>\n<script>(function(){var set=function(l){var a=document.querySelector('header [data-say="pageDocs"]');if(a)a.setAttribute("href",l==="ja"?"docs/ja/index.html":"docs/index.html")};set(document.documentElement.lang);document.addEventListener("kazoku-languagechange",function(e){set(e.detail.lang)})})();</script>\n<script type="module" src="${script}"></script>`,
    );
}
