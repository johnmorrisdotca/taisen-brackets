import type { TagId } from "./tags.ts";
import type { League, PlayoffRound } from "./presets.ts";

const SPORTS: Record<League, TagId> = { nhl: "ice-hockey", nba: "basketball", mlb: "baseball", nfl: "american-football", cfl: "canadian-football", mls: "soccer", worldcup: "soccer" };

// What an era's rounds and byes do not say, by league and starting year: each follows that entry's own note, or the tournament's record of it.
const EXTRA: Record<string, readonly TagId[]> = {
  "nba 2003": ["play-in"],
  "nfl 1970": ["wild-card"],
  "mlb 1995": ["wild-card"],
  "nhl 2020": ["group-stage"],
  "worldcup 1930": ["group-stage"],
  "worldcup 1934": ["replay", "third-place-game"],
  "worldcup 1954": ["group-stage", "third-place-game"],
  "worldcup 1974": ["group-stage", "third-place-game"],
  "worldcup 1982": ["group-stage", "third-place-game"],
  "worldcup 1986": ["group-stage", "third-place-game"],
  "worldcup 2026": ["group-stage", "third-place-game"],
};

/** The tags of one era of a league's format, sorted. */
export function formatTags(league: League, from: number, rounds: readonly PlayoffRound[], byes: number): readonly TagId[] {
  const tags = new Set<TagId>(["knockout", SPORTS[league], ...(EXTRA[`${league} ${from}`] ?? [])]);
  if (byes > 0) tags.add("bye");
  for (const { name, bestOf } of rounds) {
    if (name === "Round Robin") tags.add("group-stage");
    else if (bestOf === null) tags.add("two-legs");
    else tags.add(bestOf > 1 ? "series" : "single-game");
    if (/wild card/i.test(name)) tags.add("wild-card");
  }
  return Object.freeze([...tags].sort());
}
