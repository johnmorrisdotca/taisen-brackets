/**
 * Playoff formats by era: the round names, the length of each round's series and who has a bye, for six North
 * American leagues and the FIFA World Cup. Each era lists the records or articles it was checked against in `sources`.
 * Where a season did something of its own (a strike, a pandemic) it has
 * its own entry. The year is the year the playoffs are played in (the NHL's and the NBA's 2024 are the 2024 playoffs, of the 2023-24 season), except for the NFL, whose year is its season's: 2024 is the season played in 2024, with playoffs in January and February 2025.
 */

/**
 * A league with a playoff format by era: `nhl`, `nba`, `mlb`, `nfl`, `cfl`, `mls` or `worldcup`.
 *
 * @example
 * ```ts
 * import { playoffFormat, type League } from "@johnmorrisdotca/taisen-brackets";
 *
 * const league: League = "nhl";
 * console.log(playoffFormat(league, 2024)?.teams);
 * ```
 */
export type League = "nhl" | "nba" | "mlb" | "nfl" | "cfl" | "mls" | "worldcup";

/**
 * One round of a playoff format: its name, and how many games a best-of series can take (1 for a single game).
 *
 * @example
 * ```ts
 * import { playoffFormat, type PlayoffRound } from "@johnmorrisdotca/taisen-brackets";
 *
 * const rounds: PlayoffRound[] = playoffFormat("nba", 2024)?.rounds ?? [];
 * console.log(rounds.map((round) => `${round.name}: ${round.bestOf}`));
 * ```
 */
export interface PlayoffRound {
  /** The round's name as the league calls it. */
  name: string;
  /** The length of a uniform best-of series, or 1 for single games. Null for aggregate ties, group play or mixed formats. */
  bestOf: number | null;
}

/**
 * A league's playoff format in one era: the years it ran, its rounds, how many teams it took, its byes and its sources.
 *
 * @example
 * ```ts
 * import { playoffFormat, type PlayoffFormat } from "@johnmorrisdotca/taisen-brackets";
 *
 * const format: PlayoffFormat | null = playoffFormat("nhl", 2024);
 * console.log(format?.label, format?.rounds.length);
 * ```
 */
export interface PlayoffFormat {
  league: League;
  /** The season (or edition) this was asked for. */
  year: number;
  /** The first and last year of the era this entry covers; `to` is null while it is current. */
  from: number;
  to: number | null;
  /** The era in a few words. */
  label: string;
  /** The rounds, first round first. */
  rounds: PlayoffRound[];
  /** How many teams start the bracket, or null where it varies. */
  teams: number | null;
  /** First-round byes per half. With no named halves, twice this value is the total. */
  byes: number;
  /** The names of the two halves, left first, or null where the bracket is not split in two. */
  groups: readonly [string, string] | null;
  note?: string;
  /** The league's default emblem id (`LEAGUE_EMBLEMS`), for `trophy` with an `emblems` renderer. */
  emblem: string;
  /** The league records and English Wikipedia articles this entry was checked against. */
  sources: readonly string[];
}

/**
 * The emblem each league's champion gets by default: an id of `@johnmorrisdotca/dougu-sports` (generic forms, no league's own mark). Pass it as
 * `trophy` together with an `emblems` renderer; with no renderer it draws nothing. A cup for MLS because the MLS Cup is one.
 *
 * @example
 * ```ts
 * import { LEAGUE_EMBLEMS } from "@johnmorrisdotca/taisen-brackets";
 *
 * console.log(LEAGUE_EMBLEMS.nhl);
 * ```
 */
export const LEAGUE_EMBLEMS: Readonly<Record<League, string>> = Object.freeze({
  nhl: "trophy:hockey-cup",
  nba: "trophy:basketball",
  mlb: "trophy:baseball",
  nfl: "trophy:football",
  cfl: "trophy:canadian-bowl",
  mls: "trophy:cup",
  worldcup: "trophy:soccer-globe",
});

interface Era extends Omit<PlayoffFormat, "year" | "to" | "emblem"> { to: number | null; years?: readonly number[]; except?: readonly number[] }

/** The address of English Wikipedia articles, by title. */
const wiki = (...titles: string[]) => titles.map((t) => `https://en.wikipedia.org/wiki/${t.replace(/ /g, "_")}`);
const r = (name: string, bestOf: number | null = 7): PlayoffRound => ({ name, bestOf });
const sevens = (...names: string[]) => names.map((n) => r(n, 7));

