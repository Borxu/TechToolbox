import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { Icon } from './Icon';

/** The label of a field. The asterisk is only for the eyes: screen readers say "required". */
export function FieldLabel({ id, required, children }: { id: string; required?: boolean; children: ReactNode }) {
  return (
    <span id={id} className="type-heading-small flex gap-[1px] px-150">
      {children}
      {required && (
        <span aria-hidden="true" className="text-text-danger">
          *
        </span>
      )}
    </span>
  );
}

interface DropDownProps<Option extends string> {
  label: string;
  options: readonly Option[];
  value?: Option;
  onChange(value: Option): void;
  /** Adds a red asterisk after the label. */
  required?: boolean;
}

/** Works with a keyboard too: arrows move, Enter chooses, and Escape closes the list. */
export function DropDown<Option extends string>({ label, options, value, onChange, required }: DropDownProps<Option>) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [highlighted, setHighlighted] = useState(0);
  const area = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const closeOutside = (event: PointerEvent) => {
      if (!area.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', closeOutside);
    return () => document.removeEventListener('pointerdown', closeOutside);
  }, [open]);

  const show = () => {
    setHighlighted(Math.max(0, value ? options.indexOf(value) : 0));
    setOpen(true);
  };

  const choose = (option: Option) => {
    onChange(option);
    setOpen(false);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const move = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (move) {
      event.preventDefault();
      if (!open) show();
      else setHighlighted((current) => (current + move + options.length) % options.length);
    } else if (open && event.key === 'Escape') {
      event.stopPropagation();
      setOpen(false);
    } else if (open && event.key === 'Tab') {
      setOpen(false);
    } else if (open && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      choose(options[highlighted]!);
    }
  };

  return (
    <div ref={area} className="relative flex shrink-0 flex-col gap-75">
      <FieldLabel id={`${id}-label`} required={required}>
        {label}
      </FieldLabel>
      <button
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-activedescendant={open ? `${id}-${highlighted}` : undefined}
        aria-labelledby={`${id}-label ${id}-value`}
        aria-required={required}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKeyDown}
        className="flex h-[42px] w-full items-center gap-100 rounded-75 border border-border-default bg-background px-150 text-left"
      >
        <span id={`${id}-value`} className={`type-body-medium flex-1 ${value ? '' : 'text-text-subtle'}`}>
          {value ?? 'Select an option'}
        </span>
        <Icon name="chevron-down" size="small" className="text-icon-subtle" />
      </button>
      {open && (
        <ul
          id={`${id}-list`}
          role="listbox"
          aria-labelledby={`${id}-label`}
          className="absolute top-full z-10 mt-50 w-full rounded-75 border border-border-default bg-background py-75"
        >
          {options.map((option, index) => (
            <li
              key={option}
              id={`${id}-${index}`}
              role="option"
              aria-selected={option === value}
              onClick={() => choose(option)}
              onPointerMove={() => setHighlighted(index)}
              className={`type-body-medium cursor-pointer px-150 py-75 ${index === highlighted ? 'bg-background-disabled' : ''}`}
            >
              {option}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

interface TextAreaProps {
  label: string;
  placeholder: string;
  value: string;
  onChange(value: string): void;
  /** Adds a red asterisk after the label. */
  required?: boolean;
}

export function TextArea({ label, placeholder, value, onChange, required }: TextAreaProps) {
  const id = useId();
  return (
    <div className="flex shrink-0 flex-col gap-75">
      <FieldLabel id={id} required={required}>
        {label}
      </FieldLabel>
      <textarea
        aria-labelledby={id}
        required={required}
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="type-body-medium h-[120px] resize-none rounded-75 border border-border-default bg-background px-150 py-[9px] placeholder:text-text-subtle"
      />
    </div>
  );
}
