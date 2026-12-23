import { test } from "vitest";
import assert from "node:assert/strict";
import * as T from "../src/index.ts";

const teams = [
  { id: "A", name: "Alpha", mark: "https://example.com/wide.png" },
  { id: "B", name: "Beta", mark: '<svg viewBox="0 0 4 1"><rect width="4" height="1"/></svg>' },
];
const matchups: T.Matchup[] = [{ sides: ["A", "B"], score: [2, 1] }];
const input = { teams, matchups };
const layouts = [undefined, "rows", "shields", "columns", "tree", "picture"] as const;

test('markFit "contain" never cuts a mark: every picture is fitted, with no circle clip', () => {
  for (const layout of layouts) {
    for (const look of ["classic", "road"] as const) {
      const svg = T.drawBracket(input, { look, ...(layout ? { layout } : {}), markFit: "contain" });
      assert.match(svg, /<symbol /, `${layout} ${look}`);
      assert.doesNotMatch(svg, /xMidYMid slice/, `${layout} ${look}`);
      assert.doesNotMatch(svg, /class="tb-mark" transform="[^"]*" clip-path/, `${layout} ${look}`);
    }
  }
});

test("the default still fills the circle, byte for byte", () => {
  assert.equal(T.drawBracket(input, { markFit: "cover" }), T.drawBracket(input));
  assert.match(T.drawBracket(input), /xMidYMid slice/);
});

test('markFit "contain" leaves a flag filling its circle', () => {
  const flags = () => '<svg viewBox="0 0 1 1"><rect width="1" height="1"/></svg>';
  const svg = T.drawBracket({ teams: [{ id: "A", name: "Alpha", flag: "AR" }, { id: "B", name: "Beta", flag: "FR" }], matchups }, { flags, markFit: "contain" });
  assert.match(svg, /xMidYMid slice/);
  assert.match(svg, /clip-path="url\(#[^)]*-c/);
  const linked = T.drawBracket({ teams: [{ id: "A", name: "Alpha", flag: "AR" }, { id: "B", name: "Beta", flag: "FR" }], matchups }, { flagHref: (c: string) => `${c}.svg`, markFit: "contain" });
  assert.match(linked, /xMidYMid slice/);
});
