import { describe, expect, it } from 'vitest'
import {
	addDays,
	addDaysUtc,
	addMonths,
	addMonthsUtc,
	daysBetween,
	diffInHours,
	diffInMinutes,
	endOfDay,
	endOfMonthUtc,
	formatDate,
	formatRelative,
	getDayOfWeek,
	isLeapYear,
	isSameDay,
	isToday,
	isWeekday,
	isWeekend,
	parseDate,
	startOfDay,
	startOfMonthUtc,
	subDays,
	today,
} from './index'

describe('date module', () => {
	// Local getters: the day-arithmetic helpers work in local time, formatDate in UTC.
	const ymd = (d: Date) =>
		`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

	it('today returns today as YYYY-MM-DD', () => {
		expect(today()).toBe(new Date().toISOString().slice(0, 10))
	})

	it('parseDate returns a Date from YYYY-MM-DD', () => {
		const d = parseDate('2023-05-26')
		expect(d).toBeInstanceOf(Date)
		expect(d.getFullYear()).toBe(2023)
		expect(d.getMonth()).toBe(4)
		expect(d.getDate()).toBe(26)
	})

	it('formatDate formats a Date as YYYY-MM-DD', () => {
		const d = new Date('2022-01-02T12:34:56Z')
		expect(formatDate(d)).toBe('2022-01-02')
	})

	it('daysBetween returns correct difference in days', () => {
		expect(daysBetween('2023-01-01', '2023-01-02')).toBe(1)
		expect(daysBetween('2023-01-01', '2023-01-10')).toBe(9)
		expect(daysBetween('2023-01-10', '2023-01-01')).toBe(-9)
		expect(daysBetween('2023-01-01', '2023-01-01')).toBe(0)
	})

	it('diffInHours returns hour difference', () => {
		const a = new Date('2024-01-01T00:00:00Z')
		const b = new Date('2024-01-01T05:30:00Z')
		expect(diffInHours(a, b)).toBe(5)
		expect(diffInHours(b, a)).toBe(-6)
	})

	it('diffInMinutes returns minute difference', () => {
		const a = new Date('2024-01-01T00:00:00Z')
		const b = new Date('2024-01-01T00:45:30Z')
		expect(diffInMinutes(a, b)).toBe(45)
	})

	it('isLeapYear detects leap years', () => {
		expect(isLeapYear(2020)).toBe(true)
		expect(isLeapYear(2000)).toBe(true)
		expect(isLeapYear(1900)).toBe(false)
		expect(isLeapYear(2021)).toBe(false)
		expect(isLeapYear(new Date('2020-01-01T00:00:00Z'))).toBe(true)
	})

	it('addDays adds days to a date', () => {
		expect(ymd(addDays('2023-01-01', 5))).toBe('2023-01-06')
		expect(ymd(addDays(new Date(2023, 0, 1), -1))).toBe('2022-12-31')
	})

	it('subDays subtracts days from a date', () => {
		expect(ymd(subDays('2023-01-10', 5))).toBe('2023-01-05')
	})

	it('addMonths adds months to a date', () => {
		const d = addMonths('2024-01-15', 2)
		expect(d.getMonth()).toBe(2)
		expect(d.getDate()).toBe(15)
		const wrapped = addMonths('2024-11-15', 3)
		expect(wrapped.getFullYear()).toBe(2025)
		expect(wrapped.getMonth()).toBe(1)
	})

	it('addMonths clamps to the last day of the target month', () => {
		expect(ymd(addMonths('2026-01-31', 1))).toBe('2026-02-28')
		expect(ymd(addMonths('2024-01-31', 1))).toBe('2024-02-29')
		expect(ymd(addMonths('2024-02-29', 12))).toBe('2025-02-28')
		expect(ymd(addMonths('2024-02-29', -12))).toBe('2023-02-28')
		expect(ymd(addMonths('2026-03-31', -1))).toBe('2026-02-28')
		expect(ymd(addMonths('2024-03-31', -1))).toBe('2024-02-29')
		expect(ymd(addMonths('2026-05-31', -13))).toBe('2025-04-30')
		expect(ymd(addMonths('2026-01-15', -1))).toBe('2025-12-15')
	})

	it('getDayOfWeek returns correct day index', () => {
		expect(getDayOfWeek('2023-05-28')).toBe(0)
		expect(getDayOfWeek('2023-05-29')).toBe(1)
		expect(getDayOfWeek('2023-06-03')).toBe(6)
	})

	it('startOfDay zeros the time', () => {
		const d = startOfDay(new Date('2024-06-15T14:30:00'))
		expect(d.getHours()).toBe(0)
		expect(d.getMinutes()).toBe(0)
		expect(d.getSeconds()).toBe(0)
		expect(d.getMilliseconds()).toBe(0)
	})

	it('endOfDay sets time to 23:59:59.999', () => {
		const d = endOfDay(new Date('2024-06-15T14:30:00'))
		expect(d.getHours()).toBe(23)
		expect(d.getMinutes()).toBe(59)
		expect(d.getSeconds()).toBe(59)
		expect(d.getMilliseconds()).toBe(999)
	})

	it('isWeekend detects Saturday and Sunday', () => {
		expect(isWeekend('2023-06-03')).toBe(true)
		expect(isWeekend('2023-05-28')).toBe(true)
		expect(isWeekend('2023-05-29')).toBe(false)
	})

	it('isWeekday is the inverse of isWeekend', () => {
		expect(isWeekday('2023-05-29')).toBe(true)
		expect(isWeekday('2023-06-03')).toBe(false)
		expect(isWeekday('2023-05-28')).toBe(false)
	})

	it('isSameDay compares calendar day', () => {
		expect(isSameDay('2024-06-15', new Date('2024-06-15T22:00:00'))).toBe(true)
		expect(isSameDay('2024-06-15', '2024-06-16')).toBe(false)
	})

	it('isToday returns true for today', () => {
		expect(isToday(new Date())).toBe(true)
		expect(isToday(addDays(new Date(), -1))).toBe(false)
	})

	it('formatRelative produces human-friendly strings', () => {
		const now = new Date('2026-06-12T12:00:00')
		expect(formatRelative('2026-06-12', now)).toBe('today')
		expect(formatRelative('2026-06-13', now)).toBe('tomorrow')
		expect(formatRelative('2026-06-11', now)).toBe('yesterday')
		expect(formatRelative('2026-06-15', now)).toBe('in 3 days')
		expect(formatRelative('2026-06-07', now)).toBe('5 days ago')
	})
})

describe('UTC ISO-string helpers', () => {
	it('addDaysUtc crosses month and year boundaries', () => {
		expect(addDaysUtc('2026-12-31', 1)).toBe('2027-01-01')
		expect(addDaysUtc('2026-03-01', -1)).toBe('2026-02-28')
		expect(addDaysUtc('2024-03-01', -1)).toBe('2024-02-29')
		expect(addDaysUtc('2026-12-10', 0)).toBe('2026-12-10')
		expect(addDaysUtc('2026-01-01', 365)).toBe('2027-01-01')
	})

	it('addMonthsUtc clamps the day to the target month', () => {
		expect(addMonthsUtc('2026-01-31', 1)).toBe('2026-02-28')
		expect(addMonthsUtc('2024-01-31', 1)).toBe('2024-02-29')
		expect(addMonthsUtc('2026-03-31', -1)).toBe('2026-02-28')
		expect(addMonthsUtc('2026-05-31', 1)).toBe('2026-06-30')
	})

	it('addMonthsUtc handles negative, zero and multi-year offsets', () => {
		expect(addMonthsUtc('2026-12-10', -1)).toBe('2026-11-10')
		expect(addMonthsUtc('2026-01-15', -1)).toBe('2025-12-15')
		expect(addMonthsUtc('2026-12-10', 0)).toBe('2026-12-10')
		expect(addMonthsUtc('2026-11-30', 15)).toBe('2028-02-29')
	})

	it('startOfMonthUtc and endOfMonthUtc return month bounds', () => {
		expect(startOfMonthUtc('2026-12-10')).toBe('2026-12-01')
		expect(startOfMonthUtc('2026-12-01')).toBe('2026-12-01')
		expect(endOfMonthUtc('2026-12-10')).toBe('2026-12-31')
		expect(endOfMonthUtc('2026-02-10')).toBe('2026-02-28')
		expect(endOfMonthUtc('2024-02-10')).toBe('2024-02-29')
		expect(endOfMonthUtc('2026-04-30')).toBe('2026-04-30')
	})

	it('chains the issue repro without drifting a day', () => {
		expect(addMonthsUtc('2026-12-10', -1)).toBe('2026-11-10')
		expect(addDaysUtc(startOfMonthUtc('2026-12-10'), -1)).toBe('2026-11-30')
	})

	it.each(['2026-02-30', '2026-13-01', '2026-1-01', '2026-01-01T00:00:00Z', '', 'nope'])(
		'throws a RangeError on %j',
		(bad) => {
			expect(() => addDaysUtc(bad, 1)).toThrow(RangeError)
			expect(() => addMonthsUtc(bad, 1)).toThrow(RangeError)
			expect(() => startOfMonthUtc(bad)).toThrow(RangeError)
			expect(() => endOfMonthUtc(bad)).toThrow(RangeError)
		}
	)
})
