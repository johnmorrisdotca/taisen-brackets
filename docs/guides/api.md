---
title: API by task
section: explanation
order: 34
description: The functions and constants, grouped by what they are for.
---

## API by task

- **Draw**: `drawBracket(input, options?)` (the SVG string; `input` is a list of matchups, `{ matchups, teams }` or a layout), `roadToFinal(input, options?)`, `bracketStyle(options)`, `LAYOUTS`, `CONFERENCE_COLORS`, `groupStandings`, `groupsTable`.
- **Work out**: `layoutBracket(input, options?)`, `bracketTable`, `describeBracket`, `singleElimination`, `advanceWinners`, `standardSeeds`, `matchupsFromGames`, `resolveMatchup`, `collectTeams`, `describeTie`, `noteParts`, `noteLong`.
- **Judo**: `judoOutcome`, `judoBracket`, `judoPodium`, `judoCategoryLabel`, `JUDO_WEIGHT_CLASSES`, `judoSeconds`, `judoClock`, `judoScoreboard`, `describeJudoContest`, `JUDO_BOARD_SIZES`, `judoContestCard`, `judoMatQueue`, `describeJudoCard`, `describeJudoQueue`, `JUDO_MAT_COLORS`, `judoWins`, `judoRoadPanel`, `describeJudoRoad` ([docs/judo.md](../judo.md)).
- **Rankings and medals**: `rankingList`, `rankingRanks`, `rankingCategoryLabel`, `describeRanking`, `BOARD_SIZES`, `rankingNumberOnes`, `describeNumberOnes`, `NUMBER_ONE_COLORS`, `rankingEntryList`, `describeEntryList`, `rankingMatchup`, `describeMatchup`, `matchupRecord`, `medalTable`, `medalRanks`, `tallyMedals`, `describeMedalTable` ([rankings](../rankings.md), [medals](../medals.md)).
- **Broadcast boards**: `resultsBoard`, `resultsBoardSize`, `describeResultsBoard`, `BROADCAST_LOOKS`, `boutBoard`, `boutBoardSize`, `describeBoutBoard`, `broadcastMedalTable`, `broadcastMedalSize` ([docs/broadcast.md](../broadcast.md)).
- **Formats and rounds**: `playoffFormat`, `playoffEras`, `LEAGUES`, `LEAGUE_EMBLEMS`, `roundName`, `roundNamesFor`, `roundLabel`.
- **Languages**: `LOCALES`, `LOCALE_CODES`, `defineLocale`, `localeOf`, `voiceOf`, `countryName`, `localizedLayout`, `WORDS`.
- **Looks and backgrounds**: `SIZES`, `THEMES`, `ROAD_THEMES`, `VERSION`, `BACKGROUND_PRESETS`, `backgroundSvg`, `contrastRatio`, `resolveBackground`, `FAMILY_BACKGROUNDS_VERSION`.
- **Marks and plug-ins**: `cleanSvg`, `safeUrl`, `safeHref`, `abbreviate`, `isEmblemId`, and the types `EmblemRenderer`, `EmblemRequest`, `EmblemStyle`, `FlagRenderer`, `FlagRequest`, `FlagShape` ([marks, flags and trophies](./marks-flags-and-trophies.md)).
