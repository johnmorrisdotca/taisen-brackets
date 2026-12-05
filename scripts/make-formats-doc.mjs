// Writes docs/formats.md from the formats in the built package, so that the page and the data cannot disagree.
//   node scripts/make-formats-doc.mjs           write the page
//   node scripts/make-formats-doc.mjs --check   exit 1 when the page is not the one the data makes
import { readFileSync, writeFileSync } from "node:fs";
import process from "node:process";
import { fileURLToPath } from "node:url";
import { LEAGUES, LEAGUE_EMBLEMS, playoffEras } from "../dist/index.js";

const TITLE = { nhl: "NHL (Stanley Cup playoffs)", nba: "NBA", mlb: "MLB", nfl: "NFL", cfl: "CFL", mls: "MLS", worldcup: "FIFA World Cup" };
const RECORDS = {
  "media.nhl.com": "NHL playoff formats",
  "records.nhl.com": "NHL series results",
  "cdn.nba.com": "NBA Guide playoff results",
  "static.www.nfl.com": "NFL Record & Fact Book",
  "www.nhl.com": "NHL Return to Play Plan",
  "www.mlb.com": "MLB World Series history",
  "images.mlssoccer.com": "MLS playoff formats",
  "static.cfl.ca": "BC Lions season records",
  "press.cfl.ca": "CFL season cancellation",
};
const RECORD_PAGES = {
  "/news/boston-bruins-ottawa-senators-met-in-first-all-nhl-stanley-cup-final-288501000": "NHL history of the 1927 final",
  "/wp-content/uploads/2026-CFL-Guide.pdf": "CFL standings and results",
  "/league-reports/competition-guidelines/": "2026 MLS competition guidelines",
  "/news/major-league-soccer-announces-2027-sprint-season-schedule": "2027 MLS Sprint Season schedule",
  "/news/mls-announces-new-competition-format-for-the-2027-28-mls-season": "2027–28 MLS competition announcement",
};

function sourceLink(url) {
  const { hostname, pathname, hash } = new URL(url);
  const label = hostname === "en.wikipedia.org"
    ? decodeURIComponent(pathname.slice("/wiki/".length)).replace(/_/g, " ")
    : hostname === "www.nba.com" ? `NBA ${pathname.slice(-7)} season review` : RECORD_PAGES[pathname] ?? RECORDS[hostname] ?? hostname;
  return `[${label}${hash.startsWith("#page=") ? `, p. ${hash.slice(6)}` : ""}](${url})`;
}

export function formatsPage() {
  const out = [
    "# Formats by era",
    "",
    "`playoffFormat(league, year)` returns the entry for the season, or `null` when the league had no playoff, or this package does not cover it. This page is written from the data in `src/presets.ts` by `scripts/make-formats-doc.mjs`; do not edit it by hand.",
    "",
    "The last column cites league records and English Wikipedia. The original Wikipedia checks used the MediaWiki API on 2026-10-13. Wikipedia's text is under CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/). Entries use facts such as years, round names, series lengths, team counts and byes. The year is the year the playoffs are played in (the NHL's and the NBA's 2024 are the playoffs of the 2023–24 season), except for the NFL, whose 2024 season had playoffs in January and February 2025. Open-ended league eras apply to later seasons. World Cup formats apply only to the editions covered.",
    "",
    "```js",
    'import { playoffFormat } from "@johnmorrisdotca/taisen-brackets";',
    "",
    'const format = playoffFormat("mlb", 2022);',
    "console.log(format.rounds.map((round) => `${round.name} (${round.bestOf})`).join(\", \")); // Wild Card Series (3), Division Series (5), League Championship Series (7), World Series (7)",
    "console.log(format.byes); // 2",
    "```",
    "",
    "A round's `bestOf` is the length of a uniform best-of series, 1 for single games or `null` for aggregate ties, group play or mixed formats. The notes give the details for mixed rounds. `byes` is the number of teams of each half that skip the first round. With no named halves, twice this value is the total. `groups` names the two halves, left first, or is `null` where the bracket is not split in two. Pass the format itself as `roundNames` to `drawBracket`.",
    "",
  ];
  for (const league of LEAGUES) {
    out.push(`## ${TITLE[league]}`, "", `Default trophy emblem (\`LEAGUE_EMBLEMS.${league}\`, for \`trophy\` with an \`emblems\` renderer): \`${LEAGUE_EMBLEMS[league]}\`.`, "", "| Years | Teams | Byes | Halves | Rounds (series length) | Note | Checked against |", "| --- | --- | --- | --- | --- | --- | --- |");
    for (const era of playoffEras(league)) {
      const years = era.to === null ? `${era.from} on` : era.to === era.from ? `${era.from}` : `${era.from}–${era.to}`;
      const rounds = era.rounds.map((r) => (r.bestOf === null ? r.name : `${r.name} (${r.bestOf})`)).join(", ");
      out.push(`| ${years} | ${era.teams ?? "varies"} | ${era.byes} | ${era.groups ? era.groups.join(" / ") : "none"} | ${rounds} | ${[era.label, era.note].filter(Boolean).join(". ")} | ${era.sources.map(sourceLink).join(", ")} |`);
    }
    out.push("");
  }
  return `${out.join("\n").trimEnd()}\n`;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const path = new URL("../docs/formats.md", import.meta.url);
  if (process.argv.includes("--check")) {
    if (readFileSync(path, "utf8") !== formatsPage()) { console.error("docs/formats.md is not what the data makes: run node scripts/make-formats-doc.mjs"); process.exit(1); }
    console.log("ok   docs/formats.md matches the data");
  } else writeFileSync(path, formatsPage());
}
