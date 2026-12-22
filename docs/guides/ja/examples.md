---
title: そのほかの例
section: how-to
order: 33
description: 2試合制、不戦勝、試合の一覧、見た目、リンク、旗などを、コードと一緒に説明します。
---

## そのほかの例

### 2試合制、再試合、PK 戦

```js
import { layoutBracket } from "@johnmorrisdotca/taisen-brackets";

const layout = layoutBracket([
  { id: "a", sides: ["Aurora", "Harbour"], kind: "aggregate", legs: [{ score: [2, 0] }, { score: [0, 1] }] },
  { id: "b", sides: ["Cascade", "Delta"], games: [{ score: [1, 1] }, { score: [2, 0], replay: true }] },
  { id: "c", sides: ["Aurora", "Cascade"], score: [1, 1], extraTime: true, pens: [3, 5] },
]);

for (const tie of layout.ties) console.log(tie.result.kind, tie.result.score.join("-"), tie.sides[tie.winner].name);
// aggregate 2-1 Aurora
// replay 2-0 Cascade
// game 1-1 Cascade
```

引き分けて再試合になった試合は、再試合で決まる1つの対戦です（1934年と1938年のワールドカップ）。合計が同じなら PK 戦で決まります。または `winner` を自分で指定し（アウェーゴール、コイントスなど）、`note` を付けます。

### 不戦勝、シード、何チームでも作れるトーナメント表

```js
import { advanceWinners, drawBracket, singleElimination } from "@johnmorrisdotca/taisen-brackets";

const teams = Array.from({ length: 6 }, (_, i) => ({ id: `T${i + 1}`, name: `Team ${i + 1}` }));
const { matchups } = singleElimination(teams, { thirdPlace: true });
// Two first-round ties (R1-2 and R1-4: the top two seeds have byes), two semi-finals, the final and the third-place match.
console.log(matchups.length); // 6

// Results as they come in, by the tie's id; the sides of later ties fill in from the winners.
const played = matchups.map((m) => (m.id === "R1-2" ? { ...m, score: [2, 1] } : m));
const next = advanceWinners(played);
console.log(next.find((m) => m.id === "R2-1").sides); // [ 'T1', 'T4' ]

const svg = drawBracket({ teams, matchups: next }, { seeds: true });
```

上位のシードは1回戦が不戦勝です。レイアウトは、対戦のどちら側が不戦勝だったかを知っています（`box.bye`）。まだ結果がない図では、決まっていない側に "TBD" と出ます。

### 試合の一覧から作る

多くのデータ元は、試合をそのまま並べた一覧です。`matchupsFromGames` は、段階と組み合わせごとに試合を対戦にまとめます。同じ段階で同じ組が何試合もしていれば再試合とみなします。ただし、2試合制（`aggregate`）やシリーズ（`series`）の段階は除きます。

```js
import { drawBracket, matchupsFromGames } from "@johnmorrisdotca/taisen-brackets";

const matchups = matchupsFromGames(
  [
    { stage: "semi", home: "ARG", away: "CRO", homeScore: 3, awayScore: 0, date: "2022-12-13" },
    { stage: "semi", home: "FRA", away: "MAR", homeScore: 2, awayScore: 0, date: "2022-12-14" },
    { stage: "third", home: "CRO", away: "MAR", homeScore: 2, awayScore: 1, date: "2022-12-17" },
    { stage: "final", home: "ARG", away: "FRA", homeScore: 3, awayScore: 3, extraTime: true, homePens: 4, awayPens: 2, date: "2022-12-18" },
  ],
  { stages: ["semi", "final"], third: "third" },
);
console.log(matchups.length); // 4
const svg = drawBracket(matchups);
```

### 大きさ、形、見た目

```js
import { drawBracket } from "@johnmorrisdotca/taisen-brackets";

const bracket = [
  { sides: ["A", "B"], score: [1, 0], date: "1" }, { sides: ["C", "D"], score: [0, 2], date: "1" }, { sides: ["A", "D"], score: [2, 1], date: "2" },
];

drawBracket(bracket);                                   // wide: 1200 by 675
drawBracket(bracket, { size: "square" });               // 1080 by 1080
drawBracket(bracket, { size: "card" });                 // 1080 by 1350, a tall post, the rounds as rows
drawBracket(bracket, { size: "phone" });                // 390 wide, the rounds as rows
drawBracket(bracket, { size: { width: 800, height: 500 } });
drawBracket(bracket, { shape: "ltr" });                 // one tree, left to right, the champion at the end
drawBracket(bracket, { theme: "dark" });                // "auto" (the default) follows the page, "light", "dark", "poster"
drawBracket(bracket, { theme: "poster", detail: "mark", roundLabels: false, title: "Knockout stage" });
drawBracket(bracket, { background: false });            // transparent
drawBracket(bracket, { theme: "none" });                // no <style>: your CSS draws it, currentColor is the fallback
```

