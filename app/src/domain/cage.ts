/** When the equipment cage is open. Everything else asks this file. */

export const openingHour = 9;
export const closingHour = 17;

export const closures: { from: string; to: string; label: string; reason: string }[] = [
  { from: '2026-12-25', to: '2027-01-03', label: 'Dec 25, 2026 to Jan 3, 2027', reason: 'Winter break' },
  { from: '2027-02-15', to: '2027-02-15', label: 'Monday, Feb 15, 2027', reason: 'Family Day long weekend' },
  { from: '2027-02-16', to: '2027-02-20', label: 'Feb 16 to 20, 2027', reason: 'Reading week' },
];

const dayKey = (date: Date) =>
  [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');

export function addDays(date: Date, days: number): Date {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

export function isCageDay(date: Date): boolean {
  const weekday = date.getDay();
  if (weekday === 0 || weekday === 6) return false;
  const key = dayKey(date);
  return !closures.some((closure) => key >= closure.from && key <= closure.to);
}

/** The same date and time if the cage is open that day, or the same time on the next day it is. */
export function moveToCageDay(date: Date): Date {
  let day = new Date(date);
  while (!isCageDay(day)) day = addDays(day, 1);
  return day;
}

export function isOpenAt(date: Date): boolean {
  return isCageDay(date) && date.getHours() >= openingHour && date.getHours() < closingHour;
}
