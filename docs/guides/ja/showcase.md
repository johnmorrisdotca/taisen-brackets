---
title: そのほかの画像
section: explanation
order: 32
description: 柔道、ランキング、放送用の画面、メダル表、「road」の見た目を画像で紹介します。
---

## そのほかの画像

### 柔道：スコアボード、めくり式の得点板、試合順

<p align="center">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/taisen-brackets/main/docs/images/judo-flip-dark.webp">
<img alt="めくり式の得点板に表示した柔道の試合。残り4分から一本まで。青に指導、両者に有効が1つずつ、抑え込みの時間が10秒で技あり、20秒で一本になり、下に勝者の名前が出ます。" src="https://raw.githubusercontent.com/johnmorrisdotca/taisen-brackets/main/docs/images/judo-flip-light.webp" width="720">
</picture>
</p>

柔道の試合は、`judo` の結果（一本、技あり、有効、指導、ゴールデンスコア、試合時間）を持つ対戦で、IJF の今の規則どおりに得点を判定します。`judoBracket` は敗者復活戦と2つの銅メダル決定戦がある階級のトーナメント表を作り、`judoScoreboard` は1試合をボードかめくり式の得点板で描き、`judoContestCard` と `judoMatQueue` は会場用の画面です。[docs/judo.md](../../judo.md)（英語） · [ガイド](./judo-rankings-and-boards.md)。

<p align="center"><picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/taisen-brackets/main/docs/images/judo-desk-dark.webp">
<img alt="架空の男子66キロ級の柔道トーナメント。16人の選手の丸い旗、得点の印、指導のカード、決まり方と時間があり、ツリーの下に敗者復活戦と銅メダル決定戦があります。" src="https://raw.githubusercontent.com/johnmorrisdotca/taisen-brackets/main/docs/images/judo-desk-light.webp" width="720">
</picture><br><em>男子66キロ級。準々決勝の敗者復活戦があります（名前は架空です）。</em></p>

<p align="center"><img alt="タブレットに表示した、試合場ごとの試合順の画面。試合場ごとの大きな番号と色、これからの試合が順に並び、それぞれに白と青の選手の旗とコードがあります。" src="https://raw.githubusercontent.com/johnmorrisdotca/taisen-brackets/main/docs/images/judo-queue-tablet-light.webp" width="560"></p>
<p align="center"><em>試合場ごとの試合順（選手は架空です）。</em></p>

### 州の競技連盟風のランキング

<p align="center">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/taisen-brackets/main/docs/images/ranking-live-dark.webp">
<img alt="州のランキングに新しい結果が入る様子。上位3人は金、銀、銅の大きな行で、横に4位から12位が並びます。大会のたびに並び替わり、上がった順位は緑、下がった順位は赤の矢印で示します。" src="https://raw.githubusercontent.com/johnmorrisdotca/taisen-brackets/main/docs/images/ranking-live-light.webp" width="720">
</picture>
</p>

