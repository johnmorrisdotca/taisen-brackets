# Formats by era

`playoffFormat(league, year)` returns the entry for the season, or `null` when the league had no playoff, or this package does not cover it. This page is written from the data in `src/presets.ts` by `scripts/make-formats-doc.mjs`; do not edit it by hand.

The last column cites league records and English Wikipedia. The original Wikipedia checks used the MediaWiki API on 2026-10-13. Wikipedia's text is under CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/). Entries use facts such as years, round names, series lengths, team counts and byes. The year is the year the playoffs are played in (the NHL's and the NBA's 2024 are the playoffs of the 2023–24 season), except for the NFL, whose 2024 season had playoffs in January and February 2025. Open-ended league eras apply to later seasons. World Cup formats apply only to the editions covered.

```js
import { playoffFormat } from "@johnmorrisdotca/taisen-brackets";

const format = playoffFormat("mlb", 2022);
console.log(format.rounds.map((round) => `${round.name} (${round.bestOf})`).join(", ")); // Wild Card Series (3), Division Series (5), League Championship Series (7), World Series (7)
console.log(format.byes); // 2
```

A round's `bestOf` is the length of the series, 1 for a single game or `null` for rounds such as two-legged ties decided on aggregate. `byes` is the number of teams of each half that skip the first round. `groups` names the two halves, left first, or is `null` where the bracket is not split in two. Pass the format itself as `roundNames` to `drawBracket`.

## NHL (Stanley Cup playoffs)

Default trophy emblem (`LEAGUE_EMBLEMS.nhl`, for `trophy` with an `emblems` renderer): `trophy:hockey-cup`.

