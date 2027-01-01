import { describe, expect, it } from 'vitest';
import { closures, isCageDay } from './cage';

describe('The equipment cage', () => {
  it.each([
    ['Family Day', '2027-02-15'],
    ['Good Friday', '2027-03-26'],
    ['Victoria Day', '2027-05-24'],
    ['Canada Day', '2027-07-01'],
    ['the Civic Holiday', '2027-08-02'],
    ['Labour Day', '2027-09-06'],
    ['Thanksgiving Day', '2027-10-11'],
  ])('is closed on %s', (_holiday, day) => {
    expect(isCageDay(new Date(`${day}T10:00`))).toBe(false);
  });

  it('says the right day of the week for each closure', () => {
    for (const { from, label } of closures) {
      const weekday = label.match(/^(\w+day),/)?.[1];
      if (weekday) expect(new Date(`${from}T10:00`).toLocaleDateString('en-CA', { weekday: 'long' })).toBe(weekday);
    }
  });
});
