---
title: Upgrading
section: upgrading
order: 40
description: What changes between releases, where it is written, and the versioning rules from 1.0.0.
---

From 1.0.0 the package follows semantic versioning:

- Patch (1.0.1): fixes. A fix that changes how a drawing comes out is named in the [changelog](../../CHANGELOG.md).
- Minor (1.1.0): new leagues, eras, layouts, looks, languages, exports and options.
- Major (2.0.0): removing an id or an export, or a breaking change to the API, to an option's values or to the custom properties (`--tb-*`).

An id is a promise: a league id, a layout, a look, a theme, a size, a background preset, a language code, an emblem id and every export are not renamed so that they stop working. To keep a bracket drawn exactly as it is, pin one exact version of the package. Old versions stay on npm and on the CDN, and the package does not carry old drawings.

Version 1.0.0 changes nothing you call. The only difference is that the CDN addresses in the docs now say `@1`.

Version 1.1.0 adds two languages, Simplified Chinese (`zh-Hans`) and Korean (`ko`). No drawing in the other five languages changes.

- Read the changelog entry of each release you skip. Every change that can alter a drawing is written there, with the option that restores the old one.
- The drawings are tested byte for byte, so a release that changes one says which and why.
- Pin a version in your lockfile, and update when you can look at the pictures.
