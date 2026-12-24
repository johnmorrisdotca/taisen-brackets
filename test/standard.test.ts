// The family's must-have list for a package (spx-stats docs/package-work.md, "The must-have list"; kazoku-ui docs/package-standard.md), as a check that fails when an item is missing.
// scripts/check-standard.mjs is copied unchanged from kazoku-ui and held to its recorded hash.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { createScanner, ScriptTarget, SyntaxKind } from "typescript";
import { test } from "vitest";

const standard = (await import(new URL("../scripts/check-standard.mjs", import.meta.url).href)) as { STANDARD_VERSION: string; standardProblems(root: string): string[] };

const RECORDED = { version: "2026-12-23b", sha256: "f27d1ab174c0f1a7dc392af75ff21e7f82b2b0256fe6b78b6af66ade83280931" };

test("the check is kazoku-ui's, byte for byte", () => {
  assert.equal(standard.STANDARD_VERSION, RECORDED.version);
  assert.equal(createHash("sha256").update(readFileSync("scripts/check-standard.mjs")).digest("hex"), RECORDED.sha256);
});

test("this package has every item of the family's must-have list", () => {
  assert.deepEqual(standard.standardProblems("."), []);
});

test("TypeScript check suppressions stay local and explain the expected error", () => {
  const problems: string[] = [];
  for (const folder of ["src", "demo", "scripts", "test", "e2e", "examples"]) {
    for (const entry of readdirSync(folder, { recursive: true, withFileTypes: true })) {
      if (!entry.isFile() || !/\.[cm]?[jt]sx?$/.test(entry.name)) continue;
      const file = join(entry.parentPath, entry.name);
      const scanner = createScanner(ScriptTarget.Latest, false, undefined, readFileSync(file, "utf8"));
      for (let token = scanner.scan(); token !== SyntaxKind.EndOfFileToken; token = scanner.scan()) {
        if (token !== SyntaxKind.SingleLineCommentTrivia && token !== SyntaxKind.MultiLineCommentTrivia) continue;
        const comment = scanner.getTokenText();
        if (/^\s*(?:\/\/|\/\*|\*)\s*@ts-nocheck\b/m.test(comment)) problems.push(`${file} disables type checking`);
        const expectation = /^\s*(?:\/\/|\/\*|\*)\s*@ts-expect-error\b(.*)$/m.exec(comment);
        if (expectation && expectation[1].replace(/\*\/$/, "").trim().length < 3) problems.push(`${file} has an unexplained @ts-expect-error`);
      }
    }
  }
  assert.deepEqual(problems, []);
});
