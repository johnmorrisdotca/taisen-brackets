---
title: Sports, versions and limits
section: explanation
order: 35
description: The leagues covered, what each version number changes and what is not drawn.
---

## Sports covered

`playoffFormat(league, year)` gives the round names, the length of each series, the number of teams and the byes; [docs/formats.md](../formats.md) lists the eras.

| League | Covered | Rounds in the latest era |
| --- | --- | --- |
| NHL | 1943 on (no playoffs in 2005) | First Round, Second Round, Conference Finals, Stanley Cup Final |
| NBA | 1949 and 1951 on | First Round, Conference Semifinals, Conference Finals, NBA Finals |
| MLB | 1903 on (no World Series in 1904 or postseason in 1994) | Wild Card Series, Division Series, League Championship Series, World Series |
| NFL | 1932 on, except 1941, 1943, 1947, 1952, 1957, 1958 and 1965 (a tiebreaker in one half), with 1982 as its own | Wild Card, Divisional, Conference Championship, Super Bowl |
| CFL | 1973–92 (no 1986), 1994–2026 (no season in 2020) | Division Semi-Final, Division Final, Grey Cup |
| MLS | 1996–99, 2003–19, 2021–26 and 2028 on (none for 2000–02, 2020 or the 2027 Sprint Season) | First Round (two legs), Quarterfinals (two legs), Semifinals, MLS Cup |
| FIFA World Cup | every edition with a knockout, 1930 to 2026 (1950 had none) | Round of 32 (2026), Round of 16, Quarter-finals, Semi-finals, Final |
| Judo (IJF rules of 21 January 2026) | any weight category: `judoBracket` with the quarter-final repechage or a direct knockout | Round of N … Final, repechage, two bronze medal contests |
| Any other | single elimination for any number of teams | Round of N … Final |

League records and other sources are cited by era in [docs/formats.md](../formats.md). Use the playoff year, except for the NFL. Its 2024 season ended with the playoffs in January and February 2025. A season that did something of its own (a strike, a pandemic) has its own entry, and a later one is not covered until it is checked.

## Versions

From 1.0.0 the package follows [semantic versioning](https://semver.org/):

| Version | What changes in it |
| --- | --- |
| Patch (1.0.**1**) | Fixes. A fix that changes how a drawing comes out is named in the [changelog](../../CHANGELOG.md). |
| Minor (1.**1**.0) | New leagues, eras, layouts, looks, languages, exports and options. A format or a word corrected from its source is named in the changelog. |
| Major (**2**.0.0) | Removing an id or an export, or a breaking change to the API, to an option's values or to the custom properties (`--tb-*`). |

League ids (`LEAGUES`), layouts, looks, themes, sizes, backgrounds, language codes, emblem ids and exports stay valid until the next major version. `playoffFormat(league, year)` keeps covering every league and year it already supports.

The drawings are tested byte for byte, and the changelog records drawing changes. To keep a drawing the same, pin an exact npm or CDN version such as `taisen-brackets@1.0.0`.

## Limits

- A bracket is a tree: every tie feeds one tie. Double elimination is not drawn. A loser can go on to another tie (`feeds: [{ tie, result: "loser" }]`), but only the play-in layout draws that edge; round-robin games (`round: 0`) are drawn as group tables by the `groups` layout, and below the tree by the others.
- Text is measured by an estimate from character classes, not a font file, so that the string is the same on every machine; a long name is cut with an ellipsis a few percent early or late.
- A series with no `bestOf` and no winner is not decided, whatever the games won say.
- On a phone the champion is at the top and the third-place match at the foot; in a wide bracket of two halves they are in the centre.
- The built-in languages are English, French, Japanese, Spanish, German, Simplified Chinese, Traditional Chinese and Korean; the Spanish, German, Chinese and Korean words were checked against Wikipedia only and need a native reader (docs/languages.md). A club or a person is not translated, and a team's short name is the same in every language.
