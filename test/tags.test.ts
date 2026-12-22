import assert from "node:assert/strict";
import { test } from "vitest";
import { BACKGROUND_PRESETS } from "../src/family-backgrounds.ts";
import { LOCALE_CODES } from "../src/locales.ts";
import { LEAGUES, playoffEras, playoffFormat } from "../src/presets.ts";
import { LAYOUTS } from "../src/render.ts";
import { BACKGROUND_TAGS, findPresets, LAYOUT_TAGS, TAGS, type TagId } from "../src/tags.ts";

const byId = new Map(TAGS.map((tag) => [tag.id, tag]));
const eras = LEAGUES.flatMap((league) => playoffEras(league));
const lists = [...eras.map((era) => era.tags), ...LAYOUTS.map((layout) => LAYOUT_TAGS[layout]), ...BACKGROUND_PRESETS.map((name) => BACKGROUND_TAGS[name])];

test("every tag has a reading and a name in every language, and a known parent", () => {
  assert.equal(byId.size, TAGS.length);
  for (const tag of TAGS) {
    assert.match(tag.reading, /^[ぁ-ゖー]+$/u, tag.id);
    assert.deepEqual(Object.keys(tag.names).sort(), [...LOCALE_CODES].sort(), tag.id);
    assert.ok(Object.values(tag.names).every(Boolean), tag.id);
    if (tag.parent) assert.ok(byId.has(tag.parent), tag.id);
  }
});

test("every format, layout and background has known tags with their parents, and every tag is used", () => {
  const used = new Set<TagId>();
  for (const tags of lists) {
    assert.ok(tags.length > 0);
    assert.deepEqual([...tags], [...new Set(tags)].sort());
    for (const id of tags) {
      used.add(id);
      const parent = byId.get(id)!.parent;
      if (parent) assert.ok(tags.includes(parent), `${id} without ${parent}`);
    }
  }
  assert.deepEqual(TAGS.filter((tag) => !used.has(tag.id)).map((tag) => tag.id), []);
});

test("a tag's names and search words find what carries it", () => {
  for (const tag of TAGS) {
    for (const word of [tag.id, tag.reading, ...Object.values(tag.names), ...Object.values(tag.search).flat()]) {
      assert.ok(findPresets(word).some((hit) => hit.tags.includes(tag.id)), `${tag.id}: ${word}`);
    }
  }
});

test("the formats carry what their rounds say", () => {
  assert.deepEqual(playoffFormat("worldcup", 1934)!.tags, ["knockout", "replay", "single-game", "soccer", "third-place-game"]);
  assert.ok(playoffFormat("mls", 2005)!.tags.includes("two-legs"));
  assert.ok(playoffFormat("nba", 2024)!.tags.includes("play-in"));
  assert.ok(playoffFormat("mlb", 2022)!.tags.includes("wild-card"));
});

test("searching by kind, with filters", () => {
  assert.equal(findPresets("two-legged ties").length, 5);
  assert.ok(findPresets("play-in bracket").some((hit) => hit.kind === "layout" && hit.layout === "playin"));
  assert.equal(findPresets("競技面の背景").length, 5);
  assert.deepEqual(findPresets("アイスホッケー", { kind: "background" }).map((hit) => hit.kind === "background" && hit.background), ["ice"]);
  assert.equal(findPresets("", { tag: "rink" }).length, 1);
  assert.ok(findPresets("nhl hockey series").every((hit) => hit.kind === "format" && hit.format.league === "nhl"));
  assert.deepEqual(findPresets("ice")[0], { kind: "background", background: "ice", tags: BACKGROUND_TAGS.ice });
  assert.deepEqual(findPresets(""), []);
  assert.deepEqual(findPresets("!!", { tag: "rink" }), []);
  assert.deepEqual(findPresets("zzqxv"), []);
});
