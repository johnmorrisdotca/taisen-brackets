<p align="center"><a href="https://johnmorrisdotca.github.io/taisen-brackets/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/taisen-brackets/main/docs/images/thumbnail-dark.png"><img src="https://raw.githubusercontent.com/johnmorrisdotca/taisen-brackets/main/docs/images/thumbnail.png" alt="Taisen Brackets: the knockout stage of the 2022 World Cup in two halves that meet at the final, with a round flag for each nation, the scores and Argentina under a cup as champion." width="1200"></picture></a></p>

<h1 align="center">Taisen Brackets <sub>対戦</sub></h1>

<p align="center"><strong>Knockout brackets as SVG, from a list of ties.</strong><br>
Give it the games, series, two-legged ties or replays of a tournament and it works out the rounds, the halves, the byes and who feeds whom, then draws the bracket: two halves that meet at the final, or one tree left to right, wide, square or tall for a phone, in light, dark or a gold-on-navy poster look, with each team's logo or round flag, the champion in the centre, and a table for readers the drawing does not serve. NHL, NBA, MLB, NFL, CFL, MLS and World Cup formats by era, in every built-in language. One function, no dependencies.</p>

<p align="center" lang="ja">大会の試合、シリーズ、2試合制の対戦、再試合を渡すと、ラウンド、左右の半分、不戦勝、どの対戦がどこへ進むかを計算して、トーナメント表を描きます。決勝で出会う2つの半分、または左から右への1本のツリーで、横長、正方形、スマートフォン向けの縦長があります。ライト、ダーク、紺地に金のポスター風の見た目を選べ、各チームのロゴや丸い旗、中央の優勝者、図を使わない人のための表も付きます。NHL、NBA、MLB、NFL、CFL、MLS、ワールドカップの時代ごとの方式を、組み込みのどの言語でも表示できます。1つの関数で使え、依存パッケージはありません。</p>

<p align="center">
  <a href="https://github.com/johnmorrisdotca/taisen-brackets/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/johnmorrisdotca/taisen-brackets/actions/workflows/ci.yml/badge.svg"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/taisen-brackets"><img alt="npm" src="https://img.shields.io/npm/v/@johnmorrisdotca/taisen-brackets?color=2f5d4a"></a>
  <a href="./LICENSE"><img alt="MIT licence" src="https://img.shields.io/badge/licence-MIT-2f5d4a"></a>
  <img alt="No dependencies" src="https://img.shields.io/badge/dependencies-0-2f5d4a">
  <img alt="TypeScript" src="https://img.shields.io/badge/types-TypeScript-3178c6">
</p>

<p align="center"><a href="https://johnmorrisdotca.github.io/taisen-brackets/"><strong>Open the demo →</strong></a> · <a href="./docs/layout.md">Layout</a> · <a href="./docs/layouts.md">Layouts</a> · <a href="./docs/every-sport.md">Every sport</a> · <a href="./docs/drawing.md">Drawing</a> · <a href="./docs/road.md">Road to the final</a> · <a href="./docs/backgrounds.md">Backgrounds</a> · <a href="./docs/judo.md">Judo</a> · <a href="./docs/rankings.md">Rankings</a> · <a href="./docs/medals.md">Medal table</a> · <a href="./docs/broadcast.md">Broadcast boards</a> · <a href="./docs/formats.md">Formats</a> · <a href="./docs/compare.md">How it compares</a></p>

<p align="center">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/taisen-brackets/main/docs/images/hero-desk-dark.webp">
<img alt="The 2022 World Cup knockout: two halves of eight teams meeting at the final in the centre, with Argentina's round flag and the word Champion above it and the third-place match below. Each box has both teams' round flags, abbreviations and scores, with penalties in brackets." src="https://raw.githubusercontent.com/johnmorrisdotca/taisen-brackets/main/docs/images/hero-desk-light.webp" width="720">
</picture>
</p>

## The best of it / 見どころ

The animations use the demo data and are made with `pnpm animations` and `pnpm images`. In the demo, hover or tap to play, or use Play and Pause. Brackets of every sport and layout are in [Every sport](./docs/every-sport.md) and [Layouts](./docs/layouts.md).

動く画像はデモのデータを使い、`pnpm animations` と `pnpm images` で作っています。デモでは、ポインターを重ねるかタップすると再生します。再生と一時停止のボタンもあります。すべての競技とレイアウトのトーナメント表は、[すべての競技（英語）](./docs/every-sport.md)と[レイアウト（英語）](./docs/layouts.md)にあります。

### A bracket filling in, game by game / 1試合ごとに埋まっていくトーナメント表

<p align="center">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/taisen-brackets/main/docs/images/hero-fill-dark.webp">
<img alt="The 2022 World Cup knockout filling in game by game: sixteen teams in two halves on a pitch, the round of 16 results coming in one after another, then the quarter-finals and the semi-finals, and at the end the final and the third-place match, with Argentina's round flag, a trophy and the word Champion in the centre." src="https://raw.githubusercontent.com/johnmorrisdotca/taisen-brackets/main/docs/images/hero-fill-light.webp" width="760">
</picture>
</p>

The same `drawBracket` call, drawn again after each game with the ties not yet played empty and the feeding tie named; the demo opens on the finished bracket and plays it from the first game when the pointer is over it.

同じ `drawBracket` の呼び出しを、試合のたびに描き直しています。まだ行われていない対戦は空欄にして、どの対戦から勝ち上がるかを示します。デモは完成したトーナメント表で始まり、ポインターを重ねると最初の試合から再生します。

### More pictures / そのほかの画像

The judo scoreboard, rankings, broadcast boards, the medal table and the road look each have pictures in [More pictures](docs/guides/showcase.md).

柔道のスコアボード、ランキング、放送用ボード、メダル表、「road」の見た目は、[そのほかの画像](docs/guides/ja/showcase.md)に画像があります。

### Every size and look / すべての大きさと見た目

Wide, square, a card for a post and a tall one for a phone, in light, dark or a gold-on-navy poster look; [Every sport](./docs/every-sport.md) has the same bracket drawn for the NHL, NBA, MLB, NFL, CFL, MLS and the World Cup.

横長、正方形、投稿用のカード、スマートフォン向けの縦長があり、ライト、ダーク、紺地に金のポスター風の見た目を選べます。[すべての競技（英語）](./docs/every-sport.md)では、同じトーナメント表を NHL、NBA、MLB、NFL、CFL、MLS、ワールドカップ向けに描いています。

<table align="center">
<tr>
<td align="center" valign="top">
<img alt="The poster look: the 2026 World Cup knockout of 32 nations as round flags on dark navy joined by gold lines, Spain's flag in the centre above the word Champion." src="https://raw.githubusercontent.com/johnmorrisdotca/taisen-brackets/main/docs/images/poster-desk.webp" width="470"><br><em>The poster look: flags only, gold on navy (the 2026 World Cup).<br>ポスター風の見た目：旗だけを、紺地に金で描きます（2026年ワールドカップ）。</em>
</td>
<td align="center" valign="top">
<img alt="The 2022 World Cup on a phone: the champion at the top, then the rounds as rows, the first round at the top and at the bottom, the final in the middle, and the third-place match at the foot." src="https://raw.githubusercontent.com/johnmorrisdotca/taisen-brackets/main/docs/images/phone-light.webp" width="190"><br><em>On a phone the rounds are rows.<br>スマートフォンでは、ラウンドが行になります。</em>
</td>
</tr>
</table>