const WEST_EAST = ["Western", "Eastern"] as const;
const AL_NL = ["American League", "National League"] as const;
const AFC_NFC = ["AFC", "NFC"] as const;
const NHL_GUIDE = "https://media.nhl.com/site/asset/public/ext/2023-24/2024StanleyCupFinal.pdf";
const NHL_EARLY_FORMATS = "https://media.nhl.com/site/asset/public/ext/2024-25/2025StanleyCupPlayoffs_1stRound.pdf#page=9";
const NBA_GUIDE = "https://cdn.nba.com/manage/2026/10/2026-27-NBA-Guide_v2.pdf";
const NFL_RECORDS = "https://static.www.nfl.com/image/upload/league/apps/league-site/media-guides/2022/2022_NFL_Record_and_Fact_Book.pdf?cid=nfl-history";
const CFL_GUIDE = "https://static.cfl.ca/wp-content/uploads/2026-CFL-Guide.pdf";
const WORLD_SERIES = "https://www.mlb.com/postseason/history/world-series";
const MLS_GUIDE = "https://images.mlssoccer.com/image/upload/fl_attachment/prd-league/kzljpdojkdudarjxclg3.pdf#page=186";
const ERAS: Record<League, readonly Era[]> = {
  nhl: [
    { league: "nhl", from: 1927, to: 1928, label: "six teams, with divisional paths to the final", teams: 6, byes: 1, groups: ["Canadian Division", "American Division"], rounds: [r("Quarterfinals", null), r("Semifinals", null), r("Stanley Cup Final", 5)], note: "The top team in each division skipped the quarterfinals. Both early rounds were two-game total-goals series. The 1927 final ended with two wins and two ties.", sources: [NHL_EARLY_FORMATS, "https://www.nhl.com/news/boston-bruins-ottawa-senators-met-in-first-all-nhl-stanley-cup-final-288501000"] },
    { league: "nhl", from: 1929, to: 1930, label: "six teams, with interdivision series", teams: 6, byes: 1, groups: null, rounds: [r("Quarterfinals", null), r("Semifinals", null), r("Stanley Cup Final", 3)], note: "The division winners skipped the quarterfinals and met in a best-of-five semifinal. The second- and third-place teams met their counterparts in two-game total-goals quarterfinals. Those winners met in a best-of-three semifinal.", sources: [NHL_EARLY_FORMATS, "https://records.nhl.com/playoff-summary/series-results?season=19291930"] },
    { league: "nhl", from: 1931, to: 1936, label: "six teams, with total-goals ties and a best-of-five final", teams: 6, byes: 1, groups: null, rounds: [r("Quarterfinals", null), r("Semifinals", null), r("Stanley Cup Final", 5)], note: "The division winners skipped the quarterfinals and met in a best-of-five semifinal. The two quarterfinals and the other semifinal were two-game total-goals series.", sources: [NHL_EARLY_FORMATS, "https://records.nhl.com/playoff-summary/series-results?season=19301931"] },
    { league: "nhl", from: 1937, to: 1938, label: "six teams, with best-of-three quarterfinals", teams: 6, byes: 1, groups: null, rounds: [r("Quarterfinals", 3), r("Semifinals", null), r("Stanley Cup Final", 5)], note: "The division winners skipped the quarterfinals and met in a best-of-five semifinal. The quarterfinal winners met in a best-of-three semifinal.", sources: [NHL_EARLY_FORMATS, "https://records.nhl.com/playoff-summary/series-results?season=19371938"] },
    { league: "nhl", from: 1939, to: 1942, label: "six teams from one league table", teams: 6, byes: 1, groups: null, rounds: [r("Quarterfinals", 3), r("Semifinals", null), r("Stanley Cup Final", 7)], note: "The top two teams skipped the quarterfinals and met in a best-of-seven semifinal. The third team played the fourth, and the fifth played the sixth, in best-of-three quarterfinals. The winners met in a best-of-three semifinal.", sources: [NHL_EARLY_FORMATS] },
    { league: "nhl", from: 1943, to: 1967, label: "four teams in the Original Six era", teams: 4, byes: 0, groups: null, rounds: sevens("Semifinals", "Stanley Cup Final"), sources: [`${NHL_GUIDE}#page=270`, ...wiki("Stanley Cup playoffs")] },
    { league: "nhl", from: 1968, to: 1970, label: "eight teams, four per division", teams: 8, byes: 0, groups: ["West", "East"], rounds: sevens("Quarterfinals", "Semifinals", "Stanley Cup Final"), sources: [`${NHL_GUIDE}#page=270`, ...wiki("1968 Stanley Cup playoffs")] },
    { league: "nhl", from: 1971, to: 1974, label: "eight teams with interdivision semifinals", teams: 8, byes: 0, groups: null, rounds: sevens("Quarterfinals", "Semifinals", "Stanley Cup Final"), sources: [`${NHL_GUIDE}#page=270`, `${NHL_GUIDE}#page=271`, ...wiki("1971 Stanley Cup playoffs")] },
    { league: "nhl", from: 1975, to: 1977, label: "12 teams, a best-of-three preliminary round", teams: 12, byes: 2, groups: null, rounds: [r("Preliminary Round", 3), ...sevens("Quarterfinals", "Semifinals", "Stanley Cup Final")], note: "Four division winners skipped the preliminary round. The second- and third-place teams in each division played in it.", sources: [`${NHL_GUIDE}#page=271`, ...wiki("1977 Stanley Cup playoffs", "Stanley Cup playoffs")] },
    { league: "nhl", from: 1978, to: 1979, label: "12 teams, a best-of-three preliminary round", teams: 12, byes: 2, groups: null, rounds: [r("Preliminary Round", 3), ...sevens("Quarterfinals", "Semifinals", "Stanley Cup Final")], note: "Four division winners skipped the preliminary round. The four division runners-up and the next four teams by record played in it.", sources: [`${NHL_GUIDE}#page=271`, ...wiki("1978 Stanley Cup playoffs")] },
    { league: "nhl", from: 1980, to: 1981, label: "16 teams, a best-of-five preliminary round", teams: 16, byes: 0, groups: null, rounds: [r("Preliminary Round", 5), ...sevens("Quarterfinals", "Semifinals", "Stanley Cup Final")], sources: wiki("1981 Stanley Cup playoffs") },
    { league: "nhl", from: 1982, to: 1986, label: "16 teams by division, a best-of-five first round", teams: 16, byes: 0, groups: ["Campbell Conference", "Wales Conference"], rounds: [r("Division Semifinals", 5), ...sevens("Division Finals", "Conference Finals", "Stanley Cup Final")], sources: wiki("1984 Stanley Cup playoffs", "Clarence Campbell Conference", "Prince of Wales Conference") },
    { league: "nhl", from: 1987, to: 1993, label: "16 teams by division", teams: 16, byes: 0, groups: ["Campbell Conference", "Wales Conference"], rounds: sevens("Division Semifinals", "Division Finals", "Conference Finals", "Stanley Cup Final"), sources: wiki("1990 Stanley Cup playoffs", "Clarence Campbell Conference", "Prince of Wales Conference") },
    { league: "nhl", from: 1994, to: 2013, label: "16 teams, eight a conference, conference rounds", teams: 16, byes: 0, groups: WEST_EAST, rounds: sevens("Conference Quarterfinals", "Conference Semifinals", "Conference Finals", "Stanley Cup Final"), except: [2005], note: "No playoffs in 2005 (the 2004-05 season was not played).", sources: wiki("1996 Stanley Cup playoffs", "2013 Stanley Cup playoffs") },
    { league: "nhl", from: 2014, to: null, label: "16 teams, eight a conference, division rounds first", teams: 16, byes: 0, groups: WEST_EAST, rounds: sevens("First Round", "Second Round", "Conference Finals", "Stanley Cup Final"), except: [2020, 2021], note: "The first two rounds are played within divisions.", sources: wiki("2014 Stanley Cup playoffs") },
    { league: "nhl", from: 2020, to: 2020, label: "24 teams: a qualifying round, then 16", teams: 24, byes: 4, groups: WEST_EAST, rounds: [r("Qualifying Round", 5), ...sevens("First Round", "Second Round", "Conference Finals", "Stanley Cup Final")], note: "The top four teams of each conference played a round robin for seeding instead of the qualifying round.", sources: ["https://www.nhl.com/news/nhl-plans-to-return-with-24-team-stanley-cup-playoffs-317031010", ...wiki("2020 Stanley Cup playoffs")] },
    { league: "nhl", from: 2021, to: 2021, label: "16 teams in four divisions", teams: 16, byes: 0, groups: null, rounds: sevens("First Round", "Second Round", "Stanley Cup Semifinals", "Stanley Cup Final"), note: "Four temporary divisions: the semifinals were between division winners, not conferences.", sources: wiki("2021 Stanley Cup playoffs") },
  ],
  nba: [
    { league: "nba", from: 1947, to: 1948, label: "six teams, with interdivision series", teams: 6, byes: 1, groups: null, rounds: [r("Quarterfinals", 3), r("Semifinals", null), r("NBA Finals", 7)], note: "The BAA division winners skipped the quarterfinals and met in a best-of-seven semifinal. The second- and third-place teams played their counterparts in the quarterfinals, and those winners met in a best-of-three semifinal.", sources: [`${NBA_GUIDE}#page=1010`, `${NBA_GUIDE}#page=1005`] },
    { league: "nba", from: 1949, to: 1949, label: "eight teams in two BAA divisions", teams: 8, byes: 0, groups: WEST_EAST, rounds: [r("Division Semifinals", 3), r("Division Finals", 3), r("NBA Finals", 7)], sources: [`${NBA_GUIDE}#page=1001`] },
    { league: "nba", from: 1950, to: 1950, label: "12 teams in three divisions", teams: 12, byes: 0, groups: null, rounds: [r("Division Semifinals", 3), r("Division Finals", 3), r("NBA Semifinals", 3), r("NBA Finals", 7)], note: "Four teams per division entered the bracket. The Eastern champion advanced from the division final to the NBA Finals. The Central and Western champions met in the NBA semifinal.", sources: [`${NBA_GUIDE}#page=996`, "https://www.nba.com/news/history-season-review-1949-50"] },
    { league: "nba", from: 1951, to: 1953, label: "eight teams, with best-of-five division finals", teams: 8, byes: 0, groups: WEST_EAST, rounds: [r("Division Semifinals", 3), r("Division Finals", 5), r("NBA Finals", 7)], sources: [`${NBA_GUIDE}#page=989`, `${NBA_GUIDE}#page=984`, `${NBA_GUIDE}#page=980`] },
    { league: "nba", from: 1954, to: 1954, label: "six teams, opening with division round robins", teams: 6, byes: 0, groups: WEST_EAST, rounds: [r("Round Robin", null), r("Division Finals", 3), r("NBA Finals", 7)], note: "Three teams played in each division's round robin. The top two advanced to the division final.", sources: [`${NBA_GUIDE}#page=976`] },
    { league: "nba", from: 1955, to: 1957, label: "six teams, with best-of-five division finals", teams: 6, byes: 1, groups: WEST_EAST, rounds: [r("Division Semifinals", 3), r("Division Finals", 5), r("NBA Finals", 7)], note: "The top team in each division entered in the division finals.", sources: [`${NBA_GUIDE}#page=972`, `${NBA_GUIDE}#page=968`, `${NBA_GUIDE}#page=964`] },
    { league: "nba", from: 1958, to: 1960, label: "six teams, with best-of-seven division finals", teams: 6, byes: 1, groups: WEST_EAST, rounds: [r("Division Semifinals", 3), ...sevens("Division Finals", "NBA Finals")], sources: [`${NBA_GUIDE}#page=960`, `${NBA_GUIDE}#page=956`, `${NBA_GUIDE}#page=952`] },
    { league: "nba", from: 1961, to: 1966, label: "six teams, with best-of-five division semifinals", teams: 6, byes: 1, groups: WEST_EAST, rounds: [r("Division Semifinals", 5), ...sevens("Division Finals", "NBA Finals")], sources: [`${NBA_GUIDE}#page=948`, `${NBA_GUIDE}#page=928`] },
    { league: "nba", from: 1967, to: 1967, label: "eight teams, with best-of-five division semifinals", teams: 8, byes: 0, groups: WEST_EAST, rounds: [r("Division Semifinals", 5), ...sevens("Division Finals", "NBA Finals")], sources: [`${NBA_GUIDE}#page=924`] },
    { league: "nba", from: 1968, to: 1970, label: "eight teams by division, best-of-seven throughout", teams: 8, byes: 0, groups: WEST_EAST, rounds: sevens("Division Semifinals", "Division Finals", "NBA Finals"), sources: [`${NBA_GUIDE}#page=919`, `${NBA_GUIDE}#page=914`, `${NBA_GUIDE}#page=908`] },
    { league: "nba", from: 1971, to: 1974, label: "eight teams by conference, best-of-seven throughout", teams: 8, byes: 0, groups: WEST_EAST, rounds: sevens("Conference Semifinals", "Conference Finals", "NBA Finals"), sources: [`${NBA_GUIDE}#page=902`, `${NBA_GUIDE}#page=881`] },
    { league: "nba", from: 1975, to: 1976, label: "10 teams, a best-of-three first round", teams: 10, byes: 3, groups: WEST_EAST, rounds: [r("First Round", 3), ...sevens("Conference Semifinals", "Conference Finals", "NBA Finals")], note: "One first-round series per conference. The other three teams in each conference entered in the semifinals.", sources: ["https://www.nba.com/news/history-season-review-1974-75", "https://www.nba.com/news/history-season-review-1975-76", ...wiki("NBA playoffs")] },
    { league: "nba", from: 1977, to: 1983, label: "12 teams, a best-of-three first round", teams: 12, byes: 2, groups: WEST_EAST, rounds: [r("First Round", 3), ...sevens("Conference Semifinals", "Conference Finals", "NBA Finals")], note: "Division winners had a bye.", sources: wiki("NBA playoffs") },
    { league: "nba", from: 1984, to: 2002, label: "16 teams, a best-of-five first round", teams: 16, byes: 0, groups: WEST_EAST, rounds: [r("First Round", 5), ...sevens("Conference Semifinals", "Conference Finals", "NBA Finals")], sources: wiki("NBA playoffs") },
    { league: "nba", from: 2003, to: null, label: "16 teams, best-of-seven throughout", teams: 16, byes: 0, groups: WEST_EAST, rounds: sevens("First Round", "Conference Semifinals", "Conference Finals", "NBA Finals"), note: "Since 2021 a play-in tournament decides the seventh and eighth seeds of each conference.", sources: wiki("NBA playoffs") },
  ],
  mlb: [
    { league: "mlb", from: 1903, to: 1903, label: "two league champions, a best-of-nine World Series", teams: 2, byes: 0, groups: null, rounds: [r("World Series", 9)], sources: [WORLD_SERIES, ...wiki("1903 World Series")] },
    { league: "mlb", from: 1905, to: 1918, label: "two league champions, a best-of-seven World Series", teams: 2, byes: 0, groups: null, rounds: [r("World Series", 7)], note: "No World Series was played in 1904.", sources: [WORLD_SERIES, ...wiki("World Series")] },
    { league: "mlb", from: 1919, to: 1921, label: "two league champions, a best-of-nine World Series", teams: 2, byes: 0, groups: null, rounds: [r("World Series", 9)], sources: [WORLD_SERIES, ...wiki("World Series")] },
    { league: "mlb", from: 1922, to: 1968, label: "two league champions, a best-of-seven World Series", teams: 2, byes: 0, groups: null, rounds: [r("World Series", 7)], sources: [WORLD_SERIES, ...wiki("World Series")] },
    { league: "mlb", from: 1969, to: 1984, label: "two rounds, a best-of-five league championship series", teams: 4, byes: 0, groups: AL_NL, rounds: [r("League Championship Series", 5), r("World Series", 7)], except: [1981], sources: wiki("Major League Baseball postseason") },
    { league: "mlb", from: 1981, to: 1981, label: "a split season: a division series first", teams: 8, byes: 0, groups: AL_NL, rounds: [r("Division Series", 5), r("League Championship Series", 5), r("World Series", 7)], sources: wiki("Major League Baseball postseason") },
    { league: "mlb", from: 1985, to: 1993, label: "two rounds, a best-of-seven league championship series", teams: 4, byes: 0, groups: AL_NL, rounds: [r("League Championship Series", 7), r("World Series", 7)], sources: wiki("Major League Baseball postseason") },
    { league: "mlb", from: 1995, to: 2011, label: "8 teams, division series", teams: 8, byes: 0, groups: AL_NL, rounds: [r("Division Series", 5), r("League Championship Series", 7), r("World Series", 7)], note: "No postseason in 1994: the season ended on 11 August with the players' strike.", sources: wiki("Major League Baseball postseason", "1994 Major League Baseball season") },
    { league: "mlb", from: 2012, to: 2019, label: "10 teams, a wild card game", teams: 10, byes: 3, groups: AL_NL, rounds: [r("Wild Card Game", 1), r("Division Series", 5), r("League Championship Series", 7), r("World Series", 7)], note: "The three division winners of each league skip the wild card game.", except: [2020], sources: wiki("Major League Baseball postseason") },
    { league: "mlb", from: 2020, to: 2020, label: "16 teams, a best-of-three wild card series", teams: 16, byes: 0, groups: AL_NL, rounds: [r("Wild Card Series", 3), r("Division Series", 5), r("League Championship Series", 7), r("World Series", 7)], sources: wiki("Major League Baseball postseason") },
    { league: "mlb", from: 2021, to: 2021, label: "10 teams, a wild card game", teams: 10, byes: 3, groups: AL_NL, rounds: [r("Wild Card Game", 1), r("Division Series", 5), r("League Championship Series", 7), r("World Series", 7)], sources: wiki("Major League Baseball postseason") },
    { league: "mlb", from: 2022, to: null, label: "12 teams, the top two seeds of each league have a bye", teams: 12, byes: 2, groups: AL_NL, rounds: [r("Wild Card Series", 3), r("Division Series", 5), r("League Championship Series", 7), r("World Series", 7)], sources: wiki("Major League Baseball postseason") },
  ],
  nfl: [
    { league: "nfl", from: 1932, to: 1932, label: "a title tiebreaker", teams: 2, byes: 0, groups: null, rounds: [r("NFL Playoff Game", 1)], note: "Chicago and Portsmouth finished the scheduled games tied for first. Their extra game counted in the standings.", sources: [`${NFL_RECORDS}#page=407`] },
    { league: "nfl", from: 1933, to: 1949, except: [1941, 1943, 1947], label: "two division winners in the NFL Championship", teams: 2, byes: 0, groups: null, rounds: [r("NFL Championship", 1)], note: "In 1941, 1943 and 1947 one division needed a tiebreaker playoff before the title game.", sources: [`${NFL_RECORDS}#page=406`, `${NFL_RECORDS}#page=407`] },
    { league: "nfl", from: 1950, to: 1950, label: "tiebreaker playoffs in both conferences", teams: 4, byes: 0, groups: ["American Conference", "National Conference"], rounds: [r("Conference Playoffs", 1), r("NFL Championship", 1)], sources: [`${NFL_RECORDS}#page=405`] },
    { league: "nfl", from: 1951, to: 1966, except: [1952, 1957, 1958, 1965], label: "two conference winners in the NFL Championship", teams: 2, byes: 0, groups: null, rounds: [r("NFL Championship", 1)], note: "In 1952, 1957, 1958 and 1965 one conference needed a tiebreaker playoff. The 1966 NFL champion went on to meet the AFL champion in Super Bowl I.", sources: [`${NFL_RECORDS}#page=403`, `${NFL_RECORDS}#page=404`, `${NFL_RECORDS}#page=405`] },
    { league: "nfl", from: 1967, to: 1969, label: "four division winners in two NFL conferences", teams: 4, byes: 0, groups: ["Western Conference", "Eastern Conference"], rounds: [r("Conference Championships", 1), r("NFL Championship", 1)], note: "The NFL champion then met the champion of the separate AFL in Super Bowls II–IV.", sources: [`${NFL_RECORDS}#page=403`] },
    { league: "nfl", from: 1970, to: 1977, label: "8 teams", teams: 8, byes: 0, groups: AFC_NFC, rounds: [r("Divisional Playoffs", 1), r("Conference Championships", 1), r("Super Bowl", 1)], sources: wiki("NFL playoffs", "1975–76 NFL playoffs") },
    { league: "nfl", from: 1978, to: 1989, label: "10 teams, the division winners have a bye", teams: 10, byes: 3, groups: AFC_NFC, rounds: [r("Wild Card", 1), r("Divisional", 1), r("Conference Championship", 1), r("Super Bowl", 1)], except: [1982], sources: wiki("NFL playoffs", "1983–84 NFL playoffs") },
    { league: "nfl", from: 1982, to: 1982, label: "16 teams after the players' strike", teams: 16, byes: 0, groups: AFC_NFC, rounds: [r("First Round", 1), r("Second Round", 1), r("Conference Championship", 1), r("Super Bowl", 1)], sources: wiki("NFL playoffs", "1982–83 NFL playoffs") },
    { league: "nfl", from: 1990, to: 2019, label: "12 teams, the top two seeds have a bye", teams: 12, byes: 2, groups: AFC_NFC, rounds: [r("Wild Card", 1), r("Divisional", 1), r("Conference Championship", 1), r("Super Bowl", 1)], sources: wiki("NFL playoffs") },
    { league: "nfl", from: 2020, to: null, label: "14 teams, the top seed has a bye", teams: 14, byes: 1, groups: AFC_NFC, rounds: [r("Wild Card", 1), r("Divisional", 1), r("Conference Championship", 1), r("Super Bowl", 1)], sources: wiki("NFL playoffs") },
  ],
  cfl: [
    { league: "cfl", from: 1958, to: 1964, label: "six teams, with total-points series in both halves", teams: 6, byes: 1, groups: ["West", "East"], rounds: [r("Division Semi-Final", null), r("Division Final", null), r("Grey Cup", 1)], note: "The East semi-final was one game and the West semi-final was a two-game total-points series. The East final used two-game total points and the West final was best of three.", sources: [`${CFL_GUIDE}#page=193`] },
    { league: "cfl", from: 1965, to: 1971, label: "single-game semi-finals and multi-game finals", teams: 6, byes: 1, groups: ["West", "East"], rounds: [r("Conference Semifinals", 1), r("Conference Finals", null), r("Grey Cup", 1)], note: "The West switched to a single-game semi-final in 1965. The East final used two-game total points and the West final was best of three.", sources: [`${CFL_GUIDE}#page=193`, `${CFL_GUIDE}#page=194`] },
    { league: "cfl", from: 1972, to: 1972, label: "the West final switches to one game", teams: 6, byes: 1, groups: ["West", "East"], rounds: [r("Conference Semifinals", 1), r("Conference Finals", null), r("Grey Cup", 1)], note: "The East final was still a two-game total-points series.", sources: [`${CFL_GUIDE}#page=194`] },
    { league: "cfl", from: 1973, to: 1980, label: "three teams per conference, all single games", teams: 6, byes: 1, groups: ["West", "East"], rounds: [r("Conference Semifinals", 1), r("Conference Finals", 1), r("Grey Cup", 1)], sources: [`${CFL_GUIDE}#page=194`, `${CFL_GUIDE}#page=195`] },
    { league: "cfl", from: 1981, to: 1992, except: [1986], label: "three teams per division, all single games", teams: 6, byes: 1, groups: ["West", "East"], rounds: [r("Division Semi-Final", 1), r("Division Final", 1), r("Grey Cup", 1)], note: "The East and West became divisions in 1981. In 1986 the East had a two-game total-points final and no semi-final, while four teams played in the West.", sources: [`${CFL_GUIDE}#page=195`, `${CFL_GUIDE}#page=196`] },
    { league: "cfl", from: 1994, to: 1994, label: "four teams per division, all single games", teams: 8, byes: 0, groups: ["West", "East"], rounds: [r("Division Semi-Final", 1), r("Division Final", 1), r("Grey Cup", 1)], sources: [`${CFL_GUIDE}#page=196`] },
    { league: "cfl", from: 1995, to: 1995, label: "eight teams in North and South divisions", teams: 8, byes: 0, groups: ["North", "South"], rounds: [r("Division Semi-Final", 1), r("Division Final", 1), r("Grey Cup", 1)], note: "Winnipeg, a North Division team, played in the South playoff bracket.", sources: ["https://static.cfl.ca/wp-content/uploads/sites/2/2015/12/02064054/Year-by-Year-part-1.pdf#page=15", ...wiki("1995 CFL season")] },
    { league: "cfl", from: 1996, to: 2026, except: [2020], label: "division semi-finals and finals, with a crossover", teams: 6, byes: 1, groups: ["West", "East"], rounds: [r("Division Semi-Final", 1), r("Division Final", 1), r("Grey Cup", 1)], note: "Three teams of each division qualify and the first-placed team has a bye. A fourth-placed team with a better record than the third-placed team of the other division takes that place. The 2020 season was cancelled. The league has announced an eight-team format from 2027.", sources: ["https://press.cfl.ca/canadian-football-league-shifts-its-focus-to-2021-and-beyond", ...wiki("1996 CFL season", "2012 CFL season", "2019 CFL season", "CFL playoffs")] },
  ],
  mls: [
    { league: "mls", from: 1996, to: 1999, label: "eight teams, two best-of-three rounds", teams: 8, byes: 0, groups: WEST_EAST, rounds: [r("Conference Semifinals", 3), r("Conference Finals", 3), r("MLS Cup", 1)], note: "A shoot-out decided a tied match in either series.", sources: [MLS_GUIDE, ...wiki("MLS Cup Playoffs")] },
    { league: "mls", from: 2003, to: 2010, label: "eight teams, two-legged conference semifinals", teams: 8, byes: 0, groups: WEST_EAST, rounds: [r("Conference Semifinals", null), r("Conference Finals", 1), r("MLS Cup", 1)], note: "From 2007, wild-card qualifiers could cross to the other conference bracket to balance the field.", sources: [MLS_GUIDE, ...wiki("MLS Cup Playoffs")] },
    { league: "mls", from: 2011, to: 2011, label: "10 teams, a single-game wild card round", teams: 10, byes: 3, groups: WEST_EAST, rounds: [r("Wild Card Round", 1), r("Conference Semifinals", null), r("Conference Finals", 1), r("MLS Cup", 1)], note: "Six teams qualified directly for the two-legged conference semifinals. Four wild cards played for the other two spots.", sources: [MLS_GUIDE, ...wiki("2011 MLS Cup Playoffs")] },
    { league: "mls", from: 2012, to: 2014, label: "10 teams, a knockout match in each conference", teams: 10, byes: 3, groups: WEST_EAST, rounds: [r("Knockout Round", 1), r("Conference Semifinals", null), r("Conference Finals", null), r("MLS Cup", 1)], note: "The fourth and fifth seeds in each conference played for a place in the semifinals. The semifinals and conference finals used aggregate goals over two legs.", sources: [MLS_GUIDE, ...wiki("MLS Cup Playoffs")] },
    { league: "mls", from: 2015, to: 2018, label: "12 teams, two knockout matches in each conference", teams: 12, byes: 2, groups: WEST_EAST, rounds: [r("Knockout Round", 1), r("Conference Semifinals", null), r("Conference Finals", null), r("MLS Cup", 1)], note: "The top two in each conference entered in the semifinals. The semifinals and conference finals used aggregate goals over two legs.", sources: [MLS_GUIDE, ...wiki("MLS Cup Playoffs")] },
    { league: "mls", from: 2019, to: 2022, except: [2020], label: "14 teams, all single-elimination matches", teams: 14, byes: 1, groups: WEST_EAST, rounds: [r("Round One", 1), r("Conference Semifinals", 1), r("Conference Finals", 1), r("MLS Cup", 1)], note: "Only the first seed in each conference had a bye. The separate 2020 format had an Eastern Conference play-in and is outside this era.", sources: [MLS_GUIDE, ...wiki("MLS Cup Playoffs")] },
    { league: "mls", from: 2023, to: 2026, label: "18 teams, nine a conference: a wild card match, then best of three", teams: 18, byes: 7, groups: WEST_EAST, rounds: [r("Wild Card Round", 1), r("Round One", 3), r("Conference Semifinals", 1), r("Conference Finals", 1), r("MLS Cup", 1)], note: "The teams ranked 8th and 9th of each conference play one wild card match (settled by a shoot-out if level); the other seven teams skip it. Round One is a best-of-three series (a game level after play is settled by a shoot-out, and counts as a win); the rest are single matches.", sources: ["https://www.mlssoccer.com/league-reports/competition-guidelines/", ...wiki("MLS Cup Playoffs", "2024 MLS Cup Playoffs")] },
    { league: "mls", from: 2028, to: null, label: "16 teams, two aggregate rounds followed by single matches", teams: 16, byes: 0, groups: null, rounds: [r("First Round", null), r("Quarterfinals", null), r("Semifinals", 1), r("MLS Cup", 1)], note: "The first two rounds are two-legged ties. Teams are seeded from the league-wide table, with places reserved for division winners. The 2027–28 season is indexed by 2028, the year of its playoffs.", sources: ["https://www.mlssoccer.com/news/mls-announces-new-competition-format-for-the-2027-28-mls-season", ...wiki("MLS Cup Playoffs")] },
  ],
  worldcup: [
    { league: "worldcup", from: 1930, to: 1930, label: "four group winners, straight to the semi-finals", teams: 4, byes: 0, groups: null, rounds: [r("Semi-finals", 1), r("Final", 1)], years: [1930], sources: wiki("1930 FIFA World Cup") },
    { league: "worldcup", from: 1934, to: 1938, label: "16 teams, straight knockout, drawn matches replayed", teams: 16, byes: 0, groups: null, rounds: [r("Round of 16", 1), r("Quarter-finals", 1), r("Semi-finals", 1), r("Final", 1)], years: [1934, 1938], note: "A match still level after extra time was replayed (1934, 1938). There was a third-place match in both. In 1938 Austria withdrew, so 15 teams played.", sources: wiki("1934 FIFA World Cup", "FIFA World Cup") },
    { league: "worldcup", from: 1954, to: 1970, label: "knockout from the quarter-finals", teams: 8, byes: 0, groups: null, rounds: [r("Quarter-finals", 1), r("Semi-finals", 1), r("Final", 1)], years: [1954, 1958, 1962, 1966, 1970], note: "With a third-place match.", sources: wiki("1954 FIFA World Cup", "FIFA World Cup") },
    { league: "worldcup", from: 1974, to: 1978, label: "a second group stage, then the final", teams: 4, byes: 0, groups: null, rounds: [r("Final", 1)], years: [1974, 1978], note: "No semi-finals: the winners of the two second-round groups played the final, the runners-up the third-place match.", sources: wiki("1974 FIFA World Cup", "1978 FIFA World Cup") },
    { league: "worldcup", from: 1982, to: 1982, label: "a second group stage, then semi-finals", teams: 4, byes: 0, groups: null, rounds: [r("Semi-finals", 1), r("Final", 1)], years: [1982], sources: wiki("1982 FIFA World Cup") },
    { league: "worldcup", from: 1986, to: 2022, label: "16 teams in the knockout", teams: 16, byes: 0, groups: null, rounds: [r("Round of 16", 1), r("Quarter-finals", 1), r("Semi-finals", 1), r("Final", 1)], years: [1986, 1990, 1994, 1998, 2002, 2006, 2010, 2014, 2018, 2022], note: "With a third-place match.", sources: wiki("1986 FIFA World Cup", "FIFA World Cup") },
    { league: "worldcup", from: 2026, to: null, label: "48 teams, a round of 32", teams: 32, byes: 0, groups: null, rounds: [r("Round of 32", 1), r("Round of 16", 1), r("Quarter-finals", 1), r("Semi-finals", 1), r("Final", 1)], years: [2026], note: "With a third-place match. Later editions are not covered until checked.", sources: wiki("FIFA World Cup") },
  ],
};

