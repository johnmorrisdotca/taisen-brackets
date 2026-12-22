# Contributing

Thank you for helping. Bug reports, ideas and pull requests are all welcome.
Bug reports and ideas go in the
[issues](https://github.com/johnmorrisdotca/taisen-brackets/issues).

## The rules

- **No runtime dependencies.** The package is a few modules of plain TypeScript that return strings; a dependency is not
  added for convenience.
- **The core is pure.** Every function returns new values and never changes what it was given.
- **A drawing is a pure function of its options.** No clock, no random number, no counter: the same input and options give the
  same string, and a test holds it. An id inside a drawing comes from a hash of the input unless the caller gives one.
- **Anything from outside is made safe.** Text is escaped, an image address passes `safeUrl`, inline SVG passes `cleanSvg`. A
  new option that reaches the markup has a test with a hostile value.
- **Test what you change.** Tests sit in `test/`. A rule you change has a test that would have caught it.
- **Docs pages are single-language.** Every page of the README and of `docs/` is in one language: one page per language, made from one source where that is practical, a Japanese one named `<name>.ja.md`, and the two linked at the top with a line such as `日本語 · English`. No page mixes English and Japanese in a table or in its prose, and a demo switches language with a control. Proper nouns and code identifiers (an id or a constant) stay as they are on both pages, and a Japanese term that is itself the subject (the package's own name) may appear once on an English page as a quoted name. The exception is a page about the translations themselves (`docs/languages.md`, which lists every word and round name of every language), which may show both languages side by side. A test, `docs-language.test`, holds the docs to this and lists each exception with its reason.
- **A README table, example or count that a test holds to the code** changes together with the code: `pnpm test:readme` runs
  every example of the README and of `docs/`, and checks that the README names every export.
- **`docs/formats.md` is made from the data**: `node scripts/make-formats-doc.ts` rewrites it from `src/presets.ts`. A format
  you add cites its source in the pull request and in `NOTICE.md`.
- **The demo's results are read, not typed**: `SPXN_PUBLISHABLE_KEY=… node scripts/fetch-demo-data.ts` rewrites `demo/data/` from spxn.com's public API, and `pnpm flags` the flags. The data's sources and terms are in `NOTICE.md`; the World Cup 1938 and 2022 file is CC BY-SA 4.0.
- **`docs/languages.md` is made from the tables**: `node scripts/make-languages-doc.ts` rewrites it from `src/locales.ts`. A word or a round name in a language cites what it was checked against (a Wikipedia article in that language), and a language needs a key for every word of English and a name for every round of every era (a test holds both).
- **Option values and names are kebab case where they are words** (`"poster"`, `"ltr"`).
- **Art and data are shipped only when their licence lets them be**, with the notice kept in `NOTICE.md`. No GPL or LGPL code.
  The demo's flags are made with `pnpm flags` from Hata, and the package ships none.
- **Development needs Node 22.18 or later and pnpm 10.34.10.** Vitest tests the TypeScript source, and the build and maintenance scripts run on Node.
- **Ports.** Browser tests fulfill requests for their test origin from built files. Use `TEST_PORT` to select the assigned test port. The package's block is 7100–7124. See `AGENTS.md` before starting a local server.

## Versions and ids

From 1.0.0 the package follows [semantic versioning](https://semver.org/):

- **Patch**: fixes. A fix that changes how a drawing comes out says so in `CHANGELOG.md`.
- **Minor**: new leagues, eras, layouts, looks, languages, exports and options. A format or a word corrected from its source is listed in `CHANGELOG.md`.
- **Major**: removing an id or an export, or a breaking change to the API, to an option's values or to the custom properties (`--tb-*`).

Anyone who needs a frozen look pins an exact version. Old versions stay on npm and on the CDN, and old drawings are not kept inside the package.

- **An id is permanent.** Never remove or rename a league id, a layout, a look, a theme, a size, a background preset, a language code, an emblem id or an export before a major version. Where a name has to change, keep the old one working and say so in `CHANGELOG.md`.
- **The package has no table of renamed ids**, because it does not resolve ids by itself: a function that is given an unknown id answers as it does today. If a renamed id is ever needed, put the map next to the table that holds the id, and test it.
- **The snapshots in `test/__snapshots__`** are the drawings' promise. A change to one is a patch only when it fixes a fault, and the changelog says which drawing and why; otherwise it is a minor.

## Pull requests

One change per pull request. Say what changed and how you checked it, and add a line to `CHANGELOG.md` under **Unreleased**:
for a change a user would notice, and for one to the repository alone.

## Commands

```sh
pnpm check          # Biome lint, strict TypeScript, Vitest coverage, build and package
pnpm test:coverage  # Vitest and the V8 coverage floors
pnpm test:package   # pack it as npm does, install it in an empty project, import every entry
pnpm test:demo      # Playwright on phone and desktop, including screenshots and axe
pnpm test:readme    # run the examples of the README and of docs/ against the built package
pnpm images         # every picture of docs/images, in one command (WebP, made in the browser; the same as pnpm screenshots)
pnpm screenshots    # the same, with `-- --extra <folder>` for review shots too
pnpm dev            # the demo on http://127.0.0.1:7100/
```

The screenshot baselines use x64 Chromium in the Playwright Linux image named in `.github/workflows/ci.yml`. When a drawing intentionally changes, run `pnpm test:demo e2e/quality.demo.ts --project=chromium-desk --update-snapshots=changed` in that image and review the changed screenshots.

## A release that adds something to look at

New visual feature (a layout, a background, a bracket style)? Update the README images (`pnpm screenshots`) and add a showcase section to the docs if the current examples do not show it well, linked from the README. A small fix or an internal change needs neither.

## Releasing

Maintainers bump the version in `package.json` and in `src/version.ts`, move *Unreleased* to the new version in
`CHANGELOG.md`, date it and push to `main`. After CI passes, the owner runs **Actions → Release → Run workflow** from `main`.
The Release workflow (`.github/workflows/release.yml`) checks and builds the package, creates the version tag, attaches the tarball to a GitHub release and publishes it to
npm by trusted publishing, with provenance and no token. A version already on npm is not published again.
