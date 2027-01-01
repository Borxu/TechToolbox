/**
 * Everything that can happen, as functions from one state to the next.
 *
 * Borrower actions come from the screens. Cage actions come from the demo controls for now,
 * and later from the Cage Monitor's own screens.
 */
import { addDays } from '../domain/cage';
import { formatDateTime, formatDateTimeWithDay } from '../domain/format';
import {
  dueDate,
  extensionBlock,
  extensionsUsed,
  lateFee,
  maxExtensions,
  newRequest,
  pickUpDeadline,
  reminderHours,
  requestBlock,
  waitAfterExtensionsDays,
} from '../domain/rules';
import type { AppState, Item, Loan, Notification, ProblemReport, Request } from '../domain/types';

const nextId = (prefix: string) => `${prefix}-${crypto.randomUUID()}`;

function find<T extends { id: string }>(list: T[], id: string): T {
  const found = list.find((entry) => entry.id === id);
  if (!found) throw new Error(`Nothing found for ${id}`);
  return found;
}

const replace = <T extends { id: string }>(list: T[], next: T) => list.map((entry) => (entry.id === next.id ? next : entry));
const without = <T extends { id: string }>(list: T[], id: string) => list.filter((entry) => entry.id !== id);

const notify = (state: AppState, notification: Omit<Notification, 'id' | 'at' | 'read'>): AppState => ({
  ...state,
  notifications: [{ ...notification, id: nextId('notification'), at: state.now, read: false }, ...state.notifications],
});

/** The message stays, but its link goes once the borrower can't do anything with it any more. */
const removeLinks = (state: AppState, matches: (notification: Notification) => boolean): AppState => ({
  ...state,
  notifications: state.notifications.map((entry) => (matches(entry) ? { ...entry, link: undefined } : entry)),
});

const removeRequestLinks = (state: AppState, requestId: string) =>
  removeLinks(state, ({ link }) => !!link && 'requestId' in link.to && link.to.requestId === requestId);

const removeLoanLinks = (state: AppState, loanId: string) =>
  removeLinks(state, ({ link }) => !!link && 'loanId' in link.to && link.to.loanId === loanId);

/** The borrower lets go of an item: it goes to the next person in the queue, or back to available. */
const release = (item: Item): Item =>
  item.othersInQueue > 0
    ? { ...item, availability: 'on-hold', othersInQueue: item.othersInQueue - 1 }
    : { ...item, availability: 'available' };

/* ---------- Borrower ---------- */

export const acceptRules = (state: AppState): AppState =>
  notify(
    { ...state, acceptedRulesAt: state.now },
    {
      kind: 'rules-accepted',
      title: 'Rules accepted',
      message: 'You accepted the rules and agreement.',
      link: { label: 'Read the rules and penalties', to: { screen: 'rules' } },
    },
  );

export function requestItem(state: AppState, itemId: string): AppState {
  const item = find(state.items, itemId);
  if (requestBlock(state, item)) return state;
  return { ...state, requests: [...state.requests, newRequest(item, nextId('request'), new Date(state.now))] };
}

/** Cancels a request, or a pickup that is already set aside. Never a penalty. */
export function cancelRequest(state: AppState, requestId: string): AppState {
  const request = find(state.requests, requestId);
  const item = find(state.items, request.itemId);
  const heldForMe = request.state !== 'queued';
  return removeRequestLinks(
    {
      ...state,
      requests: without(state.requests, requestId),
      items: heldForMe ? replace(state.items, release(item)) : state.items,
    },
    requestId,
  );
}

export function confirmPickup(state: AppState, requestId: string): AppState {
  const request = find(state.requests, requestId);
  if (!request.checkedOff) return state;
  const loan: Loan = {
    id: nextId('loan'),
    itemId: request.itemId,
    pickedUpAt: state.now,
    dueAt: dueDate(new Date(state.now)).toISOString(),
    extensionsUsed: 0,
  };
  return removeRequestLinks(
    { ...state, requests: without(state.requests, requestId), loans: [...state.loans, loan] },
    requestId,
  );
}

export function extendLoan(state: AppState, loanId: string): AppState {
  const loan = find(state.loans, loanId);
  if (extensionBlock(state, loan)) return state;
  const extended = {
    ...loan,
    dueAt: dueDate(new Date(loan.dueAt)).toISOString(),
    extensionsUsed: loan.extensionsUsed + 1,
  };
  return { ...state, loans: replace(state.loans, extended) };
}

/** Sends a report, or changes the one that was already sent. */
export function reportProblem(state: AppState, loanId: string, report: ProblemReport): AppState {
  const loan = find(state.loans, loanId);
  const dates = loan.report
    ? { reportedAt: loan.report.reportedAt, updatedAt: state.now }
    : { reportedAt: state.now };
  return { ...state, loans: replace(state.loans, { ...loan, report: { ...report, ...dates } }) };
}

export const readNotification = (state: AppState, id: string): AppState => ({
  ...state,
  notifications: state.notifications.map((entry) => (entry.id === id ? { ...entry, read: true } : entry)),
});

export const readAllNotifications = (state: AppState): AppState => ({
  ...state,
  notifications: state.notifications.map((entry) => ({ ...entry, read: true })),
});

