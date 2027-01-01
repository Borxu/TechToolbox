import { describe, expect, it } from 'vitest';
import { firstState } from '../data/seed';
import {
  dueDate,
  extensionBlock,
  isAccountOnHold,
  isDueSoon,
  lateFee,
  newRequest,
  pickUpDeadline,
  requestBlock,
} from './rules';
import type { AppState, Loan } from './types';

const at = (text: string) => new Date(text);
const start = (now: string): AppState => ({ ...firstState(at(now)), now: at(now).toISOString() });
const loan = (dueAt: string, more: Partial<Loan> = {}): Loan => ({
  id: 'loan',
  itemId: 'canon-c100',
  pickedUpAt: at('2026-12-18T14:30').toISOString(),
  dueAt: at(dueAt).toISOString(),
  extensionsUsed: 0,
  ...more,
});

describe('Picking up your item', () => {
  it('is possible until the end of the next day the cage is open', () => {
    expect(pickUpDeadline(at('2026-12-17T12:00'))).toEqual(at('2026-12-18T17:00'));
  });
  it('skips the weekend', () => {
    expect(pickUpDeadline(at('2026-12-18T12:00'))).toEqual(at('2026-12-21T17:00'));
  });
});

describe('Loan length', () => {
  it('is 72 hours, to the minute', () => {
    expect(dueDate(at('2026-12-18T14:30'))).toEqual(at('2026-12-21T14:30'));
  });
  it('moves past a holiday on a Monday', () => {
    // 72 hours from Friday, May 21, is Victoria Day
    expect(dueDate(at('2027-05-21T10:00'))).toEqual(at('2027-05-25T10:00'));
  });
  it('moves to the same time on the next open day when the cage is closed', () => {
    // 72 hours from Dec 22 is Christmas Day, in the winter break
    expect(dueDate(at('2026-12-22T10:00'))).toEqual(at('2027-01-04T10:00'));
  });
});

describe('Late returns', () => {
  const due = at('2027-01-18T10:00');
  it('has no fee when the item is back on time', () => {
    expect(lateFee(due, due)).toBe(0);
  });
  it('counts one minute as a late day', () => {
    expect(lateFee(due, at('2027-01-18T10:01'))).toBe(5);
  });
  it('costs the same for one hour', () => {
    expect(lateFee(due, at('2027-01-18T11:00'))).toBe(5);
  });
  it("doesn't count days when the cage is closed", () => {
    // Due on a Friday and back on Monday: Friday and Monday count, the weekend doesn't
    expect(lateFee(at('2027-01-22T10:00'), at('2027-01-25T11:00'))).toBe(10);
  });
  it("doesn't count statutory holidays", () => {
    // Due on the Thursday before Good Friday and back on Monday: Thursday and Monday count
    expect(lateFee(at('2027-03-25T10:00'), at('2027-03-29T11:00'))).toBe(10);
  });
  it('stops at $50', () => {
    expect(lateFee(due, at('2027-03-31T10:00'))).toBe(50);
  });
  it('puts the account on hold until the item is back and the fee is paid', () => {
    const state = start('2027-01-18T10:01');
    expect(isAccountOnHold({ ...state, loans: [loan('2027-01-18T10:00')] })).toBe(true);
    expect(isAccountOnHold({ ...state, feesOwed: 5 })).toBe(true);
    expect(isAccountOnHold(state)).toBe(false);
  });
});

describe('Time left', () => {
  it('turns red with less than 24 hours left', () => {
    const due = at('2026-12-21T14:30');
    expect(isDueSoon(due, at('2026-12-20T14:30'))).toBe(false);
    expect(isDueSoon(due, at('2026-12-20T14:31'))).toBe(true);
  });
});

describe('Extensions', () => {
  const state = start('2026-12-21T11:30');
  const withLoan = (entry: Loan, queue = 0): AppState => ({
    ...state,
    loans: [entry],
    items: state.items.map((item) => (item.id === entry.itemId ? { ...item, othersInQueue: queue } : item)),
  });

  it('are possible before the due date', () => {
    const entry = loan('2026-12-21T14:30');
    expect(extensionBlock(withLoan(entry), entry)).toBeUndefined();
  });
  it('are not possible while someone is waiting', () => {
    const entry = loan('2026-12-21T14:30');
    expect(extensionBlock(withLoan(entry, 1), entry)).toBe('someone-waiting');
  });
  it('are not possible once the loan is overdue', () => {
    const entry = loan('2026-12-21T11:00');
    expect(extensionBlock(withLoan(entry), entry)).toBe('overdue');
  });
  it('are not possible after reporting that the item can’t be used', () => {
    const entry = loan('2026-12-21T14:30', {
      report: {
        parts: [],
        problem: 'Damaged',
        description: 'The screen is cracked.',
        cannotBeUsed: true,
        reportedAt: state.now,
      },
    });
    expect(extensionBlock(withLoan(entry), entry)).toBe('reported');
  });
  it('are shared between identical items', () => {
    const twin = { ...state.items[0]!, id: 'canon-c100-b' };
    const used = loan('2026-12-24T14:30', { id: 'first', extensionsUsed: 2 });
    const fresh = loan('2026-12-24T14:30', { id: 'second', itemId: twin.id });
    const both = { ...state, items: [...state.items, twin], loans: [used, fresh] };
    expect(extensionBlock(both, fresh)).toBe('both-used');
  });
});

describe('Requesting', () => {
  const state = start('2027-01-26T11:00');
  const item = (id: string) => state.items.find((entry) => entry.id === id)!;

  it('puts an available item in line for approval', () => {
    expect(newRequest(item('canon-c100'), 'r', new Date(state.now)).state).toBe('waiting');
  });
  it('joins the end of the queue for an item that is out', () => {
    expect(newRequest(item('manfrotto-055'), 'r', new Date(state.now))).toMatchObject({ state: 'queued', place: 2 });
  });
  it('is not possible for an item that is out for repair', () => {
    expect(requestBlock(state, item('ronin-s'))).toEqual({ reason: 'out-for-repair' });
  });
  it('is not possible while the account is on hold', () => {
    expect(requestBlock({ ...state, feesOwed: 5 }, item('canon-c100'))).toEqual({ reason: 'account-on-hold' });
  });
  it('is not possible in the week after two extensions', () => {
    const until = at('2027-02-01T11:00');
    const waiting = { ...state, waitingPeriods: [{ modelId: 'canon-c100', until: until.toISOString() }] };
    expect(requestBlock(waiting, item('canon-c100'))).toEqual({ reason: 'waiting-period', until });
  });
});