/**
 * The leagues that have a format here.
 *
 * @example
 * ```ts
 * import { LEAGUES } from "@johnmorrisdotca/taisen-brackets";
 *
 * console.log(LEAGUES);
 * ```
 */
export const LEAGUES: readonly League[] = Object.freeze(Object.keys(ERAS) as League[]);

/**
 * The playoff format of a league in a season (or a World Cup in its year), or `null` when there was none or this
 * package does not cover it. The rounds' names go straight to `drawBracket`'s `roundNames`.
 *
 * @param league - The league.
 * @param year - The year the playoffs were played, or the season year for the NFL.
 * @returns The format, or `null` when the league had no playoffs that year or the year is outside the ones known.
 * @example
 * ```ts
 * import { playoffFormat } from "@johnmorrisdotca/taisen-brackets";
 *
 * console.log(playoffFormat("nhl", 2024)?.rounds.map((round) => round.name), playoffFormat("nhl", 1900));
 * ```
 */
export function playoffFormat(league: League, year: number): PlayoffFormat | null {
  const list = ERAS[league];
  if (!list) throw new Error(`taisen-brackets: no format for ${JSON.stringify(league)}; leagues are ${LEAGUES.join(", ")}`);
  const hit = list.find((e) => year >= e.from && (e.to === null || year <= e.to) && !(e.except ?? []).includes(year) && (!e.years || e.years.includes(year)));
  if (!hit) return null;
  const { years: _years, except: _except, ...rest } = hit;
  void _years; void _except;
  return { ...rest, year, emblem: LEAGUE_EMBLEMS[league] };
}

/**
 * Every era of a league, oldest first.
 *
 * @param league - The league.
 * @returns The formats, one for each era; an empty list for a league with none.
 * @example
 * ```ts
 * import { playoffEras } from "@johnmorrisdotca/taisen-brackets";
 *
 * console.log(playoffEras("nba").map((era) => era.from));
 * ```
 */
export function playoffEras(league: League): PlayoffFormat[] {
  return ERAS[league].map(({ years: _y, except: _e, ...rest }) => { void _y; void _e; return { ...rest, year: rest.from, emblem: LEAGUE_EMBLEMS[league] }; });
}
