---
title: 目的別の API
section: explanation
order: 34
description: 関数と定数を、目的ごとにまとめています。
---

## 目的別の API

- **描く**：`drawBracket(input, options?)`（SVG の文字列。`input` は対戦の一覧、`{ matchups, teams }`、またはレイアウト）、`roadToFinal(input, options?)`、`bracketStyle(options)`、`LAYOUTS`、`CONFERENCE_COLORS`、`groupStandings`、`groupsTable`。
- **計算する**：`layoutBracket(input, options?)`、`bracketTable`、`describeBracket`、`singleElimination`、`advanceWinners`、`standardSeeds`、`matchupsFromGames`、`resolveMatchup`、`collectTeams`、`describeTie`、`noteParts`、`noteLong`。
- **柔道**：`judoOutcome`、`judoBracket`、`judoPodium`、`judoCategoryLabel`、`JUDO_WEIGHT_CLASSES`、`judoSeconds`、`judoClock`、`judoScoreboard`、`describeJudoContest`、`JUDO_BOARD_SIZES`、`judoContestCard`、`judoMatQueue`、`describeJudoCard`、`describeJudoQueue`、`JUDO_MAT_COLORS`、`judoWins`、`judoRoadPanel`、`describeJudoRoad`（[docs/judo.md](../../judo.md)、英語）。
- **ランキングとメダル**：`rankingList`、`rankingRanks`、`rankingCategoryLabel`、`describeRanking`、`BOARD_SIZES`、`rankingNumberOnes`、`describeNumberOnes`、`NUMBER_ONE_COLORS`、`rankingEntryList`、`describeEntryList`、`rankingMatchup`、`describeMatchup`、`matchupRecord`、`medalTable`、`medalRanks`、`tallyMedals`、`describeMedalTable`（[ランキング](../../rankings.md)、[メダル](../../medals.md)、どちらも英語）。
- **放送用ボード**：`resultsBoard`、`resultsBoardSize`、`describeResultsBoard`、`BROADCAST_LOOKS`、`boutBoard`、`boutBoardSize`、`describeBoutBoard`、`broadcastMedalTable`、`broadcastMedalSize`（[docs/broadcast.md](../../broadcast.md)、英語）。
- **方式とラウンド**：`playoffFormat`、`playoffEras`、`LEAGUES`、`LEAGUE_EMBLEMS`、`roundName`、`roundNamesFor`、`roundLabel`。
- **言語**：`LOCALES`、`LOCALE_CODES`、`defineLocale`、`localeOf`、`voiceOf`、`countryName`、`localizedLayout`、`WORDS`。
- **見た目と背景**：`SIZES`、`THEMES`、`ROAD_THEMES`、`VERSION`、`BACKGROUND_PRESETS`、`backgroundSvg`、`contrastRatio`、`resolveBackground`、`FAMILY_BACKGROUNDS_VERSION`。
- **マークとプラグイン**：`cleanSvg`、`safeUrl`、`safeHref`、`abbreviate`、`isEmblemId` と、型 `EmblemRenderer`、`EmblemRequest`、`EmblemStyle`、`FlagRenderer`、`FlagRequest`、`FlagShape`（[マーク、旗、トロフィー](./marks-flags-and-trophies.md)）。