| Years | Teams | Byes | Halves | Rounds (series length) | Note | Checked against |
| --- | --- | --- | --- | --- | --- | --- |
| 1943–1967 | 4 | 0 | none | Semifinals (7), Stanley Cup Final (7) | four teams in the Original Six era | [NHL playoff formats, p. 270](https://media.nhl.com/site/asset/public/ext/2023-24/2024StanleyCupFinal.pdf#page=270), [Stanley Cup playoffs](https://en.wikipedia.org/wiki/Stanley_Cup_playoffs) |
| 1968–1970 | 8 | 0 | West / East | Quarterfinals (7), Semifinals (7), Stanley Cup Final (7) | eight teams, four per division | [NHL playoff formats, p. 270](https://media.nhl.com/site/asset/public/ext/2023-24/2024StanleyCupFinal.pdf#page=270), [1968 Stanley Cup playoffs](https://en.wikipedia.org/wiki/1968_Stanley_Cup_playoffs) |
| 1971–1974 | 8 | 0 | none | Quarterfinals (7), Semifinals (7), Stanley Cup Final (7) | eight teams with interdivision semifinals | [NHL playoff formats, p. 270](https://media.nhl.com/site/asset/public/ext/2023-24/2024StanleyCupFinal.pdf#page=270), [NHL playoff formats, p. 271](https://media.nhl.com/site/asset/public/ext/2023-24/2024StanleyCupFinal.pdf#page=271), [1971 Stanley Cup playoffs](https://en.wikipedia.org/wiki/1971_Stanley_Cup_playoffs) |
| 1975–1977 | 12 | 2 | none | Preliminary Round (3), Quarterfinals (7), Semifinals (7), Stanley Cup Final (7) | 12 teams, a best-of-three preliminary round. Four division winners skipped the preliminary round. The second- and third-place teams in each division played in it. | [NHL playoff formats, p. 271](https://media.nhl.com/site/asset/public/ext/2023-24/2024StanleyCupFinal.pdf#page=271), [1977 Stanley Cup playoffs](https://en.wikipedia.org/wiki/1977_Stanley_Cup_playoffs), [Stanley Cup playoffs](https://en.wikipedia.org/wiki/Stanley_Cup_playoffs) |
| 1978–1979 | 12 | 2 | none | Preliminary Round (3), Quarterfinals (7), Semifinals (7), Stanley Cup Final (7) | 12 teams, a best-of-three preliminary round. Four division winners skipped the preliminary round. The four division runners-up and the next four teams by record played in it. | [NHL playoff formats, p. 271](https://media.nhl.com/site/asset/public/ext/2023-24/2024StanleyCupFinal.pdf#page=271), [1978 Stanley Cup playoffs](https://en.wikipedia.org/wiki/1978_Stanley_Cup_playoffs) |
| 1980–1981 | 16 | 0 | none | Preliminary Round (5), Quarterfinals (7), Semifinals (7), Stanley Cup Final (7) | 16 teams, a best-of-five preliminary round | [1981 Stanley Cup playoffs](https://en.wikipedia.org/wiki/1981_Stanley_Cup_playoffs) |
| 1982–1986 | 16 | 0 | Campbell Conference / Wales Conference | Division Semifinals (5), Division Finals (7), Conference Finals (7), Stanley Cup Final (7) | 16 teams by division, a best-of-five first round | [1984 Stanley Cup playoffs](https://en.wikipedia.org/wiki/1984_Stanley_Cup_playoffs), [Clarence Campbell Conference](https://en.wikipedia.org/wiki/Clarence_Campbell_Conference), [Prince of Wales Conference](https://en.wikipedia.org/wiki/Prince_of_Wales_Conference) |
| 1987–1993 | 16 | 0 | Campbell Conference / Wales Conference | Division Semifinals (7), Division Finals (7), Conference Finals (7), Stanley Cup Final (7) | 16 teams by division | [1990 Stanley Cup playoffs](https://en.wikipedia.org/wiki/1990_Stanley_Cup_playoffs), [Clarence Campbell Conference](https://en.wikipedia.org/wiki/Clarence_Campbell_Conference), [Prince of Wales Conference](https://en.wikipedia.org/wiki/Prince_of_Wales_Conference) |
| 1994–2013 | 16 | 0 | Western / Eastern | Conference Quarterfinals (7), Conference Semifinals (7), Conference Finals (7), Stanley Cup Final (7) | 16 teams, eight a conference, conference rounds. No playoffs in 2005 (the 2004-05 season was not played). | [1996 Stanley Cup playoffs](https://en.wikipedia.org/wiki/1996_Stanley_Cup_playoffs), [2013 Stanley Cup playoffs](https://en.wikipedia.org/wiki/2013_Stanley_Cup_playoffs) |
| 2014 on | 16 | 0 | Western / Eastern | First Round (7), Second Round (7), Conference Finals (7), Stanley Cup Final (7) | 16 teams, eight a conference, division rounds first. The first two rounds are played within divisions. | [2014 Stanley Cup playoffs](https://en.wikipedia.org/wiki/2014_Stanley_Cup_playoffs) |
| 2020 | 24 | 4 | Western / Eastern | Qualifying Round (5), First Round (7), Second Round (7), Conference Finals (7), Stanley Cup Final (7) | 24 teams: a qualifying round, then 16. The top four teams of each conference played a round robin for seeding instead of the qualifying round. | [NHL Return to Play Plan](https://www.nhl.com/news/nhl-plans-to-return-with-24-team-stanley-cup-playoffs-317031010), [2020 Stanley Cup playoffs](https://en.wikipedia.org/wiki/2020_Stanley_Cup_playoffs) |
| 2021 | 16 | 0 | none | First Round (7), Second Round (7), Stanley Cup Semifinals (7), Stanley Cup Final (7) | 16 teams in four divisions. Four temporary divisions: the semifinals were between division winners, not conferences. | [2021 Stanley Cup playoffs](https://en.wikipedia.org/wiki/2021_Stanley_Cup_playoffs) |

## NBA

Default trophy emblem (`LEAGUE_EMBLEMS.nba`, for `trophy` with an `emblems` renderer): `trophy:basketball`.

| Years | Teams | Byes | Halves | Rounds (series length) | Note | Checked against |
| --- | --- | --- | --- | --- | --- | --- |
| 1975–1976 | 10 | 3 | Western / Eastern | First Round (3), Conference Semifinals (7), Conference Finals (7), NBA Finals (7) | 10 teams, a best-of-three first round. One first-round series per conference. The other three teams in each conference entered in the semifinals. | [NBA 1974-75 season review](https://www.nba.com/news/history-season-review-1974-75), [NBA 1975-76 season review](https://www.nba.com/news/history-season-review-1975-76), [NBA playoffs](https://en.wikipedia.org/wiki/NBA_playoffs) |
| 1977–1983 | 12 | 2 | Western / Eastern | First Round (3), Conference Semifinals (7), Conference Finals (7), NBA Finals (7) | 12 teams, a best-of-three first round. Division winners had a bye. | [NBA playoffs](https://en.wikipedia.org/wiki/NBA_playoffs) |
| 1984–2002 | 16 | 0 | Western / Eastern | First Round (5), Conference Semifinals (7), Conference Finals (7), NBA Finals (7) | 16 teams, a best-of-five first round | [NBA playoffs](https://en.wikipedia.org/wiki/NBA_playoffs) |
| 2003 on | 16 | 0 | Western / Eastern | First Round (7), Conference Semifinals (7), Conference Finals (7), NBA Finals (7) | 16 teams, best-of-seven throughout. Since 2021 a play-in tournament decides the seventh and eighth seeds of each conference. | [NBA playoffs](https://en.wikipedia.org/wiki/NBA_playoffs) |

## MLB

Default trophy emblem (`LEAGUE_EMBLEMS.mlb`, for `trophy` with an `emblems` renderer): `trophy:baseball`.

| Years | Teams | Byes | Halves | Rounds (series length) | Note | Checked against |
| --- | --- | --- | --- | --- | --- | --- |
| 1903 | 2 | 0 | none | World Series (9) | two league champions, a best-of-nine World Series | [MLB World Series history](https://www.mlb.com/postseason/history/world-series), [1903 World Series](https://en.wikipedia.org/wiki/1903_World_Series) |
| 1905–1918 | 2 | 0 | none | World Series (7) | two league champions, a best-of-seven World Series. No World Series was played in 1904. | [MLB World Series history](https://www.mlb.com/postseason/history/world-series), [World Series](https://en.wikipedia.org/wiki/World_Series) |
| 1919–1921 | 2 | 0 | none | World Series (9) | two league champions, a best-of-nine World Series | [MLB World Series history](https://www.mlb.com/postseason/history/world-series), [World Series](https://en.wikipedia.org/wiki/World_Series) |
| 1922–1968 | 2 | 0 | none | World Series (7) | two league champions, a best-of-seven World Series | [MLB World Series history](https://www.mlb.com/postseason/history/world-series), [World Series](https://en.wikipedia.org/wiki/World_Series) |
| 1969–1984 | 4 | 0 | American League / National League | League Championship Series (5), World Series (7) | two rounds, a best-of-five league championship series | [Major League Baseball postseason](https://en.wikipedia.org/wiki/Major_League_Baseball_postseason) |
| 1981 | 8 | 0 | American League / National League | Division Series (5), League Championship Series (5), World Series (7) | a split season: a division series first | [Major League Baseball postseason](https://en.wikipedia.org/wiki/Major_League_Baseball_postseason) |
| 1985–1993 | 4 | 0 | American League / National League | League Championship Series (7), World Series (7) | two rounds, a best-of-seven league championship series | [Major League Baseball postseason](https://en.wikipedia.org/wiki/Major_League_Baseball_postseason) |
| 1995–2011 | 8 | 0 | American League / National League | Division Series (5), League Championship Series (7), World Series (7) | 8 teams, division series. No postseason in 1994: the season ended on 11 August with the players' strike. | [Major League Baseball postseason](https://en.wikipedia.org/wiki/Major_League_Baseball_postseason), [1994 Major League Baseball season](https://en.wikipedia.org/wiki/1994_Major_League_Baseball_season) |
| 2012–2019 | 10 | 3 | American League / National League | Wild Card Game (1), Division Series (5), League Championship Series (7), World Series (7) | 10 teams, a wild card game. The three division winners of each league skip the wild card game. | [Major League Baseball postseason](https://en.wikipedia.org/wiki/Major_League_Baseball_postseason) |
| 2020 | 16 | 0 | American League / National League | Wild Card Series (3), Division Series (5), League Championship Series (7), World Series (7) | 16 teams, a best-of-three wild card series | [Major League Baseball postseason](https://en.wikipedia.org/wiki/Major_League_Baseball_postseason) |
| 2021 | 10 | 3 | American League / National League | Wild Card Game (1), Division Series (5), League Championship Series (7), World Series (7) | 10 teams, a wild card game | [Major League Baseball postseason](https://en.wikipedia.org/wiki/Major_League_Baseball_postseason) |
| 2022 on | 12 | 2 | American League / National League | Wild Card Series (3), Division Series (5), League Championship Series (7), World Series (7) | 12 teams, the top two seeds of each league have a bye | [Major League Baseball postseason](https://en.wikipedia.org/wiki/Major_League_Baseball_postseason) |

## NFL

Default trophy emblem (`LEAGUE_EMBLEMS.nfl`, for `trophy` with an `emblems` renderer): `trophy:football`.

| Years | Teams | Byes | Halves | Rounds (series length) | Note | Checked against |
| --- | --- | --- | --- | --- | --- | --- |
| 1970–1977 | 8 | 0 | AFC / NFC | Divisional Playoffs (1), Conference Championships (1), Super Bowl (1) | 8 teams | [NFL playoffs](https://en.wikipedia.org/wiki/NFL_playoffs), [1975–76 NFL playoffs](https://en.wikipedia.org/wiki/1975–76_NFL_playoffs) |
| 1978–1989 | 10 | 3 | AFC / NFC | Wild Card (1), Divisional (1), Conference Championship (1), Super Bowl (1) | 10 teams, the division winners have a bye | [NFL playoffs](https://en.wikipedia.org/wiki/NFL_playoffs), [1983–84 NFL playoffs](https://en.wikipedia.org/wiki/1983–84_NFL_playoffs) |
| 1982 | 16 | 0 | AFC / NFC | First Round (1), Second Round (1), Conference Championship (1), Super Bowl (1) | 16 teams after the players' strike | [NFL playoffs](https://en.wikipedia.org/wiki/NFL_playoffs), [1982–83 NFL playoffs](https://en.wikipedia.org/wiki/1982–83_NFL_playoffs) |
| 1990–2019 | 12 | 2 | AFC / NFC | Wild Card (1), Divisional (1), Conference Championship (1), Super Bowl (1) | 12 teams, the top two seeds have a bye | [NFL playoffs](https://en.wikipedia.org/wiki/NFL_playoffs) |
| 2020 on | 14 | 1 | AFC / NFC | Wild Card (1), Divisional (1), Conference Championship (1), Super Bowl (1) | 14 teams, the top seed has a bye | [NFL playoffs](https://en.wikipedia.org/wiki/NFL_playoffs) |

## CFL

Default trophy emblem (`LEAGUE_EMBLEMS.cfl`, for `trophy` with an `emblems` renderer): `trophy:canadian-bowl`.

| Years | Teams | Byes | Halves | Rounds (series length) | Note | Checked against |
| --- | --- | --- | --- | --- | --- | --- |
| 1995 | 8 | 0 | North / South | Division Semi-Final (1), Division Final (1), Grey Cup (1) | eight teams in North and South divisions. Winnipeg, a North Division team, played in the South playoff bracket. | [BC Lions season records, p. 15](https://static.cfl.ca/wp-content/uploads/sites/2/2015/12/02064054/Year-by-Year-part-1.pdf#page=15), [1995 CFL season](https://en.wikipedia.org/wiki/1995_CFL_season) |
| 1996–2026 | 6 | 1 | West / East | Division Semi-Final (1), Division Final (1), Grey Cup (1) | division semi-finals and finals, with a crossover. Three teams of each division qualify and the first-placed team has a bye. A fourth-placed team with a better record than the third-placed team of the other division takes that place. The 2020 season was cancelled. The league has announced an eight-team format from 2027. | [CFL season cancellation](https://press.cfl.ca/canadian-football-league-shifts-its-focus-to-2021-and-beyond), [1996 CFL season](https://en.wikipedia.org/wiki/1996_CFL_season), [2012 CFL season](https://en.wikipedia.org/wiki/2012_CFL_season), [2019 CFL season](https://en.wikipedia.org/wiki/2019_CFL_season), [CFL playoffs](https://en.wikipedia.org/wiki/CFL_playoffs) |

## MLS

Default trophy emblem (`LEAGUE_EMBLEMS.mls`, for `trophy` with an `emblems` renderer): `trophy:cup`.

| Years | Teams | Byes | Halves | Rounds (series length) | Note | Checked against |
| --- | --- | --- | --- | --- | --- | --- |
| 1996–1999 | 8 | 0 | Western / Eastern | Conference Semifinals (3), Conference Finals (3), MLS Cup (1) | eight teams, two best-of-three rounds. A shoot-out decided a tied match in either series. | [MLS playoff formats, p. 186](https://images.mlssoccer.com/image/upload/fl_attachment/prd-league/kzljpdojkdudarjxclg3.pdf#page=186), [MLS Cup Playoffs](https://en.wikipedia.org/wiki/MLS_Cup_Playoffs) |
| 2003–2010 | 8 | 0 | Western / Eastern | Conference Semifinals, Conference Finals (1), MLS Cup (1) | eight teams, two-legged conference semifinals. From 2007, wild-card qualifiers could cross to the other conference bracket to balance the field. | [MLS playoff formats, p. 186](https://images.mlssoccer.com/image/upload/fl_attachment/prd-league/kzljpdojkdudarjxclg3.pdf#page=186), [MLS Cup Playoffs](https://en.wikipedia.org/wiki/MLS_Cup_Playoffs) |
| 2011 | 10 | 3 | Western / Eastern | Wild Card Round (1), Conference Semifinals, Conference Finals (1), MLS Cup (1) | 10 teams, a single-game wild card round. Six teams qualified directly for the two-legged conference semifinals. Four wild cards played for the other two spots. | [MLS playoff formats, p. 186](https://images.mlssoccer.com/image/upload/fl_attachment/prd-league/kzljpdojkdudarjxclg3.pdf#page=186), [2011 MLS Cup Playoffs](https://en.wikipedia.org/wiki/2011_MLS_Cup_Playoffs) |
| 2012–2014 | 10 | 3 | Western / Eastern | Knockout Round (1), Conference Semifinals, Conference Finals, MLS Cup (1) | 10 teams, a knockout match in each conference. The fourth and fifth seeds in each conference played for a place in the semifinals. The semifinals and conference finals used aggregate goals over two legs. | [MLS playoff formats, p. 186](https://images.mlssoccer.com/image/upload/fl_attachment/prd-league/kzljpdojkdudarjxclg3.pdf#page=186), [MLS Cup Playoffs](https://en.wikipedia.org/wiki/MLS_Cup_Playoffs) |
| 2015–2018 | 12 | 2 | Western / Eastern | Knockout Round (1), Conference Semifinals, Conference Finals, MLS Cup (1) | 12 teams, two knockout matches in each conference. The top two in each conference entered in the semifinals. The semifinals and conference finals used aggregate goals over two legs. | [MLS playoff formats, p. 186](https://images.mlssoccer.com/image/upload/fl_attachment/prd-league/kzljpdojkdudarjxclg3.pdf#page=186), [MLS Cup Playoffs](https://en.wikipedia.org/wiki/MLS_Cup_Playoffs) |
| 2019–2022 | 14 | 1 | Western / Eastern | Round One (1), Conference Semifinals (1), Conference Finals (1), MLS Cup (1) | 14 teams, all single-elimination matches. Only the first seed in each conference had a bye. The separate 2020 format had an Eastern Conference play-in and is outside this era. | [MLS playoff formats, p. 186](https://images.mlssoccer.com/image/upload/fl_attachment/prd-league/kzljpdojkdudarjxclg3.pdf#page=186), [MLS Cup Playoffs](https://en.wikipedia.org/wiki/MLS_Cup_Playoffs) |
| 2023–2026 | 18 | 7 | Western / Eastern | Wild Card Round (1), Round One (3), Conference Semifinals (1), Conference Finals (1), MLS Cup (1) | 18 teams, nine a conference: a wild card match, then best of three. The teams ranked 8th and 9th of each conference play one wild card match (settled by a shoot-out if level); the other seven teams skip it. Round One is a best-of-three series (a game level after play is settled by a shoot-out, and counts as a win); the rest are single matches. | [2026 MLS competition guidelines](https://www.mlssoccer.com/league-reports/competition-guidelines/), [MLS Cup Playoffs](https://en.wikipedia.org/wiki/MLS_Cup_Playoffs), [2024 MLS Cup Playoffs](https://en.wikipedia.org/wiki/2024_MLS_Cup_Playoffs) |
| 2027 | 16 | 0 | Western / Eastern | First Round (1), Conference Semifinals (1), Conference Finals (1), MLS Cup (1) | Sprint Season: 16 teams, all single-elimination matches. Eight teams per conference advance. The conference champions meet in MLS Cup. The first three labels describe the bracket stages pending the postseason schedule. | [2027 MLS Sprint Season schedule](https://www.mlssoccer.com/news/major-league-soccer-announces-2027-sprint-season-schedule), [MLS Cup Playoffs](https://en.wikipedia.org/wiki/MLS_Cup_Playoffs) |
| 2028 on | 16 | 0 | none | First Round, Quarterfinals, Semifinals (1), MLS Cup (1) | 16 teams, two aggregate rounds followed by single matches. The first two rounds are two-legged ties. Teams are seeded from the league-wide table, with places reserved for division winners. The 2027–28 season is indexed by 2028, the year of its playoffs. | [2027–28 MLS competition announcement](https://www.mlssoccer.com/news/mls-announces-new-competition-format-for-the-2027-28-mls-season), [MLS Cup Playoffs](https://en.wikipedia.org/wiki/MLS_Cup_Playoffs) |

## FIFA World Cup

Default trophy emblem (`LEAGUE_EMBLEMS.worldcup`, for `trophy` with an `emblems` renderer): `trophy:soccer-globe`.

| Years | Teams | Byes | Halves | Rounds (series length) | Note | Checked against |
| --- | --- | --- | --- | --- | --- | --- |
| 1930 | 4 | 0 | none | Semi-finals (1), Final (1) | four group winners, straight to the semi-finals | [1930 FIFA World Cup](https://en.wikipedia.org/wiki/1930_FIFA_World_Cup) |
| 1934–1938 | 16 | 0 | none | Round of 16 (1), Quarter-finals (1), Semi-finals (1), Final (1) | 16 teams, straight knockout, drawn matches replayed. A match still level after extra time was replayed (1934, 1938). There was a third-place match in both. In 1938 Austria withdrew, so 15 teams played. | [1934 FIFA World Cup](https://en.wikipedia.org/wiki/1934_FIFA_World_Cup), [FIFA World Cup](https://en.wikipedia.org/wiki/FIFA_World_Cup) |
| 1954–1970 | 8 | 0 | none | Quarter-finals (1), Semi-finals (1), Final (1) | knockout from the quarter-finals. With a third-place match. | [1954 FIFA World Cup](https://en.wikipedia.org/wiki/1954_FIFA_World_Cup), [FIFA World Cup](https://en.wikipedia.org/wiki/FIFA_World_Cup) |
| 1974–1978 | 4 | 0 | none | Final (1) | a second group stage, then the final. No semi-finals: the winners of the two second-round groups played the final, the runners-up the third-place match. | [1974 FIFA World Cup](https://en.wikipedia.org/wiki/1974_FIFA_World_Cup), [1978 FIFA World Cup](https://en.wikipedia.org/wiki/1978_FIFA_World_Cup) |
| 1982 | 4 | 0 | none | Semi-finals (1), Final (1) | a second group stage, then semi-finals | [1982 FIFA World Cup](https://en.wikipedia.org/wiki/1982_FIFA_World_Cup) |
| 1986–2022 | 16 | 0 | none | Round of 16 (1), Quarter-finals (1), Semi-finals (1), Final (1) | 16 teams in the knockout. With a third-place match. | [1986 FIFA World Cup](https://en.wikipedia.org/wiki/1986_FIFA_World_Cup), [FIFA World Cup](https://en.wikipedia.org/wiki/FIFA_World_Cup) |
| 2026 on | 32 | 0 | none | Round of 32 (1), Round of 16 (1), Quarter-finals (1), Semi-finals (1), Final (1) | 48 teams, a round of 32. With a third-place match. Later editions are not covered until checked. | [FIFA World Cup](https://en.wikipedia.org/wiki/FIFA_World_Cup) |
