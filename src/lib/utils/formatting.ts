import { format, isSameMonth, isSameYear } from "date-fns";
import { GetCurrencyString } from "./currency";

export function FormatCurrency(val: number) {
	return GetCurrencyString(val);
}

type FormatDateStdOptions = {
	full_month?: boolean;
	include_time?: boolean;
};

export function FormatDateStd(date: Date, opts?: FormatDateStdOptions) {
	let format_string = "do";

	if (opts?.full_month) {
		format_string += " MMMM";
	} else {
		format_string += " MMM";
	}

	if (!isSameYear(date, new Date())) {
		format_string += " yyyy";
	}

	if (opts?.include_time) {
		format_string += " 'at' HH:mm";
	}

	return format(date, format_string);
}

export function FormatDateRange(start: Date, end: Date, full_month: boolean = false) {
	if (isSameMonth(start, end))
		return `${format(start, "do")} - ${format(end, `do ${full_month ? "MMMM" : "MMM"}`)}`;
}

export function Plural(count: number, singular: string, plural: string) {
	if (count == 1) return singular;

	return plural;
}

export function WithFallback(input: string | null | undefined, fallback: string) {
	if (!input) return fallback;
	if (input.trim().length == 0) return fallback;

	return input;
}