## Layouts / レイアウト

`layout` draws the same ties another way: the default, `"tree"`, is the bracket above; the others are `"rows"`, `"shields"`, `"update"`, `"columns"`, `"playin"`, `"series"`, `"groups"` and `"picture"` (the postseason picture: logo tiles with their seeds, the result beside each pair, the length of each series under its column). Each takes the `background`, both looks, every size, every built-in language, `href` links, seeds, codes, flags and logos, and a team with no picture is its tile. [docs/layouts.md](./docs/layouts.md) has the options and what each needs.

`layout` は同じ対戦を別の形で描きます。既定の `"tree"` は上のトーナメント表です。ほかに `"rows"`、`"shields"`、`"update"`、`"columns"`、`"playin"`、`"series"`、`"groups"`、`"picture"`（ポストシーズンの全体図：シード順位を添えたロゴのタイル、各組の横に結果、各列の下にシリーズの試合数）があります。どれも `background`、両方の見た目、すべての大きさ、組み込みの言語、`href` のリンク、シード順位、コード、旗、ロゴに対応し、画像のないチームはタイルになります。オプションと、それぞれに必要なものは [docs/layouts.md](./docs/layouts.md)（英語）にあります。

## Backgrounds / 背景

`background` draws a poster background under the bracket: a gradient, a glow, a pattern or the markings of a playing surface, all drawn in code, each in a dark and a light variant. The text, the lines, the boxes and the marks take the colours that read over it. The plain colour stays the default.

`background` は、トーナメント表の下にポスター風の背景を描きます。グラデーション、光、模様、競技場の線などで、すべてコードで描き、それぞれに暗い版と明るい版があります。文字、線、ボックス、マークは、その上で読める色になります。既定は無地の色のままです。

<p align="center">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/taisen-brackets/main/docs/images/backgrounds-dark.webp">
<img alt="The built-in backgrounds in a grid, each behind a different bracket: midnight, crimson, royal, emerald, pitch, ice, hardwood, infield, turf, ball-panels, swirl, waves, glow, floodlights, confetti, carbon, aurora, sunburst, chevrons, halftone, argyle, contour, stardust, mesh and spotlight." src="https://raw.githubusercontent.com/johnmorrisdotca/taisen-brackets/main/docs/images/backgrounds-light.webp" width="900">
</picture>
</p>

