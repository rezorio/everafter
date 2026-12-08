// Dates are "YYYY-MM-DD" strings worked out in UTC, so no timezone can shift a day.
// Keep this file import-free so `node --test` can run it directly.

const iso = (year: number, month: number, day: number) =>
  new Date(Date.UTC(year, month - 1, day)).toISOString().slice(0, 10);

const parts = (date: string) => date.split("-").map(Number);

export function addDays(date: string, days: number) {
  const [year, month, day] = parts(date);
  return iso(year, month, day + days);
}

// the same day in another month, held to its end: 31 January + 1 month is 28 February
export function addMonths(date: string, months: number) {
  const [year, month, day] = parts(date);
  const length = new Date(Date.UTC(year, month + months, 0)).getUTCDate();
  return iso(year, month + months, Math.min(day, length));
}

export const weekday = (date: string) => new Date(date).getUTCDay(); // 0 is Sunday

export const clampDate = (date: string, min: string, max: string) => (date < min ? min : date > max ? max : date);

// six weeks, always, so the calendar keeps one height; null is an empty square
export function monthCells(date: string) {
  const first = `${date.slice(0, 7)}-01`;
  const blanks = weekday(first);
  return Array.from({ length: 42 }, (_, i) => {
    const day = addDays(first, i - blanks);
    return day.startsWith(date.slice(0, 7)) ? day : null;
  });
}
