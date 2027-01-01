import { CountBadge } from './Badges';
import { Icon } from './Icon';

interface TopBarProps {
  title: string;
  /** Shows the back button. */
  onBack?(): void;
  /** Without these two, the bar has no icons, as on Landing and the rules. */
  onNotifications?(): void;
  onProfile?(): void;
  /** The number on the bell. */
  unread?: number;
}

export function TopBar({ title, onBack, onNotifications, onProfile, unread = 0 }: TopBarProps) {
  return (
    <header className="flex h-[56px] shrink-0 items-center gap-50 bg-background-brand px-250 text-text-inverse">
      {onBack && (
        <button
          type="button"
          aria-label="Back"
          onClick={onBack}
          className="-m-150 p-150 outline-offset-[-8px] focus-visible:outline-text-inverse"
        >
          <Icon name="back" />
        </button>
      )}
      <h1 className="type-heading-medium min-w-0 flex-1 truncate">{title}</h1>
      {(onNotifications || onProfile) && (
        <div className="flex gap-150">
          {onNotifications && (
            <button
              type="button"
              aria-label={unread > 0 ? `Notifications, ${unread} new` : 'Notifications'}
              onClick={onNotifications}
              className="relative focus-visible:outline-text-inverse"
            >
              <Icon name="bell" />
              {unread > 0 && (
                <span className="absolute -top-[9px] left-[11px]">
                  <CountBadge count={unread} on="red" />
                </span>
              )}
            </button>
          )}
          {onProfile && (
            <button
              type="button"
              aria-label="Profile"
              onClick={onProfile}
              className="focus-visible:outline-text-inverse"
            >
              <Icon name="person" />
            </button>
          )}
        </div>
      )}
    </header>
  );
}
