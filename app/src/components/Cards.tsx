import type { ReactNode } from 'react';
import { Icon } from './Icon';
import type { IconName } from './icons';

const noteLooks = {
  success: { background: 'bg-background-note-success', icon: 'clipboard' },
  danger: { background: 'bg-background-note-danger', icon: 'info' },
  warning: { background: 'bg-background-note-warning', icon: 'info' },
} as const;

interface NoteProps {
  /** What kind of message it is. The colour and the icon follow. */
  tone: keyof typeof noteLooks;
  title: string;
  children: ReactNode;
}

/** Green when something is ready, red for a problem, and amber for something to know first. */
export function Note({ tone, title, children }: NoteProps) {
  const { background, icon } = noteLooks[tone];
  return (
    <section className={`flex shrink-0 gap-150 rounded-150 px-200 py-150 ${background}`}>
      <Icon name={icon} />
      <div className="flex min-w-0 flex-1 flex-col gap-25">
        <h2 className="type-heading-small">{title}</h2>
        <p className="type-body-medium text-text-subtle">{children}</p>
      </div>
    </section>
  );
}

interface Detail {
  title: string;
  value: string;
  /** Red always means that something needs attention. */
  danger?: boolean;
}

export function DetailsCard({ left, right }: { left: Detail; right: Detail }) {
  const side = ({ title, value, danger }: Detail, align: string) => (
    <div className={`flex flex-1 flex-col gap-25 ${align}`}>
      <dt className="type-body-medium-strong">{title}</dt>
      <dd className={`type-body-medium whitespace-pre-line ${danger ? 'text-text-danger' : 'text-text-subtle'}`}>
        {value}
      </dd>
    </div>
  );
  return (
    <dl className="flex shrink-0 gap-200 rounded-150 border border-border-default bg-background p-[11px]">
      {side(left, '')}
      <div aria-hidden="true" className="w-[1px] bg-border-default" />
      {side(right, 'text-right')}
    </dl>
  );
}

/** Opens another page, such as Rules and penalties. */
export function LinkCard({ title, onSelect }: { title: string; onSelect(): void }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className="flex h-[54px] w-full shrink-0 items-center gap-150 rounded-150 border border-border-default bg-background pr-50 pl-150 text-left"
    >
      <span className="type-heading-small flex-1">{title}</span>
      <Icon name="chevron-right" size="small" className="text-icon-subtle" />
    </button>
  );
}

/** One rule, or one part of the agreement. */
export function InfoCard({ icon, title, children }: { icon: IconName; title: string; children: ReactNode }) {
  return (
    <section className="flex shrink-0 gap-150 rounded-150 border border-border-default bg-background px-200 py-150">
      <span className="flex h-300 items-center">
        <Icon name={icon} size="small" />
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-50">
        <h2 className="type-heading-small">{title}</h2>
        <div className="type-body-medium pr-100 text-text-subtle">{children}</div>
      </div>
    </section>
  );
}

/** A title and its text on a details page. Lists get bullets. */
export function TextSection({ title, children }: { title: string; children: string | string[] }) {
  return (
    <section className={`flex shrink-0 flex-col px-150 ${Array.isArray(children) ? 'gap-75' : 'gap-25'}`}>
      <h2 className="type-heading-small">{title}</h2>
      {Array.isArray(children) ? (
        <ul className="type-body-medium flex flex-col gap-50 text-text-subtle">
          {children.map((entry) => (
            <li key={entry} className="flex gap-100">
              <span aria-hidden="true">•</span>
              <span>{entry}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="type-body-medium text-text-subtle">{children}</p>
      )}
    </section>
  );
}

/** Mark all as read. Always visible, and disabled when nothing is unread. */
export function ListAction({ label, disabled, onSelect }: { label: string; disabled: boolean; onSelect(): void }) {
  return (
    <div className="flex h-[32px] shrink-0 justify-end pt-150 pr-400">
      <button
        type="button"
        disabled={disabled}
        onClick={onSelect}
        className="type-body-small-strong text-text-brand disabled:text-text-disabled"
      >
        {label}
      </button>
    </div>
  );
}

interface NotificationCardProps {
  icon: IconName;
  title: string;
  /** Now, 3h or 1d, and the date after a week. */
  time: string;
  message: string;
  /** The part of the message that stands out, such as a date. */
  strong?: string;
  /** Shows the red dot. */
  isNew: boolean;
  /** Only while the borrower can still do something through it. */
  link?: { label: string; onSelect(): void };
}

export function NotificationCard({ icon, title, time, message, strong, isNew, link }: NotificationCardProps) {
  const [before, after] = strong ? message.split(strong) : [message, ''];
  return (
    <section className="flex shrink-0 gap-150 rounded-150 border border-border-default bg-background px-200 py-150">
      <span className="flex h-300 items-center">
        <Icon name={icon} size="small" />
      </span>
      <div className="flex min-w-0 flex-1 flex-col items-start gap-50">
        <div className="flex w-full items-center gap-100">
          <h2 className="type-heading-small flex-1">
            {isNew && <span className="sr-only">New: </span>}
            {title}
          </h2>
          <span className="type-label-medium flex items-center gap-50 text-text-subtle">
            {isNew && <span aria-hidden="true" className="size-100 rounded-full bg-background-brand" />}
            {time}
          </span>
        </div>
        <p className="type-body-small pr-100 text-text-subtle">
          {before}
          {strong && <strong className="type-body-small-strong text-text">{strong}</strong>}
          {after}
        </p>
        {link && (
          <button type="button" onClick={link.onSelect} className="type-body-small-strong text-text-brand">
            {link.label}
          </button>
        )}
      </div>
    </section>
  );
}
