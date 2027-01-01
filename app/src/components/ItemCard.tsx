import type { Badge } from '../domain/catalogue';
import { StatusBadge } from './Badges';
import { Icon } from './Icon';
import { ItemImage, type Photo } from './ItemPhoto';

interface ItemCardProps {
  name: string;
  /** The category, or the number of parts in a kit. */
  detail: string;
  /** The status of the item. */
  badge: Badge;
  photo?: Photo;
  /** Only on Requested, Ready and Active. Home shows no dates, to keep it compact. */
  dates?: { lines: string[]; timeLeft?: string; dueSoon?: boolean };
  /** With this, the card opens a screen and shows a chevron. */
  onSelect?(): void;
}

/** The order is always name, category, badge, and then the dates. */
export function ItemCard({ name, detail, badge, photo, dates, onSelect }: ItemCardProps) {
  const content = (
    <>
      <ItemImage photo={photo} className="size-[68px] shrink-0 rounded-150" />
      <span className="flex min-w-0 flex-1 flex-col items-start gap-25">
        <span className="type-heading-small">{name}</span>
        <span className="type-body-small text-text-subtle">{detail}</span>
        <span className="flex pt-75">
          <StatusBadge {...badge} />
        </span>
        {dates && (
          <span className="type-body-small pt-75 text-text-subtle">
            {dates.lines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
            {dates.timeLeft && (
              <span className={`block ${dates.dueSoon ? 'text-text-danger' : ''}`}>{dates.timeLeft}</span>
            )}
          </span>
        )}
      </span>
      {onSelect && <Icon name="chevron-right" size="small" className="text-icon-subtle" />}
    </>
  );
  const look =
    'flex w-full shrink-0 items-center gap-150 rounded-150 border border-border-default bg-background p-[11px] text-left';
  return onSelect ? (
    <button type="button" onClick={onSelect} className={look}>
      {content}
    </button>
  ) : (
    <div className={look}>{content}</div>
  );
}
