import type { Badge } from '../domain/catalogue';

const tones = {
  neutral: 'border-border-default text-text',
  success: 'border-border-success text-text-success',
  danger: 'border-border-danger text-text-danger',
};

/** Green is for available and ready, red for overdue, and everything else is neutral. */
export function StatusBadge({ label, tone }: Badge) {
  return (
    <span className={`type-label-small inline-flex rounded-full border bg-background px-100 py-25 ${tones[tone]}`}>
      {label}
    </span>
  );
}

/** The number on a tab or on the bell. */
export function CountBadge({ count, on }: { count: number; on: 'white' | 'red' }) {
  const look =
    on === 'white'
      ? 'border-background bg-background-brand text-text-inverse'
      : 'border-background-brand bg-background text-text-brand';
  return (
    <span
      className={`type-label-small-strong flex h-[21px] min-w-[21px] items-center justify-center rounded-full border-[1.5px] px-50 ${look}`}
    >
      {count}
    </span>
  );
}
