/** The list on Home: one badge for each item, the order, the filters and the search. */
import { ordinal } from './format';
import { isOverdue } from './rules';
import type { AppState, Category, Item } from './types';

export type Tone = 'neutral' | 'success' | 'danger';
export interface Badge {
  label: string;
  tone: Tone;
}

/** The order on Home. Items in the same group go from A to Z. */
const groups = ['overdue', 'ready', 'active', 'waiting', 'queued', 'available', 'out', 'repair'] as const;
type Group = (typeof groups)[number];

function describe(state: AppState, item: Item): { group: Group; badge: Badge } {
  const loan = state.loans.find((candidate) => candidate.itemId === item.id);
  if (loan) {
    return isOverdue(loan, new Date(state.now))
      ? { group: 'overdue', badge: { label: 'Overdue', tone: 'danger' } }
      : { group: 'active', badge: { label: 'Active', tone: 'neutral' } };
  }

  const request = state.requests.find((candidate) => candidate.itemId === item.id);
  if (request?.state === 'ready') return { group: 'ready', badge: { label: 'Ready', tone: 'success' } };
  if (request?.state === 'waiting')
    return { group: 'waiting', badge: { label: 'Waiting for approval', tone: 'neutral' } };
  if (request?.state === 'queued')
    return { group: 'queued', badge: { label: `You're ${ordinal(request.place ?? 1)} in queue`, tone: 'neutral' } };

  if (item.availability === 'out-for-repair')
    return { group: 'repair', badge: { label: 'Out for repair', tone: 'neutral' } };
  if (item.availability === 'available')
    return { group: 'available', badge: { label: 'Available', tone: 'success' } };
  if (item.othersInQueue > 0)
    return { group: 'out', badge: { label: `${item.othersInQueue} in queue`, tone: 'neutral' } };
  return {
    group: 'out',
    badge: { label: item.availability === 'on-hold' ? 'On hold' : 'On loan', tone: 'neutral' },
  };
}

export const badgeFor = (state: AppState, item: Item): Badge => describe(state, item).badge;

export function sortItems(state: AppState, items: Item[]): Item[] {
  const rank = (item: Item) => groups.indexOf(describe(state, item).group);
  return [...items].sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name));
}

export interface Filters {
  categories: Category[];
  kinds: Item['kind'][];
}

export const noFilters: Filters = { categories: [], kinds: [] };

export const hasFilters = (filters: Filters) => filters.categories.length + filters.kinds.length > 0;

export function findItems(items: Item[], filters: Filters, search = ''): Item[] {
  const words = search.trim().toLowerCase();
  return items.filter(
    (item) =>
      (filters.categories.length === 0 || (item.category && filters.categories.includes(item.category))) &&
      (filters.kinds.length === 0 || filters.kinds.includes(item.kind)) &&
      `${item.name} ${item.category ?? 'Kit'}`.toLowerCase().includes(words),
  );
}

/** The line under the name: the category, or "Kit · 4 parts". */
export const detailOf = (item: Item) =>
  item.kind === 'kit' ? `Kit · ${item.included.length} parts` : (item.category ?? 'Other');
