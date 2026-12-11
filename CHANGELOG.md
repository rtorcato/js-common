# @rtorcato/js-common

## 6.3.0

### Minor Changes

- ddb338b: Add timezone-safe `YYYY-MM-DD` string helpers to `date`: `addDaysUtc`, `addMonthsUtc` (clamps to the month's last day), `startOfMonthUtc` and `endOfMonthUtc`. They take and return ISO date strings and do their arithmetic in UTC, so chaining them with `formatDate` no longer drifts a day east of UTC.

## 6.2.1

### Patch Changes

- 007360f: Raise the optional peer minimums to `@inquirer/prompts` `^8.7.4`, `uuid` `^14.0.3` and `zod` `^4.6.7`.

## 6.2.0

The last release cut by semantic-release, published just before the move to
Changesets ([#413](https://github.com/rtorcato/js-common/pull/413)). It adds
`formatElapsed` to `time` ([#410](https://github.com/rtorcato/js-common/pull/410))
and fixes `createTtlCache` ([#409](https://github.com/rtorcato/js-common/pull/409));
the full notes are on the
[v6.2.0 GitHub Release](https://github.com/rtorcato/js-common/releases/tag/v6.2.0).
From the next release on, Changesets writes each entry here, above this one,
through the Version Packages PR.

## 6.1.0

Releases 2.8.3 to 6.1.0 were cut by semantic-release, which no longer wrote this
file (its git plugin was dropped because the `code-scanning-main` ruleset rejects
a release commit pushed to `main`; see
[#153](https://github.com/rtorcato/js-common/issues/153) and
[#211](https://github.com/rtorcato/js-common/issues/211)). Their notes are on
[GitHub Releases](https://github.com/rtorcato/js-common/releases).

The entries below, down to 2.8.2, are semantic-release's. GitHub Releases only
go back to v1.2.0, so the hand-written `1.0.0` section at the bottom is the only
record of that release, which is also why this file carries two formats.

## [2.8.2](https://github.com/rtorcato/js-common/compare/v2.8.1...v2.8.2) (2026-07-23)


### Bug Fixes

* **release:** upgrade npm for OIDC trusted publishing ([#110](https://github.com/rtorcato/js-common/issues/110)) ([93db8b5](https://github.com/rtorcato/js-common/commit/93db8b56041e916c63c1e250312e8527df931cc4))

## [2.8.1](https://github.com/rtorcato/js-common/compare/v2.8.0...v2.8.1) (2026-06-12)


### Bug Fixes

* **docs:** broken links + sidebar + module summaries ([#70](https://github.com/rtorcato/js-common/issues/70)) ([539923a](https://github.com/rtorcato/js-common/commit/539923addefa80c7564facce87d3664226d9fb75)), closes [#0a0e16](https://github.com/rtorcato/js-common/issues/0a0e16)

# [2.8.0](https://github.com/rtorcato/js-common/compare/v2.7.0...v2.8.0) (2026-06-12)


### Features

* **docs:** landing + footer design handoff ([#69](https://github.com/rtorcato/js-common/issues/69)) ([1e5a0d3](https://github.com/rtorcato/js-common/commit/1e5a0d3642033390c5c67cbf0df4a8116e40df76)), closes [#0a0e16](https://github.com/rtorcato/js-common/issues/0a0e16)

# [2.7.0](https://github.com/rtorcato/js-common/compare/v2.6.0...v2.7.0) (2026-06-12)


### Features

* **docs:** v3 redesign — wordmark, install tabs, hardened dark surfaces ([#66](https://github.com/rtorcato/js-common/issues/66)) ([d44e1aa](https://github.com/rtorcato/js-common/commit/d44e1aaa709f7ebb490ff3963b8d6bfe4c6f880c)), closes [#0b101](https://github.com/rtorcato/js-common/issues/0b101)

# [2.6.0](https://github.com/rtorcato/js-common/compare/v2.5.0...v2.6.0) (2026-06-11)


### Features

* **docs:** v3 — wordmark logo + shell ([#65](https://github.com/rtorcato/js-common/issues/65)) ([5f29b1a](https://github.com/rtorcato/js-common/commit/5f29b1a93408e5816fc7f465f2560aa8ca2ed9a1)), closes [#0b101](https://github.com/rtorcato/js-common/issues/0b101)

# [2.5.0](https://github.com/rtorcato/js-common/compare/v2.4.0...v2.5.0) (2026-06-11)


### Features

* **docs:** wordmark, icons, install tabs ([#64](https://github.com/rtorcato/js-common/issues/64)) ([2b01b58](https://github.com/rtorcato/js-common/commit/2b01b58a7c7404069d9ad1da4d2e17d933365136)), closes [#62](https://github.com/rtorcato/js-common/issues/62)

# [2.4.0](https://github.com/rtorcato/js-common/compare/v2.3.0...v2.4.0) (2026-06-11)


### Features

* **docs:** v2 polish — favicon + button + slug ([#63](https://github.com/rtorcato/js-common/issues/63)) ([3b23a0b](https://github.com/rtorcato/js-common/commit/3b23a0bab493366d1b17601403d5bfe29c5176b0))

# [2.3.0](https://github.com/rtorcato/js-common/compare/v2.2.0...v2.3.0) (2026-06-11)


### Features

* **docs:** apply dark + gold theme redesign ([#62](https://github.com/rtorcato/js-common/issues/62)) ([47b2aeb](https://github.com/rtorcato/js-common/commit/47b2aeb32a6723698336a9756d9c0028a5941f25))

# [2.2.0](https://github.com/rtorcato/js-common/compare/v2.1.0...v2.2.0) (2026-06-11)


### Features

* **docs:** search, changelog page, CI guardrail ([fd95637](https://github.com/rtorcato/js-common/commit/fd9563767e962116dc0e5bb9ad9a95c5f5ce4d8f))

# [2.1.0](https://github.com/rtorcato/js-common/compare/v2.0.1...v2.1.0) (2026-06-11)


### Features

* **docs:** full API reference via TypeDoc ([337eb2c](https://github.com/rtorcato/js-common/commit/337eb2c43122685a5fa8321865112800e67c404c))

## [2.0.1](https://github.com/rtorcato/js-common/compare/v2.0.0...v2.0.1) (2026-06-10)


### Bug Fixes

* **build:** ship .d.ts files in published tarball ([946cd8a](https://github.com/rtorcato/js-common/commit/946cd8a27ba52923cbcf857d996f52590d9008d5))

# [2.0.0](https://github.com/rtorcato/js-common/compare/v1.8.1...v2.0.0) (2026-06-01)


* refactor!: maintenance sweep + rename errors.tryCatch ([#47](https://github.com/rtorcato/js-common/issues/47)) ([9bd28a6](https://github.com/rtorcato/js-common/commit/9bd28a68b7566806169812ffed5ccb649d30e6c3))


### Bug Fixes

* **ci:** env-var commit message in check-skip ([#48](https://github.com/rtorcato/js-common/issues/48)) ([1037b0c](https://github.com/rtorcato/js-common/commit/1037b0c31c377bbc80eda57cbe3e411579437685)), closes [#47](https://github.com/rtorcato/js-common/issues/47)


### BREAKING CHANGES

* `tryCatch` from `@rtorcato/js-common/errors` is
renamed to `tryWithFallback`. For Result-pattern error handling,
import `tryCatch` from `@rtorcato/js-common/try` instead.

## [1.8.1](https://github.com/rtorcato/js-common/compare/v1.8.0...v1.8.1) (2026-05-29)


### Bug Fixes

* **deps:** move CLI deps to optionalDependencies ([52d1e9f](https://github.com/rtorcato/js-common/commit/52d1e9feda9ae86dc705f103678024cfb9772c68))
* publishing bugs and dead-code cleanup ([30b8d69](https://github.com/rtorcato/js-common/commit/30b8d693d6dfcdc4b6044438318f7d5cbaca0e86))

# [1.8.0](https://github.com/rtorcato/js-common/compare/v1.7.1...v1.8.0) (2026-05-29)


### Features

* **docs:** Astro Starlight site on GitHub Pages ([5139f6d](https://github.com/rtorcato/js-common/commit/5139f6d0d6652e54b3e6daa5ed77dcd67d7e59dc))

## [1.7.1](https://github.com/rtorcato/js-common/compare/v1.7.0...v1.7.1) (2026-05-29)


### Bug Fixes

* **deps:** migrate to short-uuid v6 and inquirer v13 ([#38](https://github.com/rtorcato/js-common/issues/38)) ([cceae68](https://github.com/rtorcato/js-common/commit/cceae68f08a8e88e0511879b800516046ed27a88))
* resolve bugs, remove duplicates, and add missing utilities ([43dfc85](https://github.com/rtorcato/js-common/commit/43dfc850e105490279cdca746b53be1dbbfe6355))

# [1.7.0](https://github.com/rtorcato/js-common/compare/v1.6.0...v1.7.0) (2026-01-16)


### Features

* **strings:** add 12 new string utility functions ([03df6fc](https://github.com/rtorcato/js-common/commit/03df6fc4168c1343be47434a2b4c842be394f61c))

# [1.6.0](https://github.com/rtorcato/js-common/compare/v1.5.0...v1.6.0) (2026-01-16)


### Bug Fixes

* added dev branch to CI ([751f124](https://github.com/rtorcato/js-common/commit/751f124d48e40452c43f70ce05239f220bd30c63))
* update packages and add fix for biome sorting ([0ed384c](https://github.com/rtorcato/js-common/commit/0ed384cfed2e4b285752a8e22f59aebd8ccb19c9))


### Features

* **uuid:** add v7, version detection, and short UUID conversion ([d304168](https://github.com/rtorcato/js-common/commit/d304168206152b125ffb2269c1c0cc448f266d76))

# [1.5.0](https://github.com/rtorcato/js-common/compare/v1.4.2...v1.5.0) (2026-01-16)


### Features

* **currency:** add lazy loading and new features ([e9369a8](https://github.com/rtorcato/js-common/commit/e9369a8af5355cea9d348c94776037158680f30d))

## [1.4.2](https://github.com/rtorcato/js-common/compare/v1.4.1...v1.4.2) (2026-01-16)


### Bug Fixes

* update benchmark imports to use correct module paths ([0713f23](https://github.com/rtorcato/js-common/commit/0713f23f03826546718f6d7667aea09bf14b26ce))

## [1.4.1](https://github.com/rtorcato/js-common/compare/v1.4.0...v1.4.1) (2026-01-16)


### Bug Fixes

* add build step to performance benchmarks job ([e3a9020](https://github.com/rtorcato/js-common/commit/e3a9020d17d6cf00feb95055c7d483cd190ca30d))
* add vitest coverage-istanbul dependency ([498b6fb](https://github.com/rtorcato/js-common/commit/498b6fbd41bc262ea00bb42d0bc2c97e4393f13c))

# [1.4.0](https://github.com/rtorcato/js-common/compare/v1.3.1...v1.4.0) (2026-01-16)


### Bug Fixes

* resolve lint errors for unused variables and isNaN usage ([e47b644](https://github.com/rtorcato/js-common/commit/e47b644d4e15b134aaeb2583bc8d97ea1e51e6bb))
* trigger release for lint and template fixes ([51888fd](https://github.com/rtorcato/js-common/commit/51888fdf6d0d063a6e605e248e214d895125ce2b))
* update CodeQL workflow to v4 and fix invalid query pack ([15c4868](https://github.com/rtorcato/js-common/commit/15c4868e4f1d23eaaf79cd5fc3c427ed81193c72))
* update performance workflow with correct pnpm setup order ([908fb60](https://github.com/rtorcato/js-common/commit/908fb60e25f4416b91f0bad4dc77ae66ce81894f))


### Features

* Enable TypeScript type definitions for package consumers ([70eb162](https://github.com/rtorcato/js-common/commit/70eb162bb556164432762f382470ff28a3ec0251))

# [1.4.0](https://github.com/rtorcato/js-common/compare/v1.3.1...v1.4.0) (2026-01-16)


### Bug Fixes

* resolve lint errors for unused variables and isNaN usage ([e47b644](https://github.com/rtorcato/js-common/commit/e47b644d4e15b134aaeb2583bc8d97ea1e51e6bb))
* trigger release for lint and template fixes ([51888fd](https://github.com/rtorcato/js-common/commit/51888fdf6d0d063a6e605e248e214d895125ce2b))
* update CodeQL workflow to v4 and fix invalid query pack ([15c4868](https://github.com/rtorcato/js-common/commit/15c4868e4f1d23eaaf79cd5fc3c427ed81193c72))
* update performance workflow with correct pnpm setup order ([908fb60](https://github.com/rtorcato/js-common/commit/908fb60e25f4416b91f0bad4dc77ae66ce81894f))


### Features

* Enable TypeScript type definitions for package consumers ([70eb162](https://github.com/rtorcato/js-common/commit/70eb162bb556164432762f382470ff28a3ec0251))

## [1.3.1](https://github.com/rtorcato/js-common/compare/v1.3.0...v1.3.1) (2025-10-24)


### Bug Fixes

* Correct import paths in CLI for proper TypeScript compilation ([24221d5](https://github.com/rtorcato/js-common/commit/24221d5622fa70dabe78166c7266c825686466ab))

# [1.3.0](https://github.com/rtorcato/js-common/compare/v1.2.0...v1.3.0) (2025-10-24)


### Features

* Add modern interactive CLI with developer integration ([8ffb144](https://github.com/rtorcato/js-common/commit/8ffb144dfb9b1c13a6a40df7c2dee98623c8a936))

# [1.2.0](https://github.com/rtorcato/js-common/compare/v1.1.0...v1.2.0) (2025-10-24)


### Bug Fixes

* remove commitlint dependency from release job ([dbf2795](https://github.com/rtorcato/js-common/commit/dbf27956698b40d68c29dcaba62c5498b8bb7f52))


### Features

* modernize CI/CD workflow with js-tooling structure ([a46b6bf](https://github.com/rtorcato/js-common/commit/a46b6bf73696def0be74136d872ece3a0447ce2d))

# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2025-10-24

### Added
- Initial public release on GitHub and npm
- Comprehensive JavaScript/TypeScript utilities library
- Support for arrays, strings, dates, validation, crypto, and more
- Full TypeScript support with type definitions
- Modular imports for tree-shaking optimization

### Changed
- Migrated from GitLab to GitHub
- Changed from private to public package
- Updated to MIT license
