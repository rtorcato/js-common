---
name: js-common
description: Use when writing TypeScript/JavaScript that needs a general-purpose utility — dates, strings, numbers, arrays, objects, currency, UUIDs, env validation, retries/timeouts, error handling, logging, crypto hashing, MIME lookup — in a project that depends on @rtorcato/js-common. Guides correct subpath imports, picking between same-named helpers in different modules, and which modules are Node-only vs browser-safe.
---

# Using @rtorcato/js-common

`@rtorcato/js-common` is a tree-shakeable, ESM-only utility library for Node.js >= 24 (TypeScript-first, JSDoc on every public API). One subpath export per concern — 43 of them. There is no package root export.

## Rules

1. **Import from the subpath, never the package root.** The root has no `exports` entry at all, so a root import fails at resolve time (`ERR_PACKAGE_PATH_NOT_EXPORTED`) instead of silently binding nothing.

   ```ts
   // ✅ do
   import { slugify } from '@rtorcato/js-common/strings'
   // ❌ don't — there is no root export; this throws at resolve time
   import { slugify } from '@rtorcato/js-common'
   ```

2. **Every export name has exactly one home.** No name is exported from two modules, so the module → exports table below is the only lookup you need. These pairs still read alike — check which one you want:

   | Looks like | Actually |
   |---|---|
   | `functions.once` vs `events.onceEvent` | `once(fn)` memoises a call; `onceEvent(target, type)` awaits an `EventTarget` event |
   | `logger` vs `logging` | `logger` is one configured pino instance; `logging` is `console` helpers with no runtime deps |
   | `try.tryCatch` vs `errors.tryWithFallback` | Result object vs swallow-and-fall-back — see rule 3 |
   | `date.formatDate` vs `datetime.formatDateTimeLocal` | a UTC calendar day vs a local instant |

   Where two modules used to ship the same name, the loser was deleted — use `emails.isValidEmail`, `url.isValidUrl` and `process.getProcessPlatform` (not `validation.isEmail`, `validation.isUrl` or `os.getOsPlatform`). [MODULE-BOUNDARIES.md](https://github.com/rtorcato/js-common/blob/main/MODULE-BOUNDARIES.md) records which side won and why.

3. **Three different error idioms — don't mix them up.**

   ```ts
   // Result object — preferred for new code
   import { tryCatch } from '@rtorcato/js-common/try'
   const { data, error } = await tryCatch(() => fetchData())

   // Go-style tuple: [error, data] — error FIRST
   import { to } from '@rtorcato/js-common/promises'
   const [err, value] = await to(fetchData())

   // Swallows the error and returns a fallback — only when the fallback is genuinely safe
   import { tryWithFallback } from '@rtorcato/js-common/errors'
   const rows = await tryWithFallback(() => fetchRows(), [])
   ```

   `tryCatch` in `errors` was renamed to `tryWithFallback` in 2.0; `tryCatch` now means the Result helper in `try`.

4. **Node-only modules.** `file` imports `node:fs`; `logger` uses pino. `crypto` is Web Crypto (`globalThis.crypto`), so it runs anywhere — `hashString` and `hmacHash` return promises. Don't ship `file` or `logger` to a browser bundle. `events` wraps `EventTarget` / `CustomEvent`, which are globals in browsers and Node ≥ 22, so it runs in both. `os`, `process`, `node`, `system`, and `i18n` probe for `process` / `window` / `navigator` and degrade rather than throw. `console` and `env` read `process` unguarded, so a browser bundle needs the bundler to define it. Everything else runs anywhere. `src/runtime-boundaries.test.ts` enforces this paragraph and the `Runtime:` line on each docs module page.

5. **`./types` is types-only.** It has a `types` field and no `import` field on purpose — use it for `import type { Prettify, Merge } from '@rtorcato/js-common/types'` only.

6. **Some helpers need a peer input you must supply.** `convertCurrency(amount, rate)` takes the rate — the library does no FX lookup. `checkEnv(schema)` needs a Zod object schema and throws with the list of missing keys.

## Module → exports

Import from `@rtorcato/js-common/<module>`.

| Module | Exports |
|---|---|
| abortController | createAbortController, abortPromise, withAbort, abortAfter |
| arrays | unique, chunk, compact, shuffle, partition, sortBy, zip |
| boolean | toBoolean |
| cache | createTtlCache, TtlCache, TtlCacheOptions |
| colors | randomColor, matchingTextColor, hexToRgb, rgbToHex, isValidHex, darken, lighten |
| console | disableConsole, clearConsole |
| crypto | hashString, randomHex, hmacHash, base64Encode, base64Decode |
| currency | getCurrencySymbol, getCurrencyName, getCurrencyLocale, formatPrice, formatPriceCompact, parsePrice, parseCurrencyString, convertCurrency, isValidCurrencyCode, isValidCurrency |
| date | today, parseDate, formatDate, daysBetween, diffInHours, diffInMinutes, isLeapYear, addDays, subDays, addMonths, getDayOfWeek, startOfDay, endOfDay, isWeekend, isWeekday, isSameDay, isToday, formatRelative, addDaysUtc, addMonthsUtc, startOfMonthUtc, endOfMonthUtc |
| datetime | nowIso, parseIsoDateTime, formatDateTimeLocal, getTimezoneOffset, toUtcDate, unixTimestamp, unixMillis, getIsoWeek, getIsoWeekInfo |
| emails | isValidEmail, normalizeEmail, maskEmail, getEmailDomain, isFreeEmailProvider |
| env | getENV, isDev, isProd, isTest, getNodeEnv, checkEnv, RootApiEnvSchema |
| errors | createCustomError, isErrorName, getErrorMessage, assert, tryWithFallback |
| events | on, emit, onceEvent, preventDefault, stopPropagation |
| fetch | HttpError, fetchWithTimeout, postJson, getJson, fetchText, handleApiError |
| file | readFileAsString, writeFileAsString, fileExists, deleteFile, getFileExtension |
| functions | once, debounce, throttle, compose, pipe |
| geometry | distance2D, midpoint2D, angle2D, pointInRect, rectsOverlap, polygonArea |
| html | escapeHtml, unescapeHtml, stripHtmlTags, textToHtml, containsHtml |
| i18n | detectLanguage, formatNumber, formatDateI18n, t |
| json | safeJsonParse, safeJsonStringify, isValidJson |
| logger | logger (pino instance — pretty in dev, JSON in prod) |
| logging | logWithTimestamp, info, warn, error, captureConsole, ConsoleLevel |
| maps | invertMap, mapValues, mergeMaps, objectToMap, mapToObject |
| mime-types | lookup, types, extensions, mimeTypes, FileExtension, MimeType, MimeValue |
| node | nodeVersionCheck, getNodeMajorVersion, isNode, requireOptional |
| numbers | clamp, roundTo, formatPercent, FormatPercentOptions, formatBytes, FormatBytesOptions, between, sum, average, mod, variance, stdDev, median, percentile |
| objects | isPlainObject, deepMerge, omit, pick |
| os | getOsRelease, getOsArch, getHomeDir, getTmpDir |
| process | getProcessId, getProcessUptime, getCwd, getProcessPlatform, exitProcess, isCI |
| promises | to, withTimeout, mapLimit, retry, RetryOptions |
| random | randomInt, randomFloat, randomBool, randomElement, randomString |
| regex | escapeRegExp, testRegex, matchAll, replaceAllRegex, splitByRegex |
| security | stripScriptish, isStrongPassword |
| sleep | sleep, sleepSync, sleepRandom, sleepWithAbort |
| strings | titleCase, capitalize, camelCase, kebabCase, snakeCase, truncate, reverse, slugify, words, wordCount, pluralize, ordinalize, isBlank, mask, template |
| system | isMacOs, isWindows, isLinux, isIOS, isAndroid, getPlatform, isTouchDevice |
| time | nowTime, nowTimeShort, parseTime, formatTime, formatElapsed, secondsBetween, pad2 |
| try | tryCatch, tryCatchSync, isSuccess, Result, Success, Failure |
| types | Prettify, Merge (types only) |
| url | isValidUrl, getQueryParams, setQueryParam, removeQueryParam, joinUrl, getHostname |
| uuid | getUUIDv7, getShortUUID, toShortUUID, fromShortUUID, isUUID, isUUIDv4, isNilUUID, getUUIDVersion, getNilUUID, uuidToBytes, bytesToUUID |
| validation | isDefined, isString, isNumber, isBoolean, isArray, isObject |

## CLI

The package also ships a binary for shell use. Its UI packages are optional peers, so install them first
(`npm install -g @rtorcato/js-common @inquirer/prompts chalk chalk-animation commander figlet gradient-string`):

```bash
js-common date today
js-common math sum 1 2 3
js-common text capitalize "hello world"
```

See [CLI.md](https://github.com/rtorcato/js-common/blob/main/CLI.md) for the full command list.

For full signatures and examples, see <https://docs.torcato.dev/js-common/>.
