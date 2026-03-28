export type PolicyPeriod = {
	start: Date;
	end: Date;
};

function localCalendarDate(from: Date): Date {
	return new Date(from.getFullYear(), from.getMonth(), from.getDate());
}

function endOfOneYearTerm(start: Date): Date {
	const end = new Date(start);
	end.setFullYear(end.getFullYear() + 1);
	end.setDate(end.getDate() - 1);
	return end;
}

export function getDefaultAnnualPolicyPeriod(from: Date = new Date()): PolicyPeriod {
	const start = localCalendarDate(from);
	return { start, end: endOfOneYearTerm(start) };
}

export function formatDateForLocalInput(date: Date): string {
	const year = date.getFullYear();
	const month = String(date.getMonth() + 1).padStart(2, "0");
	const day = String(date.getDate()).padStart(2, "0");
	return `${year}-${month}-${day}`;
}

function parseLocalDateInput(iso: string): Date | null {
	if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;

	const [year, month, day] = iso.split("-").map(Number);
	const parsed = new Date(year, month - 1, day);

	const valid =
		!Number.isNaN(parsed.getTime()) &&
		parsed.getFullYear() === year &&
		parsed.getMonth() === month - 1 &&
		parsed.getDate() === day;

	return valid ? parsed : null;
}

export function getAnnualPolicyPeriodFromStartInput(iso: string): PolicyPeriod | null {
	const start = parseLocalDateInput(iso);
	if (!start) return null;
	return getDefaultAnnualPolicyPeriod(start);
}

export function formatPolicyDate(date: Date, locale = "ka-GE"): string {
	return date.toLocaleDateString(locale, {
		day: "numeric",
		month: "long",
		year: "numeric",
	});
}
