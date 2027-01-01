import type { ReactNode } from 'react';

/** The fixed area at the bottom of a screen, with one or two buttons. */
export function ButtonArea({ children }: { children: ReactNode }) {
  return (
    <div className="shrink-0 border-t border-border-default bg-background pb-[env(safe-area-inset-bottom)]">
      <div className="flex flex-col gap-150 px-200 pt-[15px] pb-200">{children}</div>
    </div>
  );
}

interface WithReasonProps {
  /** The disabled button. */
  children: ReactNode;
  /** One sentence under the button. */
  reason: string;
  /** Opens Rules and penalties. */
  onRules(): void;
}

/** A disabled button, why it is disabled, and a link to the rules. */
export function WithReason({ children, reason, onRules }: WithReasonProps) {
  return (
    <div className="flex flex-col gap-100">
      {children}
      <p className="type-body-small text-center text-text-subtle">
        {reason}{' '}
        <button type="button" onClick={onRules} className="type-body-small-strong inline text-text-brand">
          Read the rules and penalties
        </button>
      </p>
    </div>
  );
}