/* ---------- The cage ---------- */

function makeReady(state: AppState, request: Request, yourTurn: boolean): AppState {
  const item = find(state.items, request.itemId);
  const pickUpBy = pickUpDeadline(new Date(state.now));
  return notify(
    {
      ...state,
      requests: replace(state.requests, { ...request, state: 'ready', place: undefined, pickUpBy: pickUpBy.toISOString() }),
    },
    {
      kind: yourTurn ? 'your-turn' : 'ready-for-pickup',
      title: yourTurn ? "It's your turn" : 'Ready for pickup',
      message: `${item.name} is approved and ready. Pick it up by ${formatDateTimeWithDay(pickUpBy)}.`,
      strong: formatDateTimeWithDay(pickUpBy),
      link: { label: 'See pickup details', to: { screen: 'ready-loan', requestId: request.id } },
    },
  );
}

export function approveRequest(state: AppState, requestId: string): AppState {
  const request = find(state.requests, requestId);
  return request.state === 'waiting' ? makeReady(state, request, false) : state;
}

export function declineRequest(state: AppState, requestId: string, reason: string): AppState {
  const request = find(state.requests, requestId);
  const item = find(state.items, request.itemId);
  return notify(
    { ...state, requests: without(state.requests, requestId) },
    { kind: 'not-approved', title: 'Request not approved', message: `${item.name}: ${reason}.` },
  );
}

/** Everyone ahead in the queue is done, and the item is set aside for the borrower. */
export function giveTurn(state: AppState, requestId: string): AppState {
  const request = find(state.requests, requestId);
  if (request.state !== 'queued') return state;
  const item = { ...find(state.items, request.itemId), othersInQueue: 0 };
  return makeReady({ ...state, items: replace(state.items, item) }, request, true);
}

export function checkOffItems(state: AppState, requestId: string): AppState {
  const request = find(state.requests, requestId);
  if (request.state !== 'ready' || request.checkedOff) return state;
  const item = find(state.items, request.itemId);
  return notify(
    { ...state, requests: replace(state.requests, { ...request, checkedOff: true }) },
    {
      kind: 'confirm-pickup',
      title: 'Confirm your pickup',
      message: `The Cage Monitor has checked off ${item.name}.`,
      link: { label: 'Review and confirm', to: { screen: 'confirm-pickup', requestId } },
    },
  );
}

/** Someone else asks for an item the borrower has on loan. */
export function joinQueue(state: AppState, itemId: string): AppState {
  const item = find(state.items, itemId);
  return { ...state, items: replace(state.items, { ...item, othersInQueue: item.othersInQueue + 1 }) };
}

/** The item is back at the cage. Staff say what is wrong with it, if anything is. */
export function returnLoan(state: AppState, loanId: string, issue?: string): AppState {
  const loan = find(state.loans, loanId);
  const item = find(state.items, loan.itemId);
  const now = new Date(state.now);
  const found = issue ?? loan.report?.description;
  const usedBoth = extensionsUsed(state, item.modelId) >= maxExtensions;
  const needsRepair = loan.report?.cannotBeUsed || !!issue;

  const returned: AppState = {
    ...state,
    loans: without(state.loans, loanId),
    // A repair clears the whole queue.
    items: replace(state.items, needsRepair ? { ...item, availability: 'out-for-repair', othersInQueue: 0 } : release(item)),
    feesOwed: state.feesOwed + lateFee(new Date(loan.dueAt), now),
    waitingPeriods: usedBoth
      ? [
          ...state.waitingPeriods.filter((period) => period.modelId !== item.modelId),
          { modelId: item.modelId, until: addDays(now, waitAfterExtensionsDays).toISOString() },
        ]
      : state.waitingPeriods,
  };

  return notify(
    removeLoanLinks(returned, loanId),
    found
      ? {
          kind: 'return-issue',
          title: 'Issue with returned items',
          message: issue ? `${item.name}: ${issue}` : `${item.name} was returned with the problem you reported: ${found}`,
        }
      : {
          kind: 'return-complete',
          title: 'Return complete',
          message: `${item.name} was returned, complete and in good condition.`,
        },
  );
}

export const payFees = (state: AppState): AppState => ({ ...state, feesOwed: 0 });

/** Time passes: missed pickups are let go, and a reminder goes out 24 hours before a due date. */
export function moveTimeTo(state: AppState, to: Date): AppState {
  const from = new Date(state.now);
  let next: AppState = { ...state, now: to.toISOString() };

  for (const request of state.requests) {
    if (request.pickUpBy && new Date(request.pickUpBy) < to) next = cancelRequest(next, request.id);
  }

  for (const loan of state.loans) {
    const due = new Date(loan.dueAt);
    const reminder = new Date(due.getTime() - reminderHours * 60 * 60 * 1000);
    if (from < reminder && reminder <= to && to < due) {
      next = notify(next, {
        kind: 'due-reminder',
        title: 'Due-date reminder',
        message: `${find(state.items, loan.itemId).name} is due ${formatDateTime(due)}.`,
        strong: formatDateTime(due),
        link: { label: 'See my loan', to: { screen: 'active-loan', loanId: loan.id } },
      });
    }
  }
  return next;
}
