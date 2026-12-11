const MS_PER_SECOND = 1000
const MS_PER_MINUTE = 60 * MS_PER_SECOND
const MS_PER_HOUR = 60 * MS_PER_MINUTE
const MS_PER_DAY = 24 * MS_PER_HOUR

function toDate(value: string | Date): Date {
	return typeof value === 'string' ? parseDate(value) : new Date(value)
}

/**
 * Returns today's date as a YYYY-MM-DD string.
 *
 * @example
 * ```typescript
 * today() // '2026-08-11'
 * ```
 */
export function today(): string {
	return new Date().toISOString().slice(0, 10)
}

/**
 * Returns a Date object from a YYYY-MM-DD string (parsed as local time).
 *
 * @example
 * ```typescript
 * parseDate('2026-08-11') // Date for 2026-08-11 00:00:00 local time
 * parseDate('2026-08-11').getFullYear() // 2026
 * ```
 */
export function parseDate(dateStr: string): Date {
	return new Date(`${dateStr}T00:00:00`)
}

/**
 * Formats a Date object as YYYY-MM-DD (UTC).
 *
 * @example
 * ```typescript
 * formatDate(new Date('2026-08-11T23:30:00Z')) // '2026-08-11'
 * ```
 */
export function formatDate(date: Date): string {
	return date.toISOString().slice(0, 10)
}

/**
 * Returns the difference in days between two dates (date2 - date1), measured in
 * local wall-clock time so a DST change doesn't cost or gain a day.
 */
export function daysBetween(date1: string | Date, date2: string | Date): number {
	// Shift each instant by its own UTC offset so a 23h/25h DST day still counts as one.
	const wallClock = (d: Date) => d.getTime() - d.getTimezoneOffset() * MS_PER_MINUTE
	return Math.floor((wallClock(toDate(date2)) - wallClock(toDate(date1))) / MS_PER_DAY)
}

/**
 * Returns the difference in hours between two dates (date2 - date1).
 */
export function diffInHours(date1: string | Date, date2: string | Date): number {
	return Math.floor((toDate(date2).getTime() - toDate(date1).getTime()) / MS_PER_HOUR)
}

/**
 * Returns the difference in minutes between two dates (date2 - date1).
 */
export function diffInMinutes(date1: string | Date, date2: string | Date): number {
	return Math.floor((toDate(date2).getTime() - toDate(date1).getTime()) / MS_PER_MINUTE)
}

/**
 * Checks if a year is a leap year.
 */
export function isLeapYear(year: number | Date): boolean {
	const y = year instanceof Date ? year.getUTCFullYear() : year
	return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0
}

/**
 * Adds days to a date and returns a new Date object.
 */
export function addDays(date: string | Date, days: number): Date {
	const d = toDate(date)
	d.setDate(d.getDate() + days)
	return d
}

/**
 * Subtracts days from a date and returns a new Date object.
 */
export function subDays(date: string | Date, days: number): Date {
	return addDays(date, -days)
}

/**
 * Adds months to a date and returns a new Date object.
 *
 * When the source day does not exist in the target month, the result clamps to that
 * month's last day (as Temporal and date-fns do) instead of rolling into the next month.
 *
 * @example
 * ```typescript
 * addMonths('2026-01-31', 1) // Date — Feb 28, not Mar 3
 * addMonths('2024-01-31', 1) // Date — Feb 29 (leap year)
 * ```
 */
export function addMonths(date: string | Date, months: number): Date {
	const d = toDate(date)
	const day = d.getDate()
	d.setDate(1)
	d.setMonth(d.getMonth() + months)
	// Day 0 of the following month is the last day of the target month.
	const lastDay = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate()
	d.setDate(Math.min(day, lastDay))
	return d
}

/**
 * Returns the day of the week for a date (0=Sunday, 6=Saturday).
 */
export function getDayOfWeek(date: string | Date): number {
	return toDate(date).getDay()
}

/**
 * Returns a new Date set to the start of the day (00:00:00.000) in local time.
 */
export function startOfDay(date: string | Date): Date {
	const d = toDate(date)
	d.setHours(0, 0, 0, 0)
	return d
}

/**
 * Returns a new Date set to the end of the day (23:59:59.999) in local time.
 */
export function endOfDay(date: string | Date): Date {
	const d = toDate(date)
	d.setHours(23, 59, 59, 999)
	return d
}

/**
 * Returns true if the date falls on Saturday or Sunday (local time).
 */
export function isWeekend(date: string | Date): boolean {
	const day = getDayOfWeek(date)
	return day === 0 || day === 6
}

/**
 * Returns true if the date falls on Monday through Friday (local time).
 *
 * @example
 * ```typescript
 * isWeekday('2026-06-12') // true (Friday)
 * isWeekday('2026-06-13') // false (Saturday)
 * ```
 */
