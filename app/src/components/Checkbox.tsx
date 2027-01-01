import type { ReactNode } from 'react';

interface CheckboxProps {
  label: ReactNode;
  checked: boolean;
  onChange(checked: boolean): void;
  /** Until people scroll to the end of the rules, for example. */
  disabled?: boolean;
}

/** Selecting the label checks the box too, because the box itself is only 16 px. */
export function Checkbox({ label, checked, onChange, disabled }: CheckboxProps) {
  return (
    <label className={`flex gap-100 py-[1px] ${disabled ? 'text-text-disabled' : 'cursor-pointer'}`}>
      <span className="relative flex h-[22px] shrink-0 items-center">
        <input
          type="checkbox"
          checked={checked}
          disabled={disabled}
          onChange={(event) => onChange(event.target.checked)}
          className="peer size-200 cursor-[inherit] appearance-none rounded-50 border-[1.5px] border-border-checkbox bg-background checked:border-background-brand checked:bg-background-brand disabled:border-text-disabled disabled:bg-background-disabled"
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          fill="none"
          className="pointer-events-none absolute left-0 hidden size-200 text-text-inverse peer-checked:block"
        >
          <path
            d="M4.27 8.27L6.67 10.67L11.73 5.6"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="type-body-medium">{label}</span>
    </label>
  );
}
