---
'@rtorcato/js-common': minor
---

Add timezone-safe `YYYY-MM-DD` string helpers to `date`: `addDaysUtc`, `addMonthsUtc` (clamps to the month's last day), `startOfMonthUtc` and `endOfMonthUtc`. They take and return ISO date strings and do their arithmetic in UTC, so chaining them with `formatDate` no longer drifts a day east of UTC.
