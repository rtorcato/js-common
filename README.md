# js-common

<!-- brand-kit:banner:start -->
<picture>
  <source media="(max-width: 640px)" srcset="./brand/banner-mobile.png">
  <img src="./brand/banner.png" alt="js-common banner" width="1600">
</picture>
<!-- brand-kit:banner:end -->

[![CI](https://github.com/rtorcato/js-common/actions/workflows/ci.yml/badge.svg)](https://github.com/rtorcato/js-common/actions/workflows/ci.yml)
[![npm version](https://badge.fury.io/js/%40rtorcato%2Fjs-common.svg)](https://badge.fury.io/js/%40rtorcato%2Fjs-common)
[![npm downloads](https://img.shields.io/npm/dm/@rtorcato/js-common.svg)](https://www.npmjs.com/package/@rtorcato/js-common)
[![Bundle size](https://img.shields.io/bundlephobia/minzip/@rtorcato/js-common)](https://bundlephobia.com/package/@rtorcato/js-common)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-Ready-blue.svg)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D24.0.0-brightgreen.svg)](https://nodejs.org/)
[![Docs](https://img.shields.io/badge/docs-docs.torcato.dev%2Fjs--common-blue.svg)](https://docs.torcato.dev/js-common/)

[<img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy me a coffee" height="40">](https://buymeacoffee.com/rtorcato)

A comprehensive set of common JavaScript and TypeScript utilities for Node.js projects.

> **Browser APIs live in [`@rtorcato/browser-common`](https://github.com/rtorcato/browser-common).** js-common covers runtime-agnostic JavaScript and Node.js. Wrappers around browser Web APIs, such as clipboard, storage, observers, geolocation, the DOM and user-agent detection, belong to browser-common. The two packages don't overlap.

📘 **Documentation:** <https://docs.torcato.dev/js-common/>

🤖 **Using an AI coding agent?** Install the js-common skill with `/plugin marketplace add rtorcato/js-common` then `/plugin install js-common@js-common` (Claude Code), or `npx skills add https://github.com/rtorcato/js-common --skill js-common`. Details in [Use with AI](#use-with-ai).

## Features

- **Tree-shakeable** — import only what you need via subpath exports
- **TypeScript** — full type definitions, JSDoc on every public API
- **CLI included** — optional binary for use in scripts and terminals
- **Modular** — one module per concern, 43 subpaths
- **No required runtime deps** — `zod` (`./env`), `pino` (`./logger`, plus `pino-pretty` for pretty dev logs) and `uuid` + `short-uuid` (`./uuid`) are optional peers: install one only if you import its module. The CLI packages (`chalk`, `commander`, `figlet`, …) are optional peers too, needed only to run the `js-common` binary — see [CLI.md](CLI.md).

## Installation

```bash
npm install @rtorcato/js-common
```

The package is ESM-only: load it with `import` (or a dynamic `import()` from CommonJS). `require('@rtorcato/js-common/date')` fails with `ERR_PACKAGE_PATH_NOT_EXPORTED`. Requires Node.js ≥ 24.

Three modules need an optional peer you install yourself:

| Module | Peer |
|---|---|
| `./env` | `npm install zod` |
| `./logger` | `npm install pino` (add `pino-pretty` for pretty dev logs) |
| `./uuid` | `npm install uuid short-uuid` |

Pre-release builds are published to the `beta` dist-tag, so they never reach a plain `npm install`:

```bash
npm install @rtorcato/js-common@beta
```

## Use with AI

An agent skill lives in [`skills/js-common`](./skills/js-common/SKILL.md) — it teaches an AI coding agent the subpath-import rules, which same-named helper belongs to which module, the three error idioms, which modules are Node-only, and the full module → exports map.

**Claude Code** — this repo is its own plugin marketplace:

```
/plugin marketplace add rtorcato/js-common
/plugin install js-common@js-common
```

**Cursor, Copilot, Codex and other tools** — read [`AGENTS.md`](./AGENTS.md), the cross-tool convention file. It carries the same guidance and also ships in the npm tarball, so tools that scan `node_modules` find it at `node_modules/@rtorcato/js-common/AGENTS.md`.

**Any tool the [`skills`](https://www.npmjs.com/package/skills) CLI supports:**

```bash
npx skills add https://github.com/rtorcato/js-common --skill js-common
```

`AGENTS.md` is generated from `SKILL.md` by `pnpm sync:agents`; CI fails if they drift. Edit `SKILL.md`, never `AGENTS.md`.

## Migrating

**5.x → 6.x** — the Node floor is now 24 (`engines.node >=24`). The CLI packages (`@inquirer/prompts`, `chalk`, `chalk-animation`, `commander`, `figlet`, `gradient-string`) and `pino-pretty` moved from `optionalDependencies` to optional `peerDependencies`, so a plain install no longer downloads them. To run the CLI, install them alongside the package; for pretty `./logger` output in dev, add `pino-pretty`. Details in the [migration guide](https://docs.torcato.dev/js-common/docs/guides/migration).

**4.x → 5.x** — `zod`, `pino`, `uuid` and `short-uuid` moved from `dependencies` to optional `peerDependencies`. If you import `./env`, add `zod`; `./logger`, add `pino`; `./uuid`, add `uuid` and `short-uuid`. Every other module is unaffected. Details in the [migration guide](https://docs.torcato.dev/js-common/docs/guides/migration).

**3.x → 4.x** — everything the runtime already does was removed. `./sets` and `./interval` are gone as modules, and the pass-through wrappers inside surviving modules went with them: `promises.all`/`allSettled`/`race`/`delay`, `boolean.and`/`or`/`not`/`xor`, `strings.padStart`/`padEnd`/`replaceString`, `arrays.first`/`last`/`flatten`/`groupBy`, `numbers.isInteger`/`isFiniteNumber`/`min`/`max`, `objects.deepClone`, `json.deepCloneJson` and `uuid.getUUID`. Nothing moved to another module — the replacement is a JavaScript built-in in every case, which the Node 22 floor guarantees. Two are **not** drop-ins: `Object.groupBy` returns a null-prototype object with optional values, and `structuredClone` keeps `Date`s where the JSON round trip flattened them. The full before/after table is in the [migration guide](https://docs.torcato.dev/js-common/docs/guides/migration).

**2.x → 3.x** — every helper now has exactly one home. `./formatting` and `./math` are gone, and where two modules shipped the same name the loser was deleted rather than aliased, so you get a build error naming the fix. One helper was also renamed rather than moved: `sanitizeString` is now `stripScriptish`, because the old name promised sanitising it never did — it removes `<script>` blocks and inline `on*` handlers and nothing else. The full before/after map is in the [migration guide](https://docs.torcato.dev/js-common/docs/guides/migration); the reasoning is in [MODULE-BOUNDARIES.md](MODULE-BOUNDARIES.md).

**1.x → 2.x** — the only breaking change in 2.0 is a rename in the `errors` module:

```ts
// boundary-check: ignore — quotes the pre-2.0 API on purpose
// 1.x — swallow errors and fall back to a default value
import { tryCatch } from '@rtorcato/js-common/errors'
const data = await tryCatch(() => fetchData(), [])

// 2.x — same function, renamed for clarity
import { tryWithFallback } from '@rtorcato/js-common/errors'
const data = await tryWithFallback(() => fetchData(), [])
```

The name `tryCatch` is now reserved for the Result-pattern helper in `@rtorcato/js-common/try`, which returns `{ data, error }` instead of swallowing:

```ts
import { tryCatch } from '@rtorcato/js-common/try'
const { data, error } = await tryCatch(() => fetchData())
if (error) { /* handle */ }
```

Prefer the Result-style `tryCatch` for new code; reserve `tryWithFallback` for cases where the fallback is genuinely safe.

## CLI Usage

This package includes a command-line interface for many utilities. Its UI packages are optional peers, so install them alongside it:

```bash
# Install globally to use the CLI
npm install -g @rtorcato/js-common @inquirer/prompts chalk chalk-animation commander figlet gradient-string
js-common --help

# Examples
js-common date today
js-common math sum 1 2 3 4 5
js-common text capitalize "hello world"
js-common system node-version
```

See [CLI.md](./CLI.md) for complete CLI documentation.

## Library Usage

```typescript
// Import specific modules (recommended for tree-shaking)
import { formatDate, today, daysBetween } from '@rtorcato/js-common/date'
import { isValidEmail, normalizeEmail } from '@rtorcato/js-common/emails'
import { getUUIDv7, isUUID } from '@rtorcato/js-common/uuid'
import { sum, average, roundTo } from '@rtorcato/js-common/numbers'
import { capitalize, titleCase } from '@rtorcato/js-common/strings'

// Example usage
console.log(today()) // "2026-05-29"
console.log(sum([1, 2, 3, 4, 5])) // 15
console.log(capitalize('hello world')) // "Hello world"
console.log(getUUIDv7()) // "018e5e2c-7c0a-7000-8000-0e02b2c3d479"
```

### Bundle Size Impact

Each module is shipped as its own subpath export so bundlers only include what you import. Individual modules range from ~100 bytes (e.g. `sleep`) to ~2 KB (e.g. `currency`) when minified. Measure against your own bundle with [bundlejs.com](https://bundlejs.com/?q=@rtorcato/js-common/numbers).

## Available Modules

Which module a helper belongs to — and why no helper is exported from two of
them — is recorded in [MODULE-BOUNDARIES.md](MODULE-BOUNDARIES.md). These paths
are frozen as of that record.

### Date & Time
```typescript
import { today, formatDate, daysBetween, isLeapYear } from '@rtorcato/js-common/date'
import { nowIso, formatDateTimeLocal, unixTimestamp } from '@rtorcato/js-common/datetime'
import { nowTime, parseTime, secondsBetween } from '@rtorcato/js-common/time'
```

### Numbers
```typescript
import { sum, average, roundTo, clamp, formatPercent } from '@rtorcato/js-common/numbers'
import { variance, stdDev, median, percentile } from '@rtorcato/js-common/numbers' // dispersion
import { randomInt, randomFloat, randomBool, randomElement } from '@rtorcato/js-common/random'
```

### Text & Strings
```typescript
import { slugify, truncate, capitalize, titleCase, pluralize } from '@rtorcato/js-common/strings'
import { escapeHtml, unescapeHtml, stripHtmlTags } from '@rtorcato/js-common/html'
import { escapeRegExp, matchAll, replaceAllRegex } from '@rtorcato/js-common/regex'
import { detectLanguage, formatNumber, formatDateI18n, t } from '@rtorcato/js-common/i18n'
```

### Security & Validation
```typescript
import { isStrongPassword, stripScriptish } from '@rtorcato/js-common/security'
import { randomHex, hashString, hmacHash } from '@rtorcato/js-common/crypto'
import { isValidEmail, maskEmail } from '@rtorcato/js-common/emails'
import { isValidUrl } from '@rtorcato/js-common/url'
import { isString, isNumber, isBoolean, isArray, isObject } from '@rtorcato/js-common/validation'
import { toBoolean } from '@rtorcato/js-common/boolean'
```

### Data Structures
```typescript
import { unique, chunk, compact, shuffle, partition, sortBy, zip } from '@rtorcato/js-common/arrays'
import { deepMerge, pick, omit, isPlainObject } from '@rtorcato/js-common/objects'
import { safeJsonParse, safeJsonStringify } from '@rtorcato/js-common/json'
import { invertMap, mapValues, objectToMap, mapToObject } from '@rtorcato/js-common/maps'
```

### Async & Control Flow
```typescript
import { retry, to, withTimeout } from '@rtorcato/js-common/promises'
import { debounce, throttle, once } from '@rtorcato/js-common/functions'
import { sleep } from '@rtorcato/js-common/sleep'
import { createTtlCache } from '@rtorcato/js-common/cache'
import { tryCatch } from '@rtorcato/js-common/try'
import { createAbortController, withAbort, abortAfter } from '@rtorcato/js-common/abortController'
import { createCustomError, getErrorMessage, assert } from '@rtorcato/js-common/errors'
```

### System & Process
```typescript
import { getENV, isDev, isProd, getNodeEnv, checkEnv } from '@rtorcato/js-common/env'
import { getOsArch, getOsRelease, getHomeDir } from '@rtorcato/js-common/os'
import { getNodeMajorVersion, isNode, requireOptional } from '@rtorcato/js-common/node'
import { getProcessPlatform, getCwd, exitProcess, isCI } from '@rtorcato/js-common/process'
import { isMacOs, isWindows, isLinux, getPlatform } from '@rtorcato/js-common/system'
import { disableConsole, clearConsole } from '@rtorcato/js-common/console'
```

### Logging
```typescript
import { logger } from '@rtorcato/js-common/logger'                   // pino-based
import { info, warn, error, captureConsole } from '@rtorcato/js-common/logging'
```

### Other
- `colors` — color manipulation and conversion
- `crypto` — cryptographic helpers
- `currency` — currency formatting and conversion
- `events` — DOM event helpers (`on`, `emit`, `onceEvent`)
- `fetch` — HTTP request helpers
- `file` — file system helpers
- `geometry` — 2D geometry calculations
- `mime-types` — MIME-type lookup
- `uuid` — UUID generation and validation
- `types` — shared TypeScript type definitions (types-only export)

## Requirements

- **Node.js** >= 24.0.0 (enforced via the `engines` field)
- **TypeScript** >= 5.0.0 (for TypeScript projects)

## Development

```bash
# Install dependencies
pnpm install

# Run tests
pnpm test

# Run tests in watch mode
pnpm test:watch

# Build the project
pnpm run build-prod

# Build development version
pnpm run build-dev

# Lint and format
pnpm run check:fix

# Type checking
pnpm run typecheck
```

## Documentation site

The full documentation site lives in [`apps/docs`](./apps/docs) and is built with [Docusaurus](https://docusaurus.io/). It auto-deploys to GitHub Pages on every push to `main` that touches `apps/docs/**`.

```bash
# Run the docs locally (http://localhost:3000/js-common/)
pnpm --filter @rtorcato/js-common-docs dev

# Build the static site
pnpm --filter @rtorcato/js-common-docs build
```

Live site: <https://docs.torcato.dev/js-common/>

## Roadmap

Direction and progress are tracked entirely on GitHub — see the [milestones](https://github.com/rtorcato/js-common/milestones) for the stages (shipped 2.x modules, the beta npm preview, the v1.0 stable API) and the [open issues](https://github.com/rtorcato/js-common/issues) for day-to-day work.

## Contributing

Contributions are welcome! Please read [CONTRIBUTORS.md](./CONTRIBUTORS.md) for guidelines.

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes with tests
4. Run the test suite: `pnpm test`
5. Submit a pull request

## Related packages

- [@rtorcato/browser-common](https://github.com/rtorcato/browser-common) — Browser Web API wrappers (clipboard, observers, storage, etc.)
- [@rtorcato/repo-tooling](https://github.com/rtorcato/repo-tooling) — Project scaffolding for TypeScript libraries (Biome, Vitest, Husky, semantic-release)

## License

MIT © [Richard Torcato](https://github.com/rtorcato)