`rankingList` は、順位のある競技なら何でも、自分のデータからランキングを描きます。文字が中心で、写真の欄が空くことはありません。順位、旗、名前、所属クラブ、ポイントと、前回からの変化を表示します。`rankingNumberOnes`、`rankingEntryList`、`rankingMatchup` は、1位の一覧、出場者の一覧、1対1の比較カードを描きます。[docs/rankings.md](../../rankings.md)（英語） · [ガイド](./judo-rankings-and-boards.md#ランキング表)。

<p align="center"><picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/taisen-brackets/main/docs/images/ranking-podium-tv-dark.webp">
<img alt="テレビに表示したランキング。上位3人は金、銀、銅の色の大きな3行で、横に4位から15位が小さな行で並び、それぞれに順位、順位の変化の矢印、丸い旗、名前、クラブ、ポイントがあります。" src="https://raw.githubusercontent.com/johnmorrisdotca/taisen-brackets/main/docs/images/ranking-podium-tv-light.webp" width="720">
</picture><br><em>架空の州のランキング（名前とクラブは架空です）。</em></p>

### 放送用ボード

`resultsBoard`、`boutBoard`、`broadcastMedalTable` は、結果のボード、対戦の紹介、メダル表を描きます。どれも映像の上に重ねる単独の SVG で、3つの見た目があり、大会のマークは一切入りません。[docs/broadcast.md](../../broadcast.md)（英語） · [ガイド](./judo-rankings-and-boards.md#放送用ボード)。

<p align="center"><picture>
<img alt="青い見た目の結果のボード。体操の種目別決勝で、題名の帯、3つの得点の列がある帯、赤い順位のボックス、国のコード、旗、名前、得点が並ぶ8行があります。" src="https://raw.githubusercontent.com/johnmorrisdotca/taisen-brackets/main/docs/images/results-apparatus-blue.webp" width="640">
</picture><br><em>架空の種目別決勝（選手と得点は架空です）。</em></p>

### メダル表

<p align="center">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/taisen-brackets/main/docs/images/medals-live-dark.webp">
<img alt="大会ごとに変わるメダル表。上位8か国の順位、旗、金、銀、銅の数と合計が毎回並び替わり、同じ成績の行は同じ順位になります。" src="https://raw.githubusercontent.com/johnmorrisdotca/taisen-brackets/main/docs/images/medals-live-light.webp" width="640">
</picture>
</p>

`medalTable` は国やチームを金メダル順か合計順に並べ、同じ成績の行は同じ順位にし、それぞれに旗かバッジを付けます。`tallyMedals` はメダルの一覧を集計し、`medalRanks` は順位をデータで返します。[docs/medals.md](../../medals.md)（英語） · [デモで試す](https://johnmorrisdotca.github.io/taisen-brackets/#medals)。

<p align="center"><picture>
<img alt="4対5のカードのメダル表。10か国の順位、旗やバッジ、名前、色の付いた欄の金、銀、銅の数と合計があります。" src="https://raw.githubusercontent.com/johnmorrisdotca/taisen-brackets/main/docs/images/medal-table-portrait-light.webp" width="480">
</picture><br><em>架空のメダル表（結果は架空です）。</em></p>

### 「road」の見た目と、決勝までの道

`look: "road"` は、大きな丸い旗、大きく太いスコア、点線で示すチームの道を使ってトーナメント表を描きます。`roadToFinal` は、同じトーナメントから、決勝の各チームの勝ち上がりを描きます。

<table>
<tr>
<td align="center" valign="top"><img alt="「road」の見た目の2022年ワールドカップ（横長）。大きな丸い旗、大きく太いスコア、控えめな敗者、札に書いたラウンド名、そして点線で示したアルゼンチンの決勝までの道。" src="https://raw.githubusercontent.com/johnmorrisdotca/taisen-brackets/main/docs/images/path-desk-light.webp" width="460"><br><em>横長の「road」の見た目。アルゼンチンの道を示しています。</em></td>
<td align="center" valign="top"><img alt="1080×1350のカードに描いた「road」の見た目の2022年ワールドカップ。上に優勝者、その下にラウンドが行で並びます。" src="https://raw.githubusercontent.com/johnmorrisdotca/taisen-brackets/main/docs/images/card-light.webp" width="260"><br><em>1080×1350のカード。</em></td>
<td align="center" valign="top"><img alt="ダーク表示のスマートフォンでの2022年ワールドカップの決勝までの道。アルゼンチンとフランスの大きな旗と、それぞれの試合が2つの旗の間のスコアと一緒に並びます。" src="https://raw.githubusercontent.com/johnmorrisdotca/taisen-brackets/main/docs/images/road-phone-dark.webp" width="190"><br><em>スマートフォンでの決勝までの道。</em></td>
</tr>
<tr>
<td align="center" valign="top"><img alt="クラシックの見た目の同じトーナメント表。これが既定です。" src="https://raw.githubusercontent.com/johnmorrisdotca/taisen-brackets/main/docs/images/classic-desk-light.webp" width="460"><br><em>クラシックの見た目。今もこれが既定です。</em></td>
<td align="center" valign="top"><img alt="2024年のスタンレーカップ・プレーオフの決勝までの道。フロリダとエドモントンの3つずつのシリーズと、2つのロゴの間の勝ち数があります。" src="https://raw.githubusercontent.com/johnmorrisdotca/taisen-brackets/main/docs/images/road-wide-nhl-light.webp" width="460"><br><em>プレーオフの決勝までの道（NHL 2024）。</em></td>
<td align="center" valign="top"><img alt="カードに描いた2022年ワールドカップの決勝までの道。" src="https://raw.githubusercontent.com/johnmorrisdotca/taisen-brackets/main/docs/images/road-card-light.webp" width="260"><br><em>決勝までの道のカード。</em></td>
</tr>
</table>
