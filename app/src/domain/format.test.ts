import { describe, expect, it } from 'vitest';
import { formatDateTime, formatDateTimeWithDay, formatSince, formatTimeLeft, ordinal } from './format';

const at = (text: string) => new Date(text);

describe('Dates', () => {
  it('have the year', () => {
    expect(formatDateTime(at('2026-12-21T14:30'))).toBe('Dec 21, 2026, 2:30 pm');
  });
  it('have the day of the week in notifications', () => {
    expect(formatDateTimeWithDay(at('2026-12-18T17:00'))).toBe('Friday, Dec 18, 2026, 5:00 pm');
  });
});

describe('Time left', () => {
  const now = at('2026-12-23T09:30');
  it('has days and hours', () => {
    expect(formatTimeLeft(at('2026-12-24T14:30'), now)).toBe('1 day, 5 hours');
  });
  it('leaves the hours out when there is no full one', () => {
    expect(formatTimeLeft(at('2027-01-04T10:00'), now)).toBe('12 days');
  });
  it('only has hours on the last day', () => {
    expect(formatTimeLeft(at('2026-12-23T12:30'), now)).toBe('3 hours');
  });
});

describe('Places in the queue', () => {
  it('are written as 1st, 2nd, 3rd', () => {
    expect([1, 2, 3, 4, 11, 12, 21].map(ordinal)).toEqual(['1st', '2nd', '3rd', '4th', '11th', '12th', '21st']);
  });
});

describe('The time on a notification', () => {
  it('goes from Now to hours, days and the date', () => {
    const now = at('2026-12-18T14:30');
    expect(formatSince(now, now)).toBe('Now');
    expect(formatSince(at('2026-12-17T16:30'), now)).toBe('22h');
    expect(formatSince(at('2026-12-17T14:30'), now)).toBe('1d');
    expect(formatSince(at('2026-12-01T14:30'), now)).toBe('Dec 1');
  });
});
