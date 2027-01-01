/** How dates, times and numbers are written in the app. */

export const formatDate = (date: Date) =>
  date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

export const formatTime = (date: Date) =>
  `${date.getHours() % 12 || 12}:${String(date.getMinutes()).padStart(2, '0')} ${date.getHours() < 12 ? 'am' : 'pm'}`;

/** Dec 21, 2026, 2:30 pm */
export const formatDateTime = (date: Date) => `${formatDate(date)}, ${formatTime(date)}`;

/** Friday, Dec 18, 2026, 5:00 pm. Only inside notification messages. */
export const formatDateTimeWithDay = (date: Date) =>
  `${date.toLocaleDateString('en-US', { weekday: 'long' })}, ${formatDateTime(date)}`;

const count = (amount: number, unit: string) => `${amount} ${unit}${amount === 1 ? '' : 's'}`;

/**
 * Days and hours: "1 day, 5 hours". The hours are left out when there isn't a full one,
 * so right after a pickup it says "3 days".
 */
export function formatTimeLeft(dueAt: Date, now: Date): string {
  const hours = Math.floor((dueAt.getTime() - now.getTime()) / (60 * 60 * 1000));
  if (hours < 1) return 'Less than 1 hour';
  const days = Math.floor(hours / 24);
  const rest = hours % 24;
  return [days > 0 && count(days, 'day'), rest > 0 && count(rest, 'hour')].filter(Boolean).join(', ');
}

/** 1st, 2nd, 3rd, 4th, 11th, 21st */
export function ordinal(place: number): string {
  const lastTwo = place % 100;
  const suffix = lastTwo >= 11 && lastTwo <= 13 ? 'th' : (['th', 'st', 'nd', 'rd'][place % 10] ?? 'th');
  return `${place}${suffix}`;
}

/** The time on a notification: Now, 3h, 2d, then the date. */
export function formatSince(at: Date, now: Date): string {
  const minutes = Math.floor((now.getTime() - at.getTime()) / 60000);
  if (minutes < 1) return 'Now';
  if (minutes < 60) return `${minutes}m`;
  if (minutes < 24 * 60) return `${Math.floor(minutes / 60)}h`;
  const days = Math.floor(minutes / (24 * 60));
  if (days < 7) return `${days}d`;
  return at.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}
