import type { ButtonHTMLAttributes } from 'react';
import { Icon } from './Icon';
import type { IconName } from './icons';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Primary for the main action, one on a screen at most. Secondary for everything else, cancelling included. */
  variant?: 'primary' | 'secondary';
  /** An icon before the label. */
  icon?: IconName;
}

const looks = {
  primary:
    'bg-background-brand text-text-inverse enabled:hover:bg-background-brand-hover enabled:hover:active:bg-background-brand-pressed',
  secondary:
    'border border-border-default bg-background text-text enabled:hover:bg-background-secondary-hover enabled:hover:active:bg-background-secondary-pressed',
};

export function Button({ variant = 'primary', icon, className = '', children, ...rest }: ButtonProps) {
  return (
    <button
      type="button"
      className={`type-label-large flex h-[48px] w-full items-center justify-center gap-100 rounded-75 disabled:border disabled:border-border-default disabled:bg-background-disabled disabled:text-text-disabled ${looks[variant]} ${className}`}
      {...rest}
    >
      {icon && <Icon name={icon} />}
      {children}
    </button>
  );
}