Each background is listed, with what it is for, in [layouts, looks and backgrounds](./docs/guides/layouts-and-looks.md#backgrounds) and [docs/backgrounds.md](./docs/backgrounds.md).

すべての背景と、それぞれの使いどころは、[レイアウト、見た目、背景](./docs/guides/ja/layouts-and-looks.md#背景)と [docs/backgrounds.md](./docs/backgrounds.md)（英語）にあります。

```js
import { drawBracket } from "@johnmorrisdotca/taisen-brackets";

const ties = [
  { sides: ["VAN", "NSH"], score: [4, 3], round: 1, seeds: ["P1", "WC2"] },
  { sides: ["EDM", "LAK"], score: [1, 2], round: 1, seeds: ["P2", "P3"] },
  { sides: ["VAN", "LAK"], score: [2, 1], round: 2 },
];

// A preset by name; with `theme: "auto"` (the default) both variants are drawn and the page's own light or dark shows the right one.
const ice = drawBracket(ties, { look: "road", background: "ice", seeds: true });

// A preset, tuned: your own colours, the angle, how strong the pattern is, a seed for the scattered parts.
const mine = drawBracket(ties, { look: "road", theme: "dark", background: { preset: "swirl", colors: ["#10203a", "#3a1060", "#ff7ac8", "#6ae0ff"], angle: 135, intensity: 0.8 } });

// Your own picture, under a veil (http(s), relative or data:image/ only).
const photo = drawBracket(ties, { look: "road", theme: "dark", background: { image: "stadium.jpg", fit: "cover", dim: 0.55 } });

console.log(ice.includes("tb-bgd"), mine.includes("#ff7ac8"), photo.includes('<image href="stadium.jpg"')); // true true true
```

In the road look, `seeds: true` writes a small tag (`P1`, `WC2`) beside each team's mark, `codes: true` its three letters under the mark in a box of marks, `vs: true` a "v" between the two marks, and a team with no flag or logo is a tile with its letters. [docs/backgrounds.md](./docs/backgrounds.md) has the options, the contrast rules and the module the other packages of the family share.

「road」の見た目では、`seeds: true` で各チームのマークの横に小さな札（`P1`、`WC2`）を付け、`codes: true` でマークのボックスの中にマークの下の3文字を書き、`vs: true` で2つのマークの間に「v」を入れます。旗もロゴもないチームは、文字の入ったタイルになります。オプション、色の差の決まり、ファミリーのほかのパッケージと共有するモジュールは、[docs/backgrounds.md](./docs/backgrounds.md)（英語）にあります。

## In 30 seconds / 30秒で始める

```sh
npm install @johnmorrisdotca/taisen-brackets
```

```js
import { drawBracket } from "@johnmorrisdotca/taisen-brackets";

const svg = drawBracket([
  { sides: ["Aurora", "Harbour"], score: [2, 1], date: "2026-06-01" },
  { sides: ["Cascade", "Delta"], score: [0, 1], date: "2026-06-01" },
  { sides: ["Aurora", "Delta"], score: [3, 3], extraTime: true, pens: [4, 2], date: "2026-06-08" },
]);

console.log(svg.startsWith("<svg")); // true
```

Put the string in a page (`element.innerHTML = svg`), write it to a file, or send it from a server: it is plain SVG, with no script and no network. A tie names its two sides and, when it has been played, its score; which tie feeds which, the rounds, the halves and the champion are worked out from who plays whom.

この文字列をページに入れる（`element.innerHTML = svg`）か、ファイルに書き出すか、サーバーから送ります。ふつうの SVG で、スクリプトもネットワーク通信もありません。対戦には2つのチームを書き、試合が終わっていればスコアも書きます。どの対戦がどこへ進むか、ラウンド、左右の半分、優勝者は、誰と誰が対戦したかから計算します。

## Features / 機能

A list of ties is enough: rounds, halves, byes and the champion are worked out, then drawn in the size, look and language you choose, with no dependencies. [Features](docs/guides/features.md) describes each one.

対戦の一覧があれば十分です。ラウンド、左右の半分、不戦勝、優勝者を計算し、選んだ大きさ、見た目、言語で描きます。依存パッケージはありません。それぞれの説明は[機能](docs/guides/ja/features.md)にあります。

## Every way to use it / 使い方のいろいろ

The [demo](https://johnmorrisdotca.github.io/taisen-brackets/), the [docs](https://johnmorrisdotca.github.io/taisen-brackets/docs/) (English and Japanese) and the [embed page](https://johnmorrisdotca.github.io/taisen-brackets/embed.html). Each way below is a tested file in [`examples/`](./examples) (`pnpm test:usage`).

[デモ](https://johnmorrisdotca.github.io/taisen-brackets/)、[ドキュメント](https://johnmorrisdotca.github.io/taisen-brackets/docs/)（英語と日本語）、[埋め込みのページ](https://johnmorrisdotca.github.io/taisen-brackets/embed.html)があります。下の使い方はどれも、[`examples/`](./examples) にあるテスト済みのファイルです（`pnpm test:usage`）。

Guides: [script tag](./docs/guides/html-and-cdn.md), [Vite and webpack](./docs/guides/bundlers.md), [React, Vue, Svelte, Angular](./docs/guides/frameworks.md), [iframe](./docs/guides/embed-in-an-iframe.md), [TypeScript and Node](./docs/guides/typescript-and-node.md).

ガイド：[script タグ](./docs/guides/ja/html-and-cdn.md)、[Vite と webpack](./docs/guides/ja/bundlers.md)、[React、Vue、Svelte、Angular](./docs/guides/ja/frameworks.md)、[iframe](./docs/guides/ja/embed-in-an-iframe.md)、[TypeScript と Node](./docs/guides/ja/typescript-and-node.md)。

## Guides / ガイド

The [documentation site](https://johnmorrisdotca.github.io/taisen-brackets/docs/) publishes guides in [English and Japanese](./docs/guides/ja/) and a reference for every export. `pnpm docs:check` checks the guides, API reference and runnable examples.

[ドキュメントサイト](https://johnmorrisdotca.github.io/taisen-brackets/docs/)では、[英語と日本語](./docs/guides/ja/)のガイドと、公開しているものすべてのリファレンスを読めます。`pnpm docs:check` は、ガイド、API リファレンス、実行できる例を確かめます。

| Guide / ガイド | What it is for / 内容 |
| --- | --- |
| [Getting started](./docs/guides/getting-started.md)<br>[はじめに](./docs/guides/ja/getting-started.md) | A bracket from a list of games, a size and a look, and a table for the reader the picture does not serve.<br>試合の一覧から作るトーナメント表、大きさと見た目、図を使わない人のための表。 |
| [Ties and results](./docs/guides/ties-and-results.md)<br>[対戦と結果](./docs/guides/ja/ties-and-results.md) | A game, a series, two legs, a replay, a shoot-out; a flat list of games; reading a result yourself.<br>1試合、シリーズ、2試合制、再試合、PK 戦。試合の一覧。結果を自分で読み取る方法。 |
| [A bracket for any number of teams](./docs/guides/any-number-of-teams.md)<br>[何チームでも作れるトーナメント表](./docs/guides/ja/any-number-of-teams.md) | `singleElimination`, seeds and byes, carrying results forward, naming the tree yourself.<br>`singleElimination`、シードと不戦勝、勝ち上がりの反映、ツリーを自分で指定する方法。 |
| [Layouts, looks and backgrounds](./docs/guides/layouts-and-looks.md)<br>[レイアウト、見た目、背景](./docs/guides/ja/layouts-and-looks.md) | Size and shape, theme, the road look, the layouts and the backgrounds.<br>大きさと形、テーマ、「road」の見た目、レイアウト、背景。 |
| [Formats by era](./docs/guides/formats-by-era.md)<br>[時代ごとの方式](./docs/guides/ja/formats-by-era.md) | The NHL, NBA, MLB, NFL, CFL, MLS and World Cup rounds in the seasons covered.<br>対応しているシーズンの NHL、NBA、MLB、NFL、CFL、MLS、ワールドカップのラウンド。 |
| [Marks, flags, the champion and its trophy](./docs/guides/marks-flags-and-trophies.md)<br>[マーク、旗、優勝者とトロフィー](./docs/guides/ja/marks-flags-and-trophies.md) | Your marks, safe by construction; flags and emblems as plug-ins; links on boxes.<br>作りの上で安全な自分のマーク、プラグインとして使う旗とエンブレム、ボックスのリンク。 |
| [The road to the final](./docs/guides/road-to-the-final.md)<br>[決勝までの道](./docs/guides/ja/road-to-the-final.md) | The two finalists and the way each came, from a tournament or from two paths.<br>決勝に進んだ2チームと、それぞれの勝ち上がり。トーナメント全体からでも、2つの道からでも作れます。 |
| [Languages and accessibility](./docs/guides/languages-and-accessibility.md)<br>[言語とアクセシビリティ](./docs/guides/ja/languages-and-accessibility.md) | The built-in languages and your own; what a screen reader gets.<br>組み込みの言語と自分の言語。画面読み上げに伝わるもの。 |
| [Judo, rankings, medals and boards](./docs/guides/judo-rankings-and-boards.md)<br>[柔道、ランキング、メダル、画面](./docs/guides/ja/judo-rankings-and-boards.md) | The other graphics around a tournament.<br>トーナメントまわりのそのほかの図。 |
| [Architecture](./docs/guides/architecture.md)<br>[設計](./docs/guides/ja/architecture.md) | The pipeline and its rules, and the checks that keep them true.<br>処理の流れと決まり、それを守る確認。 |
| [Troubleshooting](./docs/guides/troubleshooting.md)<br>[困ったとき](./docs/guides/ja/troubleshooting.md) | The tree is wrong, a score is the wrong way round, a flag does not appear.<br>ツリーが違う、スコアが逆になる、旗が出ない。 |
| [Upgrading](./docs/guides/upgrading.md)<br>[アップグレード](./docs/guides/ja/upgrading.md) | How to check an upgrade, stored drawings, and what each release changed.<br>アップグレードの確かめ方、保存した図、各リリースの変更。 |
| [Features](./docs/guides/features.md)<br>[機能](./docs/guides/ja/features.md) | Each feature, one at a time.<br>機能を1つずつ説明。 |
| [More pictures](./docs/guides/showcase.md)<br>[そのほかの画像](./docs/guides/ja/showcase.md) | Judo, rankings, broadcast boards, the medal table and the road look.<br>柔道、ランキング、放送用ボード、メダル表、「road」の見た目。 |
| [More examples](./docs/guides/examples.md)<br>[そのほかの例](./docs/guides/ja/examples.md) | Two legs, byes, flat lists of games, looks, links, flags and more, each with code.<br>2試合制、不戦勝、試合の一覧、見た目、リンク、旗などを、コード付きで。 |
| [API by task](./docs/guides/api.md)<br>[目的別の API](./docs/guides/ja/api.md) | The functions and constants, grouped by what they are for.<br>関数と定数を、目的ごとにまとめています。 |
| [Sports, versions and limits](./docs/guides/reference.md)<br>[競技、バージョン、制限](./docs/guides/ja/reference.md) | The leagues covered, what each version number changes and what is not drawn.<br>対応しているリーグ、バージョン番号ごとに変わること、描けないもの。 |

## Use it in your project / プロジェクトで使う

### Install / インストール

```sh
npm install @johnmorrisdotca/taisen-brackets
# or: pnpm add @johnmorrisdotca/taisen-brackets
# or: yarn add @johnmorrisdotca/taisen-brackets
```

It is ESM, and `require` works on Node 22.12 and later. It needs no DOM: the functions return strings. The entry points: `@johnmorrisdotca/taisen-brackets` (everything), `/layout` (the layout and the helpers, no drawing), `/presets` (the formats), `/road` (the road to the final), `/backgrounds` (the backgrounds on their own) and `/tags` (search by kind).

ES モジュールで、Node 22.12 以降では `require` も使えます。DOM は不要で、関数は文字列を返します。エントリーポイントは、`@johnmorrisdotca/taisen-brackets`（すべて）、`/layout`（レイアウトと補助の関数。描画はなし）、`/presets`（方式）、`/road`（決勝までの道）、`/backgrounds`（背景だけ）、`/tags`（種類で検索）です。

### Search by kind / 種類で検索する

```ts
import { findPresets } from "@johnmorrisdotca/taisen-brackets/tags";

console.log(findPresets("two-legged ties soccer").length); // 5
console.log(findPresets("競技面の背景").map((hit) => hit.kind === "background" && hit.background)); // [ 'pitch', 'ice', 'hardwood', 'infield', 'turf' ]
```

`findPresets` searches the built-in formats, layouts and backgrounds by name or kind. A kind can be named in English, French, Japanese, Spanish, German, Simplified or Traditional Chinese or Korean, and `TAGS` lists them.

`findPresets` は、組み込みの方式、レイアウト、背景を名前や種類で探します。種類は英語、フランス語、日本語、スペイン語、ドイツ語、中国語の簡体字と繁体字、韓国語で指定でき、`TAGS` に一覧があります。

## Examples / 使用例

### A bracket from its ties / 対戦からトーナメント表を作る

A matchup is two `sides` (a team's id, or a whole team) and, once played, the result. Teams can be listed once, with names, marks and groups; a side named by an id that is not listed is a team of that name.

対戦（matchup）は2つの `sides`（チームの id、またはチームそのもの）と、試合後の結果です。チームは名前、マーク、グループと一緒に一度だけ一覧にできます。一覧にない id で指定した側は、その名前のチームになります。

```js
import { drawBracket, layoutBracket } from "@johnmorrisdotca/taisen-brackets";

const teams = [
  { id: "NED", name: "Netherlands" }, { id: "ARG", name: "Argentina" },
  { id: "CRO", name: "Croatia" }, { id: "BRA", name: "Brazil" },
];
const matchups = [
  { sides: ["NED", "ARG"], score: [2, 2], extraTime: true, pens: [3, 4], date: "2022-12-09" },
  { sides: ["CRO", "BRA"], score: [1, 1], extraTime: true, pens: [4, 2], date: "2022-12-09" },
  { sides: ["ARG", "CRO"], score: [3, 0], date: "2022-12-13" },
];

const layout = layoutBracket({ matchups, teams });
console.log(layout.rounds);        // 2
console.log(layout.champion.name); // Argentina
console.log(layout.shape);         // halves

const svg = drawBracket(layout, { title: "Semi-finals and final" });
```

`layoutBracket` is the sport-agnostic part: it gives the rounds, the halves, the rows, and for each tie its result. `drawBracket` takes the same input, or a layout you already have.

`layoutBracket` は競技を問わない部分で、ラウンド、左右の半分、行、そして各対戦の結果を返します。`drawBracket` は、同じ入力か、すでにあるレイアウトを受け取ります。

### A playoff series, and a format by era / プレーオフのシリーズと、時代ごとの方式

A series is `bestOf` and the games won; or give the games and it counts them. `playoffFormat(league, season)` has the league's round names for the era, and the halves take the conferences' names when the teams' `group` splits them.

シリーズは `bestOf` と勝ち数で書きます。試合を渡せば数えます。`playoffFormat(league, season)` はその時代のリーグのラウンド名を持ち、チームの `group` で左右に分かれる場合は、各半分にカンファレンスの名前が付きます。

```js
import { drawBracket, playoffFormat } from "@johnmorrisdotca/taisen-brackets";

const format = playoffFormat("nhl", 2024);
console.log(format.rounds.map((round) => round.name).join(", ")); // First Round, Second Round, Conference Finals, Stanley Cup Final

const svg = drawBracket(
  {
    teams: [
      { id: "FLA", name: "Florida Panthers", abbr: "FLA", group: "Eastern" }, { id: "BOS", name: "Boston Bruins", abbr: "BOS", group: "Eastern" },
      { id: "EDM", name: "Edmonton Oilers", abbr: "EDM", group: "Western" }, { id: "DAL", name: "Dallas Stars", abbr: "DAL", group: "Western" },
    ],
    matchups: [
      { sides: ["FLA", "BOS"], bestOf: 7, score: [4, 2], date: "2024-05-06" },
      { sides: ["DAL", "EDM"], bestOf: 7, score: [2, 4], date: "2024-05-23" },
      { sides: ["FLA", "EDM"], bestOf: 7, score: [4, 3], date: "2024-06-08" },
    ],
  },
  { roundNames: format, title: "Stanley Cup playoffs 2024" },
);
console.log(svg.includes("Eastern")); // true
```

[More examples](docs/guides/examples.md) covers two legs and replays, byes and seeds, a flat list of games, sizes and looks, the road look, links, team marks, flags, trophies, tables, your own words, a CDN, TypeScript, a server, a frame and your own data.

[そのほかの例](docs/guides/ja/examples.md)では、2試合制と再試合、不戦勝とシード、試合の一覧、大きさと見た目、「road」の見た目、リンク、チームのマーク、旗、トロフィー、表、自分の言葉、CDN、TypeScript、サーバー、フレーム、自分のデータを扱います。

## API

Everything is exported from `@johnmorrisdotca/taisen-brackets`; the layout part from `/layout`, the formats from `/presets`, the road to the final from `/road`, the backgrounds from `/backgrounds` and the search by kind from `/tags`. The [API reference](https://johnmorrisdotca.github.io/taisen-brackets/docs/api/main/) on the documentation site lists every export of every entry point with its signature, doc comment and an example, made from the source; [docs/functions.md](./docs/functions.md) says what each family of functions is for and lists the options of `drawBracket` and `roadToFinal`.

すべて `@johnmorrisdotca/taisen-brackets` から公開しています。レイアウトの部分は `/layout`、方式は `/presets`、決勝までの道は `/road`、背景は `/backgrounds`、種類での検索は `/tags` にもあります。ドキュメントサイトの [API リファレンス](https://johnmorrisdotca.github.io/taisen-brackets/docs/api/main/)には、すべてのエントリーポイントが公開しているものが、型、説明コメント、例と一緒に、ソースから作られて並んでいます。[docs/functions.md](./docs/functions.md)（英語）には、関数のまとまりごとの役割と、`drawBracket` と `roadToFinal` のオプションがあります。

[API by task](docs/guides/api.md) lists the functions and constants by what they are for.

[目的別の API](docs/guides/ja/api.md)には、関数と定数を目的ごとに並べています。

## Languages / 言語

A World Cup is read in many languages, so every text the package writes (the round names, the notes, the champion's label, the table's headers, the accessible description, the numbers and the dates) has a table of words in English, French, Japanese, Spanish, German, Simplified Chinese, Traditional Chinese and Korean. Pass `locale`:

ワールドカップは多くの言語で読まれます。そのため、パッケージが書くすべての文章（ラウンド名、注記、優勝者のラベル、表の見出し、画面読み上げ用の説明、数字、日付）には、英語、フランス語、日本語、スペイン語、ドイツ語、中国語の簡体字と繁体字、韓国語の言葉の表があります。`locale` を渡します。

```js
import { countryName, describeBracket } from "@johnmorrisdotca/taisen-brackets";

const teams = [{ id: "ARG", name: "Argentina", region: "AR" }, { id: "FRA", name: "France", region: "FR" }];
const matchups = [{ sides: ["ARG", "FRA"], score: [3, 3], extraTime: true, pens: [4, 2], date: "2022-12-18" }];
// A country's name in the language comes from Intl, by its ISO code: no list of names to write.
const teamName = (team, locale) => team.region && countryName(team.region, locale);

for (const locale of ["en", "fr", "ja", "es", "de", "zh-Hans", "zh-Hant", "ko"]) console.log(describeBracket({ matchups, teams }, { locale, teamName }));
// 2 teams, 1 round. Final: Argentina 3, France 3 (after extra time, 4–2 on penalties). Winner: Argentina. Champion: Argentina.
// 2 équipes, 1 tour. Finale : Argentine 3, France 3 (après prolongation, 4–2 aux tirs au but). Vainqueur : Argentine. Champion : Argentine.
// 2チーム、1ラウンド。決勝：アルゼンチン 3–3 フランス（延長戦、PK戦 4–2）。勝者：アルゼンチン。優勝：アルゼンチン。
// 2 equipos, 1 ronda. Final: Argentina 3, Francia 3 (tras la prórroga, 4–2 en los penales). Ganador: Argentina. Campeón: Argentina.
// 2 Teams, 1 Runde. Finale: Argentinien 3, Frankreich 3 (nach Verlängerung, 4:2 im Elfmeterschießen). Sieger: Argentinien. Turniersieger: Argentinien.
// 2支队伍，1轮。决赛：阿根廷 3–3 法国（加时赛后，点球大战 4–2）。胜者：阿根廷。冠军：阿根廷。
// 2支隊伍，1輪。決賽：阿根廷 3–3 法國（延長賽後，PK大戰 4–2）。勝方：阿根廷。冠軍：阿根廷。
// 2개 팀, 1라운드. 결승: 아르헨티나 3–3 프랑스 (연장전 끝에, 승부차기 4–2). 승자: 아르헨티나. 우승: 아르헨티나.
```

<p align="center"><img alt="The same bracket, the World Cup of 2022 on a phone's layout, in English, French, Japanese, Spanish, German, Simplified Chinese, Traditional Chinese and Korean side by side: the rounds, the notes, the label under the champion and the names of the countries are each in their language." src="https://raw.githubusercontent.com/johnmorrisdotca/taisen-brackets/main/docs/images/languages-wc2022.webp" width="900"></p>

- `locale` is `"en"` (the default), `"fr"`, `"ja"`, `"es"`, `"de"`, `"zh-Hans"` (also `zh`, `zh-CN`, `zh-SG`), `"zh-Hant"` (also `zh-TW`, `zh-HK`, `zh-MO` and any tag with `Hant`), `"ko"`, or a `Locale` you made with `defineLocale`. It sets the words, the names of the rounds, the `lang` of the `<svg>` and of the `<table>`, the digits and the dates (`Intl`), and capitals by the language's rules (not for Japanese, Chinese or Korean).
  `locale` は `"en"`（既定）、`"fr"`、`"ja"`、`"es"`、`"de"`、`"zh-Hans"`（`zh`、`zh-CN`、`zh-SG` も同じ）、`"zh-Hant"`（`zh-TW`、`zh-HK`、`zh-MO` と `Hant` を含むタグも同じ）、`"ko"`、または `defineLocale` で作った `Locale` です。言葉、ラウンド名、`<svg>` と `<table>` の `lang`、数字と日付（`Intl`）、言語の決まりに沿った大文字化（日本語、中国語、韓国語を除く）が決まります。
- Team names come from a team's `names`, the option `teamName(team, locale)` or `countryName("DE", locale)`; `words` replaces any string of any language; `defineLocale("nl", { words: { champion: "Kampioen" } })` fills what you leave out from English. [Languages and accessibility](./docs/guides/languages-and-accessibility.md) has each.
  チーム名は、チームの `names`、オプションの `teamName(team, locale)`、または `countryName("DE", locale)` から取ります。`words` はどの言語のどの文字列も置き換えられます。`defineLocale("nl", { words: { champion: "Kampioen" } })` は、書かなかったものを英語で埋めます。それぞれは[言語とアクセシビリティ](./docs/guides/ja/languages-and-accessibility.md)にあります。

```js
import { defineLocale, drawBracket } from "@johnmorrisdotca/taisen-brackets";

const dutch = defineLocale("nl", { words: { champion: "Kampioen" }, rounds: { Final: "Finale" } });
const svg = drawBracket([{ sides: ["A", "B"], score: [2, 1] }], { locale: dutch });
console.log(svg.includes("KAMPIOEN")); // true
console.log(svg.includes('lang="nl"')); // true
```

## Sports covered / 対応している競技

`playoffFormat(league, year)` gives the round names, series lengths and byes. [Sports, versions and limits](docs/guides/reference.md) has the table of leagues and the years covered.

`playoffFormat(league, year)` は、ラウンド名、シリーズの試合数、不戦勝を返します。リーグと対応している年の表は、[競技、バージョン、制限](docs/guides/ja/reference.md)にあります。

## Theming / 見た目の設定

Every colour is `var(--tb-<name>, <the look's value>)`, so a page restyles a drawing without touching it:

すべての色は `var(--tb-<name>, <見た目の値>)` です。そのため、図に手を加えずにページから見た目を変えられます。

```css
.my-bracket { --tb-ink: #123; --tb-win: #c60; --tb-box: #fff; --tb-line: #99a; }
```

The names are `bg`, `ink`, `muted`, `line`, `box`, `edge`, `win`, `gold`, `plain` and `font`. `theme: "auto"` is the light look and, under `prefers-color-scheme: dark` or `<html data-theme="dark">`, the dark one (`data-theme="light"` keeps it light). See [docs/drawing.md](./docs/drawing.md).

名前は `bg`、`ink`、`muted`、`line`、`box`、`edge`、`win`、`gold`、`plain`、`font` です。`theme: "auto"` はライトの見た目で、`prefers-color-scheme: dark` や `<html data-theme="dark">` のときはダークになります（`data-theme="light"` ならライトのままです）。[docs/drawing.md](./docs/drawing.md)（英語）を見てください。

## Limits / 制限

A bracket is a tree: every tie feeds one tie, so double elimination is not drawn. [Sports, versions and limits](docs/guides/reference.md) lists the other limits and the versioning rules.

トーナメント表は木の形で、各対戦は次の1つの対戦につながります。そのため、ダブルエリミネーション（2敗で敗退する方式）は描きません。そのほかの制限とバージョンの決まりは、[競技、バージョン、制限](docs/guides/ja/reference.md)にあります。

## Accessibility / アクセシビリティ

The `<svg>` is `role="img"`, labelled by a `<title>` and a `<desc>` that says how many teams and rounds, the final and the champion; each tie has a tooltip sentence ("Argentina 3, France 3 (a.e.t., pens 4-2). Winner: Argentina"); the winner is marked by weight and a ring, not by colour alone; text is at least 8 units. For the full bracket in a reader's own order, put `bracketTable` beside the picture. The contrast of the light and dark looks' text on their boxes is held to WCAG AA by a test.

`<svg>` は `role="img"` で、チーム数とラウンド数、決勝、優勝者を伝える `<title>` と `<desc>` が付きます。各対戦にはツールチップの文があります（"Argentina 3, France 3 (a.e.t., pens 4-2). Winner: Argentina"）。勝者は色だけでなく、文字の太さと輪で示します。文字は8単位以上です。全体を自分の順番で読めるように、図の横に `bracketTable` を置いてください。ライトとダークの見た目の、ボックスの上の文字の色の差は、テストで WCAG AA を守っています。

## Browser and runtime support / ブラウザーと実行環境

Any current browser, and Node 22 or later. The package makes no network request and keeps nothing.

今の主なブラウザーと、Node 22 以降で動きます。ネットワーク通信はせず、何も保存しません。

## Roadmap / 今後の予定

- Judo: double and full repechage ([docs/judo.md](./docs/judo.md)).
  柔道：敗者復活戦の別の方式、ダブルレパチャージとフルレパチャージ（[docs/judo.md](./docs/judo.md)、英語）。
- Double elimination, and the group tables on one page with the knockout they lead to.
  ダブルエリミネーションと、グループ表とその先の勝ち抜き戦を1ページにまとめる表示。
- More languages (Portuguese, Italian), and native review of the Spanish, German, Chinese and Korean words.
  言語の追加（ポルトガル語、イタリア語）と、スペイン語、ドイツ語、中国語、韓国語の言葉の母語話者による確認。
- A custom element and a React helper, as in the other packages of the family.
  ファミリーのほかのパッケージのような、カスタム要素と React の補助部品。
- A PNG renderer (through an optional peer).
  PNG への書き出し（任意で追加するパッケージを使います）。
- See [docs/roadmap.md](./docs/roadmap.md) for what is planned; the pictures that prompted the layouts of 0.6.0 are listed in [docs/references.md](./docs/references.md).
  予定は [docs/roadmap.md](./docs/roadmap.md)（英語）にあります。0.6.0 のレイアウトのきっかけになった画像は [docs/references.md](./docs/references.md)（英語）にあります。

<a name="the-name"></a>

## The name / 名前

*Taisen* (対戦, たいせん) is Japanese for a matchup, a contest between two sides: 対 is "against" or "facing" and 戦 is "fight" or "match". On a fixture list the word is 対戦カード. A bracket is a tree of taisen.

*対戦*（たいせん）は、2つの側の勝負を意味する日本語です。「対」は「向かい合う」、「戦」は「戦い」や「試合」です。試合の予定表では「対戦カード」という言葉を使います。トーナメント表は、対戦でできた木です。

## How it compares / ほかとの比較

Taisen builds the tree from results, including series, legs, replays and shoot-outs, and returns a deterministic SVG string. The [comparison table](./docs/compare.md) lists the features and licences of other bracket libraries.

Taisen は、シリーズ、2試合制、再試合、PK 戦を含む結果からツリーを作り、同じ入力には同じ SVG の文字列を返します。[比較の表（英語）](./docs/compare.md)は、ほかのトーナメント表のライブラリーの機能とライセンスを並べています。

## Where it comes from / 生まれた場所

The layout began as the playoff bracket of [spxn.com](https://spxn.com), the historical record of several leagues, where one layout draws a hockey playoff and a World Cup. [docs/migrating-from-spxn.md](./docs/migrating-from-spxn.md) is how that site would use the package.

このレイアウトは、複数のリーグの歴史を記録する [spxn.com](https://spxn.com) のプレーオフ表から始まりました。1つのレイアウトで、ホッケーのプレーオフもワールドカップも描きます。そのサイトでのパッケージの使い方は [docs/migrating-from-spxn.md](./docs/migrating-from-spxn.md)（英語）にあります。

### The family / ファミリー

<!-- family:start (made by kazoku-family-readme from @johnmorrisdotca/kazoku-ui/family-template; change that, not this) -->
Taisen Brackets is one of a family of small packages, all made for the same site. [See them all](https://johnmorrisdotca.github.io/).
Each is at [github.com/johnmorrisdotca](https://github.com/johnmorrisdotca) or [github.com/spxis](https://github.com/spxis). Each is MIT unless it says otherwise.

Taisen Brackets は、同じサイトのために作られた小さなパッケージのファミリーの一つです。すべてのパッケージは[一覧ページ](https://johnmorrisdotca.github.io/)で見られます。どのパッケージも上の2つのアカウントのどちらかにあります。特に書かれていなければ、ライセンスは MIT です。

**Drawings / 図とイラスト**

- [Chizu](https://github.com/johnmorrisdotca/chizu) (地図), [demo](https://johnmorrisdotca.github.io/chizu/): maps of the world and its regions.
  世界と各地域の地図。
- [Dougu Sports](https://github.com/johnmorrisdotca/dougu-sports) (道具), [demo](https://johnmorrisdotca.github.io/dougu-sports/): sports emblems and gear as SVG.
  SVG のスポーツのエンブレムと用具。
- [Fuda Cards](https://github.com/johnmorrisdotca/fuda-cards) (札), [demo](https://johnmorrisdotca.github.io/fuda-cards/): frames for collectible cards.
  コレクション用のカード枠。
- [Hako Devices](https://github.com/johnmorrisdotca/hako-devices) (箱), [demo](https://johnmorrisdotca.github.io/hako-devices/): computer, phone and console drawings.
  コンピューター、携帯電話、ゲーム機の図。
- [Hata](https://github.com/johnmorrisdotca/hata) (旗), [demo](https://johnmorrisdotca.github.io/hata/): flags as SVG.
  SVG の旗。
- [Kamon Crests](https://github.com/johnmorrisdotca/kamon-crests) (家紋), [demo](https://johnmorrisdotca.github.io/kamon-crests/): Japanese family crests as SVG.
  日本の家紋を SVG で。
- [Koyomi Calendars](https://github.com/johnmorrisdotca/koyomi-calendars) (暦), [demo](https://johnmorrisdotca.github.io/koyomi-calendars/): calendar icons and calendars as SVG.
  SVG のカレンダーアイコンと月間カレンダー。
- [Kyogijo Stadiums](https://github.com/johnmorrisdotca/kyogijo-stadiums) (競技場), [demo](https://johnmorrisdotca.github.io/kyogijo-stadiums/): sports venues drawn to scale.
  縮尺どおりに描いた競技場。
- [Senshu Jerseys](https://github.com/johnmorrisdotca/senshu-jerseys) (選手), [demo](https://johnmorrisdotca.github.io/senshu-jerseys/): sports jerseys and kits as SVG.
  SVG のスポーツ用ジャージとユニフォーム。
- [Taisen Brackets](https://github.com/johnmorrisdotca/taisen-brackets) (対戦), [demo](https://johnmorrisdotca.github.io/taisen-brackets/): tournament brackets as SVG.
  SVG のトーナメント表。

**Games / ゲーム**

- [Domino](https://github.com/johnmorrisdotca/domino) (ドミノ), [demo](https://johnmorrisdotca.github.io/domino/): dominoes and Mexican Train.
  ドミノとメキシカントレイン。
- [Gunjin](https://github.com/johnmorrisdotca/gunjin) (軍人), [demo](https://johnmorrisdotca.github.io/gunjin/): hidden-rank strategy games.
  駒の階級を隠して遊ぶ戦略ゲーム。
- [Hitotsu](https://github.com/johnmorrisdotca/hitotsu) (一つ), [demo](https://johnmorrisdotca.github.io/hitotsu/): a coloured-card shedding game.
  色つきのカードを出し切るゲーム。
- [Houseki](https://github.com/johnmorrisdotca/houseki) (宝石), [demo](https://johnmorrisdotca.github.io/houseki/): gem matching puzzles.
  宝石をそろえるパズル。
- [Jarajara](https://github.com/johnmorrisdotca/jarajara) (ジャラジャラ), [demo](https://johnmorrisdotca.github.io/jarajara/): mahjong tiles as SVG.
  SVG の麻雀牌。
- [Jirai](https://github.com/johnmorrisdotca/jirai) (地雷), [demo](https://johnmorrisdotca.github.io/jirai/): minesweeper with no guessing.
  当てずっぽうに頼らず解けるマインスイーパー。
- [Karakuri](https://github.com/johnmorrisdotca/karakuri) (からくり), [demo](https://johnmorrisdotca.github.io/karakuri/): eight hyper-casual puzzles.
  手軽に遊べる8種類のパズル。
- [Kazu](https://github.com/johnmorrisdotca/kazu) (数), [demo](https://johnmorrisdotca.github.io/kazu/): Sudoku and other number puzzles.
  ナンプレなどの数字パズル。
- [Korokoro](https://github.com/johnmorrisdotca/korokoro) (コロコロ), [demo](https://johnmorrisdotca.github.io/korokoro/): dice and their odds.
  ダイスと出目の確率。
- [Kumimoji](https://github.com/johnmorrisdotca/kumimoji) (組み文字), [demo](https://johnmorrisdotca.github.io/kumimoji/): a fast crossword tile game.
  文字タイルをクロスワードのように並べて速さを競うゲーム。
- [Kyuubu](https://github.com/johnmorrisdotca/kyuubu) (キューブ), [demo](https://johnmorrisdotca.github.io/kyuubu/): a cube puzzle, 2×2 to 7×7.
  回して遊ぶキューブパズル（2×2〜7×7）。
- [Meikyuu](https://github.com/johnmorrisdotca/meikyuu) (迷宮), [demo](https://johnmorrisdotca.github.io/meikyuu/): mazes on grids of many shapes.
  さまざまな形のマスで作る迷路。
- [Narabe](https://github.com/johnmorrisdotca/narabe) (並べ), [demo](https://johnmorrisdotca.github.io/narabe/): abstract board games on one engine.
  一つのエンジンで動くアブストラクトゲーム。
- [Sugoroku](https://github.com/johnmorrisdotca/sugoroku) (双六), [demo](https://johnmorrisdotca.github.io/sugoroku/): backgammon and its variants.
  バックギャモンとその派生ルール。
- [Suido](https://github.com/johnmorrisdotca/suido) (水道), [demo](https://johnmorrisdotca.github.io/suido/): a pipe puzzle.
  パイプをつなぐパズル。
- [Tenka](https://github.com/johnmorrisdotca/tenka) (天下), [demo](https://johnmorrisdotca.github.io/tenka/): a conquest game on a real map.
  実際の地図で遊ぶ征服ゲーム。
- [Tobiishi](https://github.com/johnmorrisdotca/tobiishi) (飛び石), [demo](https://johnmorrisdotca.github.io/tobiishi/): peg solitaire.
  ペグ・ソリティア。
- [Toranpu](https://github.com/johnmorrisdotca/toranpu) (トランプ), [demo](https://johnmorrisdotca.github.io/toranpu/): playing cards and solitaire.
  トランプとソリティア。
- [Tsunagi](https://github.com/johnmorrisdotca/tsunagi) (繋ぎ), [demo](https://johnmorrisdotca.github.io/tsunagi/): a connect-the-pairs puzzle.
  線をつなぐ論理パズル。

**Look-ups / 辞典・データ**

- [Bushu](https://github.com/johnmorrisdotca/bushu) (部首), [demo](https://johnmorrisdotca.github.io/bushu/): find a kanji by its parts.
  漢字を部品から探す。
- [Darekana](https://github.com/johnmorrisdotca/darekana) (誰かな), [demo](https://johnmorrisdotca.github.io/darekana/): Japanese family names looked up.
  日本の名字を調べる。
- [Jisho](https://github.com/johnmorrisdotca/jisho) (辞書), [demo](https://johnmorrisdotca.github.io/jisho/): Japanese words and kanji.
  日本語の単語と漢字。
- [Kinshu](https://github.com/johnmorrisdotca/kinshu) (金種), [demo](https://johnmorrisdotca.github.io/kinshu/): currencies, cash and exchange rates.
  通貨、現金、為替レート。
- [Kotoba](https://github.com/johnmorrisdotca/kotoba) (言葉), [demo](https://johnmorrisdotca.github.io/kotoba/): word lists and word-game rules.
  単語リストとことば遊びのルール。
- [Kuni](https://github.com/johnmorrisdotca/kuni) (国), [demo](https://johnmorrisdotca.github.io/kuni/): countries and their regions.
  世界の国と行政区画。
- [Meigen Sports](https://github.com/johnmorrisdotca/meigen-sports) (名言), [demo](https://johnmorrisdotca.github.io/meigen-sports/): sports quotations and history.
  スポーツの名言と歴史。
- [Nanori](https://github.com/johnmorrisdotca/nanori) (名乗り), [demo](https://johnmorrisdotca.github.io/nanori/): Japanese names for test data.
  テストデータ用の日本人の名前。

**Text tools / テキストツール**

- [Address Plus](https://github.com/johnmorrisdotca/address-plus) (アドレスプラス), [demo](https://johnmorrisdotca.github.io/address-plus/): address parsing and formatting.
  住所の解析と整形。
- [Dokokana](https://github.com/johnmorrisdotca/dokokana) (どこかな), [demo](https://johnmorrisdotca.github.io/dokokana/): Japanese name search.
  日本人の名前の検索。
- [Hikidashi](https://github.com/johnmorrisdotca/hikidashi) (引き出し), [demo](https://johnmorrisdotca.github.io/hikidashi/): tools for Japanese text.
  日本語の文章に使える小さなツール。
- [Kirimoji](https://github.com/johnmorrisdotca/kirimoji) (切り文字), [demo](https://johnmorrisdotca.github.io/kirimoji/): a Japanese word splitter, with readings.
  日本語の文章の分かち書きと読み。
- [Korasiku](https://github.com/johnmorrisdotca/korasiku) (コラシック), [demo](https://johnmorrisdotca.github.io/korasiku/): many terms found in a text at once.
  文章の中の多くの語をまとめて検索。
- [Ludishtein](https://github.com/johnmorrisdotca/ludishtein) (ルーディシュタイン), [demo](https://johnmorrisdotca.github.io/ludishtein/): the closest word in a list.
  いちばん近い単語の検索。

**Developer tools / 開発ツール**

- [REST in Pieces](https://github.com/spxis/rest-in-pieces) (レスト・イン・ピーシーズ), [demo](https://spxis.github.io/rest-in-pieces/): seeded test data and REST APIs.
  シード値で再現できるテストデータと REST API。
- [SumiLabu Client](https://github.com/johnmorrisdotca/sumilabu-client) (スミラブ・クライアント), [demo](https://johnmorrisdotca.github.io/sumilabu-client/): a ticket and telemetry client.
  チケットとテレメトリーのクライアント。
- [Tane](https://github.com/johnmorrisdotca/tane) (種), [demo](https://johnmorrisdotca.github.io/tane/): seeded random numbers.
  シード値で再現できる乱数。

**Fonts / フォント**

- [Asanova](https://github.com/johnmorrisdotca/asanova) (アサノヴァ), [demo](https://johnmorrisdotca.github.io/asanova/): a single-case Latin and kana display font.
  欧文大文字とかなの見出し用書体。
- [Dotastra](https://github.com/johnmorrisdotca/dotastra) (ドタストラ), [demo](https://johnmorrisdotca.github.io/dotastra/): an alphabet of bars and dots.
  棒と点だけのアルファベットのフォント。
- [Kamon Font](https://github.com/johnmorrisdotca/kamon-font) (家紋フォント), [demo](https://johnmorrisdotca.github.io/kamon-font/): Japanese family crests as a font. Not on npm yet.
  日本の家紋を収録したフォント。npm ではまだ公開していません。
- [Microma JP](https://github.com/johnmorrisdotca/michroma-jp) (ミクロマ), [demo](https://johnmorrisdotca.github.io/michroma-jp/): a wide Latin and kana display font.
  横長の欧文・かなの見出し用書体。
- [Moji Editor](https://github.com/johnmorrisdotca/moji-editor) (文字エディター), [demo](https://johnmorrisdotca.github.io/moji-editor/): an open-source glyph editor.
  フォントの字形を描くオープンソースのエディター。

**Space Program X**

- [Chikyu Earth](https://github.com/johnmorrisdotca/chikyu-earth) (地球), [demo](https://johnmorrisdotca.github.io/chikyu-earth/): a line-drawn globe.
  線画の地球儀。
- [Hoshi Stars](https://github.com/johnmorrisdotca/hoshi-stars) (星), [demo](https://johnmorrisdotca.github.io/hoshi-stars/): stars, constellations and sky maps.
  恒星、星座、星図。
- [Uchusen Rockets](https://github.com/johnmorrisdotca/uchusen-rockets) (宇宙船), [demo](https://johnmorrisdotca.github.io/uchusen-rockets/): rocket drawings and 3D views.
  ロケットの図と3D表示。
- [Wakusei Planets](https://github.com/johnmorrisdotca/wakusei-planets) (惑星), [demo](https://johnmorrisdotca.github.io/wakusei-planets/): the Sun, planets and moons.
  太陽、惑星、衛星。


**This package is Taisen Brackets.** All the demos share one header and footer and link to each other.

**このパッケージは Taisen Brackets です。** デモはすべて同じヘッダーとフッターを使っていて、どのデモからもほかのデモに移れます。
<!-- family:end -->

## Development / 開発

```sh
pnpm install
pnpm check        # Biome lint, strict TypeScript, Vitest coverage, build and package checks
pnpm test:readme  # the README's and the docs' examples, run against the built package
pnpm test:usage   # the usage examples against the packed package
pnpm test:demo    # Playwright on phone and desktop, including screenshots and axe
```

`pnpm test:coverage` runs Vitest against the TypeScript source and enforces the coverage floors in `vitest.config.ts`. Development requires Node 22.18 or later.

`pnpm test:coverage` は、TypeScript のソースに対して Vitest を実行し、`vitest.config.ts` のカバレッジの下限を守ります。開発には Node 22.18 以降が必要です。

## Contributing / 貢献

See [CONTRIBUTING.md](./CONTRIBUTING.md) and the [code of conduct](./CODE_OF_CONDUCT.md). Report a security problem as [SECURITY.md](./SECURITY.md) says.

[CONTRIBUTING.md](./CONTRIBUTING.md) と[行動規範](./CODE_OF_CONDUCT.md)を見てください。セキュリティの問題は [SECURITY.md](./SECURITY.md) のとおりに知らせてください。

## Changes / 変更の記録

[CHANGELOG.md](./CHANGELOG.md).

[CHANGELOG.md](./CHANGELOG.md) にあります。

## Credits / クレジット

The demo's results are real and are credited in [NOTICE.md](./NOTICE.md), which is also where their terms are. The World Cups of 1938 and 2022 are from [The Fjelstul World Cup Database](https://github.com/jfjelstul/worldcup) (© 2023 Joshua C. Fjelstul, Ph.D., [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/legalcode); the demo's extract and the pictures of those two brackets carry the same licence). The World Cup of 2026 is from [openfootball](https://github.com/openfootball/worldcup) (CC0). The NHL playoffs are from the NHL. The information used for the MLB postseason was obtained free of charge from and is copyrighted by Retrosheet. Interested parties may contact Retrosheet at [www.retrosheet.org](https://www.retrosheet.org). All were read through [spxn.com](https://spxn.com). The round flags are drawn by [Hata](https://github.com/johnmorrisdotca/hata). The [format tables](./docs/formats.md) credit the leagues and English Wikipedia (CC BY-SA 4.0; facts only).

デモの結果は実際のもので、出どころと条件は [NOTICE.md](./NOTICE.md) に記しています。1938年と2022年のワールドカップは [The Fjelstul World Cup Database](https://github.com/jfjelstul/worldcup) のものです（© 2023 Joshua C. Fjelstul, Ph.D.、[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/legalcode)。デモの抜き出しと、この2つのトーナメント表の画像にも同じライセンスが適用されます）。2026年のワールドカップは [openfootball](https://github.com/openfootball/worldcup)（CC0）のものです。NHL のプレーオフは NHL のものです。MLB のポストシーズンの情報は、Retrosheet から無料で入手したもので、著作権は Retrosheet にあります。関心のある方は [www.retrosheet.org](https://www.retrosheet.org) で Retrosheet に連絡できます。すべて [spxn.com](https://spxn.com) を通して読み取りました。丸い旗は [Hata](https://github.com/johnmorrisdotca/hata) が描いています。[方式の表](./docs/formats.md)には、各リーグと英語版 Wikipedia（CC BY-SA 4.0、事実のみ）を出典として記しています。

## Licence / ライセンス

MIT, © John Morris. See [LICENSE](./LICENSE) and [NOTICE.md](./NOTICE.md).

MIT、© John Morris。[LICENSE](./LICENSE) と [NOTICE.md](./NOTICE.md) を見てください。
