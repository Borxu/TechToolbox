/** When the equipment cage is open. Everything else asks this file. */

export const openingHour = 9;
export const closingHour = 17;

export const closures: { from: string; to: string; label: string; reason: string }[] = [
  { from: '2026-12-25', to: '2027-01-03', label: 'Dec 25, 2026 to Jan 3, 2027', reason: 'Winter break' },
  { from: '2027-02-15', to: '2027-02-15', label: 'Monday, Feb 15, 2027', reason: 'Family Day long weekend' },
  { from: '2027-02-16', to: '2027-02-20', label: 'Feb 16 to 20, 2027', reason: 'Reading week' },
  { from: '2027-03-26', to: '2027-03-26', label: 'Friday, Mar 26, 2027', reason: 'Good Friday' },
  { from: '2027-05-24', to: '2027-05-24', label: 'Monday, May 24, 2027', reason: 'Victoria Day' },
  { from: '2027-07-01', to: '2027-07-01', label: 'Thursday, Jul 1, 2027', reason: 'Canada Day' },
  { from: '2027-08-02', to: '2027-08-02', label: 'Monday, Aug 2, 2027', reason: 'Civic Holiday' },
  { from: '2027-09-06', to: '2027-09-06', label: 'Monday, Sep 6, 2027', reason: 'Labour Day' },
  { from: '2027-10-11', to: '2027-10-11', label: 'Monday, Oct 11, 2027', reason: 'Thanksgiving Day' },
  // York hasn't announced this one yet, so these are the same days as the year before
  { from: '2027-12-25', to: '2028-01-03', label: 'Dec 25, 2027 to Jan 3, 2028', reason: 'Winter break' },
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
