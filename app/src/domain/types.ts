/** Dates are kept as ISO strings, so the same data can later come from a server. */
export type IsoDate = string;

export const categories = [
  'Cameras',
  'Lenses',
  'Gimbals',
  'Tripods',
  'Microphones',
  'Headphones',
  'Recorders',
  'iPads',
  'Mice',
  'Other',
] as const;
export type Category = (typeof categories)[number];

/** What is going on with the item at the cage, apart from this borrower. */
export type Availability = 'available' | 'on-hold' | 'on-loan' | 'out-for-repair';

export interface Item {
  id: string;
  /** Identical items share a model, and with it the extension limit and the one-week wait. */
  modelId: string;
  name: string;
  /** A kit has parts instead of a category. */
  kind: 'single' | 'kit';
  category?: Category;
  description: string;
  included: string[];
  specialNotes: string;
  availability: Availability;
  /** Other people waiting for this item. */
  othersInQueue: number;
}

export interface Request {
  id: string;
  itemId: string;
  requestedAt: IsoDate;
  /** waiting: the cage has to approve it. queued: others are first. ready: it can be picked up. */
  state: 'waiting' | 'queued' | 'ready';
  /** Only when queued. 1 is next. */
  place?: number;
  /** Only when ready. */
  pickUpBy?: IsoDate;
  /** The Cage Monitor has checked off the items, and the borrower still has to confirm. */
  checkedOff?: boolean;
}

export const problems = [
  'Not working as expected',
  'Damaged',
  'Missing parts',
  'Other',
] as const;
export type Problem = (typeof problems)[number];

export interface ProblemReport {
  /** Kits only: which of their items have the problem. */
  parts: string[];
  problem: Problem;
  description: string;
  cannotBeUsed: boolean;
}

export interface Loan {
  id: string;
  itemId: string;
  pickedUpAt: IsoDate;
  dueAt: IsoDate;
  extensionsUsed: number;
  report?: ProblemReport & { reportedAt: IsoDate; updatedAt?: IsoDate };
}

export type Destination =
  | { screen: 'ready-loan'; requestId: string }
  | { screen: 'confirm-pickup'; requestId: string }
  | { screen: 'active-loan'; loanId: string }
  | { screen: 'rules' };

export type NotificationKind =
  | 'ready-for-pickup'
  | 'your-turn'
  | 'confirm-pickup'
  | 'due-reminder'
  | 'not-approved'
  | 'rules-accepted'
  | 'return-complete'
  | 'return-issue';

export interface Notification {
  id: string;
  kind: NotificationKind;
  title: string;
  message: string;
  /** The part of the message in bold, usually a date. */
  strong?: string;
  at: IsoDate;
  read: boolean;
  /** Taken out once the borrower can no longer do anything with it. */
  link?: { label: string; to: Destination };
}

export interface WaitingPeriod {
  modelId: string;
  until: IsoDate;
}

export interface AppState {
  /** The demo has its own clock, so visitors can skip ahead. */
  now: IsoDate;
  acceptedRulesAt?: IsoDate;
  items: Item[];
  requests: Request[];
  loans: Loan[];
  notifications: Notification[];
  waitingPeriods: WaitingPeriod[];
  /** Late fees that still have to be paid at the cage, in dollars. */
  feesOwed: number;
}
