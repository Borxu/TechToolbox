/**
 * The one door to the data. Screens only ever use this.
 *
 * Version 1 keeps everything in the browser. A server and a database can replace
 * createBrowserApi later, and the screens stay as they are.
 */
import type { AppState, ProblemReport } from '../domain/types';
import * as actions from './actions';
import { firstState } from './seed';

export interface ToolboxApi {
  getState(): AppState;
  /** Calls back after every change. Returns a function that stops it. */
  subscribe(listener: () => void): () => void;

  borrower: {
    acceptRules(): Promise<void>;
    requestItem(itemId: string): Promise<void>;
    cancelRequest(requestId: string): Promise<void>;
    confirmPickup(requestId: string): Promise<void>;
    extendLoan(loanId: string): Promise<void>;
    reportProblem(loanId: string, report: ProblemReport): Promise<void>;
    readNotification(id: string): Promise<void>;
    readAllNotifications(): Promise<void>;
  };

  /** What the cage does. The demo controls play this part until the Cage Monitor has their own screens. */
  cage: {
    approveRequest(requestId: string): Promise<void>;
    declineRequest(requestId: string, reason: string): Promise<void>;
    giveTurn(requestId: string): Promise<void>;
    checkOffItems(requestId: string): Promise<void>;
    joinQueue(itemId: string): Promise<void>;
    returnLoan(loanId: string, issue?: string): Promise<void>;
    payFees(): Promise<void>;
    moveTimeTo(to: Date): Promise<void>;
  };

  startOver(): Promise<void>;
}

const storageKey = 'techtoolbox';

/** Kept until the tab closes, so a refresh doesn't lose anything and every visit starts fresh. */
function load(): AppState | undefined {
  try {
    const saved = sessionStorage.getItem(storageKey);
    return saved ? (JSON.parse(saved) as AppState) : undefined;
  } catch {
    return undefined;
  }
}

function save(state: AppState) {
  try {
    sessionStorage.setItem(storageKey, JSON.stringify(state));
  } catch {
    // Without storage the app still works. It just starts over after a refresh.
  }
}

export function createBrowserApi(today = new Date()): ToolboxApi {
  let state = load() ?? firstState(today);
  const listeners = new Set<() => void>();

  const set = (next: AppState) => {
    state = next;
    save(state);
    listeners.forEach((listener) => listener());
  };

  const action =
    <Args extends unknown[]>(change: (state: AppState, ...args: Args) => AppState) =>
    async (...args: Args) =>
      set(change(state, ...args));

  return {
    getState: () => state,
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    borrower: {
      acceptRules: action(actions.acceptRules),
      requestItem: action(actions.requestItem),
      cancelRequest: action(actions.cancelRequest),
      confirmPickup: action(actions.confirmPickup),
      extendLoan: action(actions.extendLoan),
      reportProblem: action(actions.reportProblem),
      readNotification: action(actions.readNotification),
      readAllNotifications: action(actions.readAllNotifications),
    },
    cage: {
      approveRequest: action(actions.approveRequest),
      declineRequest: action(actions.declineRequest),
      giveTurn: action(actions.giveTurn),
      checkOffItems: action(actions.checkOffItems),
      joinQueue: action(actions.joinQueue),
      returnLoan: action(actions.returnLoan),
      payFees: action(actions.payFees),
      moveTimeTo: action(actions.moveTimeTo),
    },
    startOver: async () => set(firstState(new Date())),
  };
}