export function isWeekday(date: string | Date): boolean {
	return !isWeekend(date)
}

/**
 * Returns true if the two dates fall on the same calendar day (local time).
 */
export function isSameDay(date1: string | Date, date2: string | Date): boolean {
	const a = toDate(date1)
	const b = toDate(date2)
	return (
		a.getFullYear() === b.getFullYear() &&
		a.getMonth() === b.getMonth() &&
		a.getDate() === b.getDate()
	)
}

/**
 * Returns true if the date is today (local time).
 */
export function isToday(date: string | Date): boolean {
	return isSameDay(toDate(date), new Date())
}

/**
 * Formats a date as a short relative string: "today", "yesterday", "tomorrow",
 * "N days ago", or "in N days". Compared against `now` (defaults to current time).
 */
export function formatRelative(date: string | Date, now: Date = new Date()): string {
	const target = startOfDay(toDate(date))
	const base = startOfDay(now)
	const days = Math.round((target.getTime() - base.getTime()) / MS_PER_DAY)
	if (days === 0) return 'today'
	if (days === 1) return 'tomorrow'
	if (days === -1) return 'yesterday'
	return days > 0 ? `in ${days} days` : `${-days} days ago`
}

const ISO_DAY = /^(\d{4})-(\d{2})-(\d{2})$/

/** Parses a `YYYY-MM-DD` string to UTC midnight, throwing on a malformed or impossible date. */
function parseIsoDay(value: string): Date {
	const match = ISO_DAY.exec(value)
	if (match) {
		const [, y, m, d] = match
		const date = new Date(Date.UTC(Number(y), Number(m) - 1, Number(d)))
		if (formatDate(date) === value) return date
	}
	throw new RangeError(`Invalid ISO date (expected YYYY-MM-DD): ${value}`)
}

/**
 * Adds days to a `YYYY-MM-DD` string and returns a `YYYY-MM-DD` string.
 *
 * Unlike {@link addDays}, the arithmetic runs in UTC and no `Date` crosses the API, so the
 * result does not depend on the machine's timezone and chains safely with {@link formatDate}.
 *
 * @throws RangeError if the input is not a real `YYYY-MM-DD` calendar date.
 *
 * @example
 * ```typescript
 * addDaysUtc('2026-12-31', 1) // '2027-01-01'
 * addDaysUtc('2026-03-01', -1) // '2026-02-28'
 * ```
 */
export function addDaysUtc(date: string, days: number): string {
	const d = parseIsoDay(date)
	d.setUTCDate(d.getUTCDate() + days)
	return formatDate(d)
}

/**
 * Adds months to a `YYYY-MM-DD` string and returns a `YYYY-MM-DD` string, in UTC.
 *
 * When the source day does not exist in the target month, the result clamps to that month's
 * last day instead of rolling into the next month. Negative `months` go back in time.
 *
 * @throws RangeError if the input is not a real `YYYY-MM-DD` calendar date.
 *
 * @example
 * ```typescript
 * addMonthsUtc('2026-01-31', 1) // '2026-02-28'
 * addMonthsUtc('2024-01-31', 1) // '2024-02-29'
 * addMonthsUtc('2026-12-10', -1) // '2026-11-10'
 * ```
 */
export function addMonthsUtc(date: string, months: number): string {
	const d = parseIsoDay(date)
	const day = d.getUTCDate()
	d.setUTCDate(1)
	d.setUTCMonth(d.getUTCMonth() + months)
	// Day 0 of the following month is the last day of the target month.
	const lastDay = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate()
	d.setUTCDate(Math.min(day, lastDay))
	return formatDate(d)
}

/**
 * Returns the first day of the month of a `YYYY-MM-DD` string, as `YYYY-MM-DD`.
 *
 * @throws RangeError if the input is not a real `YYYY-MM-DD` calendar date.
 *
 * @example
 * ```typescript
 * startOfMonthUtc('2026-12-10') // '2026-12-01'
 * ```
 */
export function startOfMonthUtc(date: string): string {
	const d = parseIsoDay(date)
	d.setUTCDate(1)
	return formatDate(d)
}

/**
 * Returns the last day of the month of a `YYYY-MM-DD` string, as `YYYY-MM-DD`.
 *
 * @throws RangeError if the input is not a real `YYYY-MM-DD` calendar date.
 *
 * @example
 * ```typescript
 * endOfMonthUtc('2026-02-10') // '2026-02-28'
 * endOfMonthUtc('2024-02-10') // '2024-02-29'
 * ```
 */
export function endOfMonthUtc(date: string): string {
	const d = parseIsoDay(date)
	return formatDate(new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)))
}