`detail` は `full`（名前とスコア）、`compact`（略称）、`mark`（マークのみ）、`auto` のどれかです。`auto` は、ボックスと一番長い名前に入る中で、一番詳しいものを選びます。

### 「road」の見た目と、チームの道

`look: "road"` は、決勝までの道の図と同じ描き方をします。太い輪の付いた大きな丸いマーク、大きく太いスコア（敗者は控えめ）、札に書いたラウンド名、そして幅に合わせて高さを決めたボックスです。名前が入らないボックスは略称に、略称も入らないボックスは2つのマークとその下のスコアになります。クラシックの見た目が既定で、どのオプションも両方の見た目で使えます。`highlightPath` はチームの id を受け取り、そのチームの決勝までの道を点線で描いて、ほかの対戦を控えめにします。

```js
import { drawBracket } from "@johnmorrisdotca/taisen-brackets";

const bracket = [
  { sides: ["A", "B"], score: [1, 0], date: "1" }, { sides: ["C", "D"], score: [0, 2], date: "1" }, { sides: ["A", "D"], score: [2, 1], date: "2" },
];

const svg = drawBracket(bracket, { look: "road", size: "card", highlightPath: "A" });
console.log(svg.includes("tb-look-road"));                     // true
console.log(svg.includes('viewBox="0 0 1080 1350"'));          // true
console.log((svg.match(/class="tb-line tb-path"/g) ?? []).length); // 1
```

途中で負けたチームの道は、負けたところで終わります。3位決定戦は道に含みません。色はカスタムプロパティです。`--tb-mark-ring`、`--tb-mark-edge`、`--tb-panel`、`--tb-spine` は「road」の見た目専用で、README の「見た目の設定」にある色に追加されるものです。

### すべてのボックスにリンク

