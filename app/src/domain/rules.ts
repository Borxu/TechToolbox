/**
 * The lending rules, as borrowers read them on Rules and penalties.
 * No screens and no storage here, so every rule can be tested on its own.
 */
import { addDays, closingHour, isCageDay, moveToCageDay } from './cage';
import type { AppState, Item, Loan, Request } from './types';

export const loanDays = 3; // 72 hours
export const maxExtensions = 2;
export const waitAfterExtensionsDays = 7;
export const lateFeePerDay = 5;
export const maxLateFee = 50;
export const reminderHours = 24;

const hour = 60 * 60 * 1000;

/** Until the end of the next day the cage is open. */
export function pickUpDeadline(approvedAt: Date): Date {
  const deadline = moveToCageDay(addDays(approvedAt, 1));
  deadline.setHours(closingHour, 0, 0, 0);
  return deadline;
}

/** 72 hours later, to the minute. If the cage is closed that day, the same time on the next open day. */
export function dueDate(from: Date): Date {
  return moveToCageDay(addDays(from, loanDays));
}

export function isOverdue(loan: Loan, now: Date): boolean {
  return now > new Date(loan.dueAt);
}

/** One minute late is already one late day. Days when the cage is closed don't count. */
export function lateDays(dueAt: Date, now: Date): number {
  let days = 0;
  for (let start = dueAt; start < now; start = addDays(start, 1)) {
    if (isCageDay(start)) days += 1;
  }
  return days;
}

export function lateFee(dueAt: Date, now: Date): number {
  return Math.min(lateDays(dueAt, now) * lateFeePerDay, maxLateFee);
}

/** The time left turns red at the same moment the reminder goes out. */
export function isDueSoon(dueAt: Date, now: Date): boolean {
  return dueAt.getTime() - now.getTime() < reminderHours * hour;
}

const itemOf = (state: AppState, id: string): Item => {
  const item = state.items.find((candidate) => candidate.id === id);
  if (!item) throw new Error(`There is no item ${id}`);
  return item;
};

/** Identical items share one limit, so switching to another one doesn't give more extensions. */
export function extensionsUsed(state: AppState, modelId: string): number {
  return state.loans
    .filter((loan) => itemOf(state, loan.itemId).modelId === modelId)
    .reduce((total, loan) => total + loan.extensionsUsed, 0);
}

export type ExtensionBlock = 'reported' | 'overdue' | 'someone-waiting' | 'both-used';

/** Why a loan can't be extended, or undefined when it can. */
export function extensionBlock(state: AppState, loan: Loan): ExtensionBlock | undefined {
  const item = itemOf(state, loan.itemId);
  if (loan.report?.cannotBeUsed) return 'reported';
  if (isOverdue(loan, new Date(state.now))) return 'overdue';
  if (item.othersInQueue > 0) return 'someone-waiting';
  if (extensionsUsed(state, item.modelId) >= maxExtensions) return 'both-used';
  return undefined;
}

/** On hold while an item is late, and until the late fee is paid. */
export function isAccountOnHold(state: AppState): boolean {
  const now = new Date(state.now);
  return state.feesOwed > 0 || state.loans.some((loan) => isOverdue(loan, now));
}

export type RequestBlock =
  | { reason: 'out-for-repair' }
  | { reason: 'account-on-hold' }
  | { reason: 'waiting-period'; until: Date }
  | { reason: 'already-yours' };

/** Why an item can't be requested, or undefined when it can. */
export function requestBlock(state: AppState, item: Item): RequestBlock | undefined {
  const mine =
    state.requests.some((request) => request.itemId === item.id) || state.loans.some((loan) => loan.itemId === item.id);
  if (mine) return { reason: 'already-yours' };
  if (item.availability === 'out-for-repair') return { reason: 'out-for-repair' };
  if (isAccountOnHold(state)) return { reason: 'account-on-hold' };
  const wait = state.waitingPeriods.find(
    (period) => period.modelId === item.modelId && new Date(period.until) > new Date(state.now),
  );
  if (wait) return { reason: 'waiting-period', until: new Date(wait.until) };
  return undefined;
}

/** An available item has to be approved. Anything else means joining the end of the queue. */
export function newRequest(item: Item, id: string, now: Date): Request {
  const request = { id, itemId: item.id, requestedAt: now.toISOString() };
  return item.availability === 'available'
    ? { ...request, state: 'waiting' }
    : { ...request, state: 'queued', place: item.othersInQueue + 1 };
}
