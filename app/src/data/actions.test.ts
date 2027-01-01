import { describe, expect, it } from 'vitest';
import { isAccountOnHold } from '../domain/rules';
import type { AppState } from '../domain/types';
import * as actions from './actions';
import { firstState } from './seed';

const at = (text: string) => new Date(text);

/** Requests Canon C100 and picks it up on Dec 18, 2026, at 2:30 pm, like Tasks 1 and 2 of the prototype. */
function pickedUp(): AppState {
  let state = firstState(at('2026-12-17T12:30'));
  state = actions.requestItem(state, 'canon-c100');
  const { id } = state.requests[0]!;
  state = actions.approveRequest(state, id);
  state = actions.moveTimeTo(state, at('2026-12-18T14:30'));
  state = actions.checkOffItems(state, id);
  return actions.confirmPickup(state, id);
}

describe('Borrowing an item', () => {
  it('goes from a request to a loan', () => {
    const state = pickedUp();
    expect(state.requests).toHaveLength(0);
    expect(state.loans[0]).toMatchObject({ itemId: 'canon-c100', dueAt: at('2026-12-21T14:30').toISOString() });
  });

  it('tells the borrower when to pick it up', () => {
    let state = actions.requestItem(firstState(at('2026-12-17T12:30')), 'canon-c100');
    state = actions.approveRequest(state, state.requests[0]!.id);
    expect(state.notifications[0]).toMatchObject({
      title: 'Ready for pickup',
      message: 'Canon C100 is approved and ready. Pick it up by Friday, Dec 18, 2026, 5:00 pm.',
    });
  });

  it("can't be confirmed before the Cage Monitor has checked off the items", () => {
    let state = actions.requestItem(firstState(at('2026-12-17T12:30')), 'canon-c100');
    state = actions.approveRequest(state, state.requests[0]!.id);
    expect(actions.confirmPickup(state, state.requests[0]!.id)).toBe(state);
  });

  it('is let go when the pickup is missed', () => {
    let state = actions.requestItem(firstState(at('2026-12-17T12:30')), 'canon-c100');
    state = actions.approveRequest(state, state.requests[0]!.id);
    state = actions.moveTimeTo(state, at('2026-12-18T17:01'));
    expect(state.requests).toHaveLength(0);
    expect(state.notifications[0]!.link).toBeUndefined();
  });
});

describe('Time passing', () => {
  it('sends one reminder, 24 hours before the due date', () => {
    let state = actions.moveTimeTo(pickedUp(), at('2026-12-20T14:30'));
    state = actions.moveTimeTo(state, at('2026-12-21T09:00'));
    expect(state.notifications.filter((entry) => entry.kind === 'due-reminder')).toHaveLength(1);
  });

  it('puts the account on hold, until the fee is paid', () => {
    let state = actions.moveTimeTo(pickedUp(), at('2026-12-21T15:30'));
    expect(isAccountOnHold(state)).toBe(true);
    state = actions.returnLoan(state, state.loans[0]!.id);
    expect(state.feesOwed).toBe(5);
    expect(isAccountOnHold(state)).toBe(true);
    expect(isAccountOnHold(actions.payFees(state))).toBe(false);
  });
});

describe('Extending', () => {
  it('works twice, then starts the one-week wait', () => {
    let state = pickedUp();
    const { id } = state.loans[0]!;
    state = actions.extendLoan(actions.extendLoan(state, id), id);
    expect(state.loans[0]!.extensionsUsed).toBe(2);
    expect(actions.extendLoan(state, id)).toBe(state);

    state = actions.returnLoan(state, id);
    expect(state.waitingPeriods).toHaveLength(1);
    expect(actions.requestItem(state, 'canon-c100')).toBe(state);
  });
});

describe('Returning', () => {
  it('repeats the problem the borrower reported, and sends the item for repair', () => {
    let state = pickedUp();
    const { id } = state.loans[0]!;
    state = actions.reportProblem(state, id, {
      parts: [],
      problem: 'Not working as expected',
      description: 'The screen turns off.',
      cannotBeUsed: true,
    });
    state = actions.returnLoan(state, id);
    expect(state.notifications[0]!.message).toBe(
      'Canon C100 was returned with the problem you reported: The screen turns off.',
    );
    expect(state.items.find((item) => item.id === 'canon-c100')!.availability).toBe('out-for-repair');
  });
});

describe('Cancelling', () => {
  it('has no penalty, and the item is available again', () => {
    let state = actions.requestItem(firstState(at('2026-12-17T12:30')), 'canon-c100');
    state = actions.cancelRequest(state, state.requests[0]!.id);
    expect(state.requests).toHaveLength(0);
    expect(isAccountOnHold(state)).toBe(false);
    expect(state.items[0]!.availability).toBe('available');
  });
});