`href: (tie, side?) => address` は、各対戦のボックス（または各チームの行）を、読み上げ用の名前、ポインターを重ねたときの表示、フォーカスの輪がある本物の SVG の `<a>` にします。アドレスは http(s)、相対、または `#` で始まるものにしてください。[すべてのボックスにリンク](./marks-flags-and-trophies.md#すべてのボックスにリンク)。

### チームのマークと丸い旗

チームの `mark` は画像のアドレスかインラインの SVG で、丸、四角で描くか、描かないかを選べます。マークのないチームは色の上に頭文字を書きます。`flag` コードは、渡した `flags` 関数が描きます（Hata の丸い旗は1行です）。インラインの SVG は、取り込むときに安全な形にします。コードは[マーク、旗、トロフィー](./marks-flags-and-trophies.md)にあります。

### 優勝者とトロフィー

決勝が終わると、優勝者が中央に出ます。自分の `trophy`（インラインの SVG かアドレス）か、`"trophy:hockey-cup"` のようなエンブレムの id と `emblems` の描画関数を渡します。[マーク、旗、トロフィー](./marks-flags-and-trophies.md)。

### トロフィー用のエンブレム

`emblems` は、id と依頼内容から SVG の文字列を返す関数なら何でもかまいません。[Dougu Sports](https://github.com/johnmorrisdotca/dougu-sports) の `renderEmblem` がその1つで、`LEAGUE_EMBLEMS` は各リーグの既定のエンブレムを指定します。描画関数がないと、エンブレムの id は何も描かず、場所も取りません。[詳しくはこちら](./marks-flags-and-trophies.md)。

### プラグインの旗

チームの `flag` コードは、渡した `flags` 関数が描きます。コードと依頼内容（`{ shape, size, theme }`）から SVG の文字列を返す、同期の関数なら何でもかまいません。各旗は `<symbol>` として一度だけ書きます。描画関数がなければ、マークか頭文字を描きます。[プラグインの旗](./marks-flags-and-trophies.md)。

### 決勝までの道

`roadToFinal` は、トーナメントの決勝の2チームと、それぞれの勝ち上がりを描きます。大きな丸いマークが2つ、中央にラウンド、左右にそれぞれの試合とマークの間のスコアがあります。`drawBracket` が受け取るものか、自分で書いた2つの道を受け取り、`{ options, title, summary, totals, draw(extra?), table(options?) }` を返します。両方の書き方のコードは[決勝までの道](./road-to-the-final.md)、項目とオプションは [docs/road.md](../../road.md)（英語）にあります。

### 図を使わない人のための表

```js
import { bracketTable, describeBracket } from "@johnmorrisdotca/taisen-brackets";

const bracket = [{ sides: ["Aurora", "Harbour"], score: [2, 1] }];
console.log(describeBracket(bracket)); // 2 teams, 1 round. Final: Aurora 2, Harbour 1. Winner: Aurora. Champion: Aurora.
console.log(bracketTable(bracket).startsWith("<table")); // true
```

`bracketTable` は、見出しと見出しのセルがある普通の `<table>` を書きます。対戦ごとに1行で、勝者は太字、注記（"a.e.t."、"pens 4–2"、"agg."、"in 7"）も付きます。

### 自分の言葉

パッケージが書くすべての言葉は `WORDS` にあります（英語版。ほかの言語は README の「言語」を見てください）。`words` を渡せば、どれでも置き換えられます。例：`{ champion: "Vainqueur", thirdPlace: "Match pour la 3e place", tbd: "À déterminer" }`。ラウンド名は `roundNames` から取ります。一覧か、`playoffFormat` の方式です。

### CDN からモジュールとして使う

```html
<div id="bracket"></div>
<script type="module">
  import { drawBracket } from "https://cdn.jsdelivr.net/npm/@johnmorrisdotca/taisen-brackets@1/+esm";
  document.querySelector("#bracket").innerHTML = drawBracket([{ sides: ["Aurora", "Harbour"], score: [2, 1] }]);
</script>
```

### TypeScript で使う

```ts
import { drawBracket, type DrawOptions, type Matchup } from "@johnmorrisdotca/taisen-brackets";

const ties: Matchup[] = [{ sides: ["Aurora", "Harbour"], score: [2, 1] }];
const options: DrawOptions = { size: "square", theme: "dark" };
console.log(drawBracket(ties, options).startsWith("<svg"));
```

### React、Vue、Svelte、Angular で使う

各フレームワークやサーバーで SVG の文字列を表示する方法は、[テスト済みのフレームワークの例](./frameworks.md)を見てください。

### サーバーで使う、ファイルにする

```js no-run
import { createServer } from "node:http";
import { writeFileSync } from "node:fs";
import { drawBracket } from "@johnmorrisdotca/taisen-brackets";

const ties = [{ sides: ["Aurora", "Harbour"], score: [2, 1] }];
// A file that stands alone: open it in a browser, or put it in an image tag.
writeFileSync("bracket.svg", drawBracket(ties, { theme: "light" }));
// Or an image address: the same input gives the same bytes, so a CDN can keep it.
createServer((request, response) => {
  response.writeHead(200, { "content-type": "image/svg+xml", "cache-control": "public, max-age=3600" });
  response.end(drawBracket(ties));
}).listen(7100);
```

### フレームに入れる

```html
<iframe src="https://johnmorrisdotca.github.io/taisen-brackets/embed.html" title="A bracket drawn by Taisen Brackets" loading="lazy" style="width:100%;aspect-ratio:16/9;border:0"></iframe>
```

スクリプトを動かせないページは、デモをフレームで表示できます。動かせるページは、文字列を自分で描いてください。その方がネットワーク通信も不要です。

### データの形を整える

```js
import { collectTeams, drawBracket } from "@johnmorrisdotca/taisen-brackets";

// Ties from your own feed: keep the sides as ids, list the teams once, and the bracket shows their names.
const feed = [
  { home: "NED", away: "ARG", homeGoals: 2, awayGoals: 2 },
  { home: "CRO", away: "BRA", homeGoals: 1, awayGoals: 1 },
];
const ties = feed.map((game) => ({ sides: [game.home, game.away], score: [game.homeGoals, game.awayGoals], extraTime: true, pens: [4, 3] }));
console.log(collectTeams(ties).size, drawBracket({ matchups: ties, teams: [{ id: "NED", name: "Netherlands" }] }).includes("Netherlands")); // 4 true
```
