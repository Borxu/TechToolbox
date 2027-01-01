import { useEffect, useId, useRef, type ReactNode } from 'react';

interface PopUpProps {
  title: string;
  onClose(): void;
  /** The green check on Pickup complete and Loan extended. */
  confirmed?: boolean;
  children: ReactNode;
}

/**
 * Slides up from the bottom. It closes with the dark area, the handle or the Escape key,
 * and closing never chooses an answer.
 */
export function PopUp({ title, onClose, confirmed, children }: PopUpProps) {
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const element = dialog.current;
    if (element && !element.open) element.showModal();
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby={id}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === dialog.current) onClose();
      }}
      className="pop-up m-0 mx-auto mt-auto max-h-[calc(100%-56px)] w-full max-w-[var(--phone-width,100%)] overflow-y-auto rounded-t-300 bg-background text-text backdrop:bg-background-overlay"
    >
      <div className="flex flex-col items-center gap-200 px-200 pt-150 pb-[calc(1rem+env(safe-area-inset-bottom))]">
        <button type="button" aria-label="Close" onClick={onClose} className="-m-150 p-150 outline-offset-[-6px]">
          <span className="block h-[5px] w-[36px] rounded-full bg-border-default" />
        </button>
        {confirmed && (
          <svg aria-hidden="true" viewBox="0 0 48 48" fill="none" className="size-600 text-background-success">
            <circle cx="24" cy="24" r="24" fill="currentColor" />
            <path
              d="M13.5 24.75L20.25 31.5L34.5 17.25"
              className="stroke-text-inverse"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
        <h2 id={id} className="type-heading-large text-center">
          {title}
        </h2>
        {children}
      </div>
    </dialog>
  );
}
