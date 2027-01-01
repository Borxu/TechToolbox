import { describe, expect, it } from 'vitest';
import { firstState } from '../data/seed';
import { badgeFor, findItems, noFilters, sortItems } from './catalogue';
import type { AppState } from './types';

const now = new Date('2026-12-17T10:00');
const state = firstState(now);
const names = (current: AppState) => sortItems(current, current.items).map((item) => item.name);

describe('The list on Home', () => {
  it('shows what is available first, and what is out for repair last', () => {
    expect(names(state)).toEqual([
      'Canon C100',
      'Podcast kit',
      'Manfrotto 055 Tripod',
      'Wireless GO II RODE Mic',
      'ZOOM Handy Portable Digital Audio Recorder',
      'Canon R5',
      'DJI Ronin-S Gimbal',
    ]);
  });

  it('puts an overdue item above everything else', () => {
    const late = {
      ...state,
      loans: [
        {
          id: 'loan',
          itemId: 'podcast-kit',
          pickedUpAt: '2026-12-13T15:00:00Z',
          dueAt: '2026-12-16T15:00:00Z',
          extensionsUsed: 0,
        },
      ],
    };
    expect(names(late)[0]).toBe('Podcast kit');
    expect(badgeFor(late, late.items[1]!)).toEqual({ label: 'Overdue', tone: 'danger' });
  });
});

describe('Badges', () => {
  it('say how many people are waiting, or my own place', () => {
    const tripod = state.items.find((item) => item.id === 'manfrotto-055')!;
    expect(badgeFor(state, tripod).label).toBe('1 in queue');
    const mine = {
      ...state,
      requests: [{ id: 'r', itemId: tripod.id, requestedAt: state.now, state: 'queued' as const, place: 2 }],
    };
    expect(badgeFor(mine, tripod).label).toBe("You're 2nd in queue");
  });
});

describe('Filters and search', () => {
  it('narrow the list down', () => {
    expect(findItems(state.items, { categories: ['Cameras'], kinds: [] })).toHaveLength(2);
    expect(findItems(state.items, { categories: [], kinds: ['single'] })).toHaveLength(6);
    expect(findItems(state.items, { categories: ['Cameras'], kinds: ['single'] })).toHaveLength(2);
    expect(findItems(state.items, noFilters, 'canon')).toHaveLength(2);
  });
});
