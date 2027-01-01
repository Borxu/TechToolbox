import { CountBadge } from './Badges';
import { Icon } from './Icon';
import type { IconName } from './icons';

export type Tab = 'home' | 'requested' | 'ready' | 'active';

const tabs: { id: Tab; label: string; icon: IconName }[] = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'requested', label: 'Requested', icon: 'list' },
  { id: 'ready', label: 'Ready', icon: 'calendar-check' },
  { id: 'active', label: 'Active', icon: 'clock' },
];

interface TabBarProps {
  selected: Tab;
  onSelect(tab: Tab): void;
  /** The number of items in each tab. A count of 0 doesn't show. */
  counts?: Partial<Record<Tab, number>>;
}

/** 80 px high, plus the phone's own safe area below it in the installed app. */
export function TabBar({ selected, onSelect, counts = {} }: TabBarProps) {
  return (
    <nav
      aria-label="Main"
      className="shrink-0 border-t border-border-default bg-background pb-[env(safe-area-inset-bottom)]"
    >
      <ul className="flex h-[79px] gap-150 px-200">
        {tabs.map(({ id, label, icon }) => {
          const count = counts[id] ?? 0;
          return (
            <li key={id} className="flex-1">
              <button
                type="button"
                aria-current={selected === id ? 'page' : undefined}
                onClick={() => onSelect(id)}
                className="relative flex h-full w-full flex-col items-center gap-50 pt-150 outline-offset-[-2px]"
              >
                <span className="relative">
                  <Icon name={icon} />
                  {count > 0 && (
                    <span className="absolute -top-[9px] left-[13px]">
                      <CountBadge count={count} on="white" />
                    </span>
                  )}
                </span>
                <span className="type-label-medium-strong">{label}</span>
                {selected === id && (
                  <span className="absolute bottom-[8px] h-[5px] w-full rounded-full bg-background-brand" />
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
