/** The building blocks of the documentation pages. Not part of the app. */
import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { Icon } from '../components/Icon';
import { icons, type IconName } from '../components/icons';

/** Reads the real value of a token, so these pages can't get out of date. */
function useTokens(names: string[]) {
  const [values, setValues] = useState<Record<string, string>>({});
  const key = names.join();
  useEffect(() => {
    const style = getComputedStyle(document.documentElement);
    setValues(Object.fromEntries(key.split(',').map((name) => [name, style.getPropertyValue(name).trim()])));
  }, [key]);
  return values;
}

const pixels = (rem = '') => (rem.endsWith('rem') ? `${parseFloat(rem) * 16} px` : rem === '0' ? '0 px' : rem);

const Code = ({ children }: { children: ReactNode }) => (
  <code className="type-body-small rounded-50 bg-background-disabled px-75 py-25 whitespace-nowrap">{children}</code>
);

export const Tag = ({ children }: { children: ReactNode }) => (
  <span className="type-label-medium mt-100 mb-200 inline-flex rounded-full border border-border-default px-150 py-50 text-text-subtle">
    {children}
  </span>
);

function Table({ head, rows }: { head: string[]; rows: { key: string; cells: ReactNode[] }[] }) {
  return (
    <div className="my-200 overflow-x-auto rounded-150 border border-border-default">
      <table className="type-body-small w-full border-collapse text-left">
        <thead className="bg-background-disabled">
          <tr>
            {head.map((title) => (
              <th key={title} className="type-label-medium-strong px-200 py-150">
                {title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(({ key, cells }) => (
            <tr key={key} className="border-t border-border-default">
              {cells.map((cell, index) => (
                <td key={head[index]} className="px-200 py-150 text-text-subtle">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ---------- Component pages ---------- */

export function Keys({ rows }: { rows: [string, string][] }) {
  return (
    <Table
      head={['Key', 'What it does']}
      rows={rows.map(([key, text]) => ({ key, cells: [<Code>{key}</Code>, text] }))}
    />
  );
}

export function Decision({ title, date, text }: { title: string; date: string; text: string }) {
  return (
    <section className="my-200 border-l-[3px] border-background-brand pl-250">
      <h3 className="type-heading-small">{title}</h3>
      <p className="type-body-medium max-w-[44rem] pt-50 text-text-subtle">{text}</p>
      <p className="type-body-small pt-75 text-text-subtle">{date}</p>
    </section>
  );
}

interface Example {
  example: ReactNode;
  text: string;
}

export function DoAndDont(pair: { do: Example; dont: Example }) {
  const side = ({ example, text }: Example, good: boolean) => (
    <figure className="flex flex-col overflow-hidden rounded-150 border border-border-default">
      <div inert className="flex flex-1 items-center justify-center bg-background p-300">
        <div className="w-full max-w-[358px]">{example}</div>
      </div>
      <figcaption
        className={`flex gap-150 px-200 py-150 ${good ? 'bg-background-note-success' : 'bg-background-note-danger'}`}
      >
        <Icon name={good ? 'check-circle' : 'close'} />
        <span className="type-body-medium">
          <strong className="type-body-medium-strong">{good ? 'Do' : "Don't"}</strong>
          <span className="block text-text-subtle">{text}</span>
        </span>
      </figcaption>
    </figure>
  );
  return (
    <div className="my-200 grid grid-cols-1 gap-200 md:grid-cols-2">
      {side(pair.do, true)}
      {side(pair.dont, false)}
    </div>
  );
}

/* ---------- Foundations ---------- */

interface TokenUse {
  name: string;
  use: string;
}

export function ColourTable({ tokens }: { tokens: (TokenUse & { palette: string })[] }) {
  return (
    <Table
      head={['Sample', 'Token', 'Points to', 'Where it goes']}
      rows={tokens.map(({ name, palette, use }) => ({
        key: name,
        cells: [
          <span
            className="block size-[40px] rounded-75 border border-border-default"
            style={{ background: `var(--color-${name})` }}
          />,
          <Code>color-{name}</Code>,
          palette,
          use,
        ],
      }))}
    />
  );
}

export function Palette({ colours }: { colours: { name: string; use: string }[] }) {
  const values = useTokens(colours.map(({ name }) => `--${name}`));
  return (
    <div className="my-200 grid grid-cols-2 gap-200 md:grid-cols-4">
      {colours.map(({ name, use }) => (
        <div key={name} className="overflow-hidden rounded-150 border border-border-default">
          <div className="h-[72px] border-b border-border-default" style={{ background: `var(--${name})` }} />
          <div className="p-150">
            <p className="type-heading-small">{name}</p>
            <p className="type-body-small text-text-subtle">{values[`--${name}`]}</p>
            <p className="type-body-small pt-50 text-text-subtle">{use}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

/** Spacing at its real size, one bar per token. */
export function SpacingTable({ tokens }: { tokens: TokenUse[] }) {
  const values = useTokens(tokens.map(({ name }) => `--spacing-${name}`));
  return (
    <Table
      head={['Sample', 'Token', 'Pixels', 'Rem', 'Where it goes']}
      rows={tokens.map(({ name, use }) => {
        const value = values[`--spacing-${name}`];
        return {
          key: name,
          cells: [
            <span
              className="block h-[24px] rounded-50 bg-background-brand"
              style={{ width: `var(--spacing-${name})` } as CSSProperties}
            />,
            <Code>space-{name}</Code>,
            <span className="whitespace-nowrap">{pixels(value)}</span>,
            value && parseFloat(value),
            use,
          ],
        };
      })}
    />
  );
}

/** The card, with every space in it marked. */
export function SpacingExample() {
  const space =
    'flex items-center justify-center bg-background-secondary-pressed type-label-small-strong text-text-danger';
  const size = (name: string) => `var(--spacing-${name})`;
  return (
    <div className="my-200 flex justify-center rounded-150 border border-border-default bg-background-disabled px-200 py-400">
      <div className="w-[358px] overflow-hidden rounded-150 bg-background">
        <div className={space} style={{ height: size('150') }}>
          12
        </div>
        <div className="flex">
          <div className={space} style={{ width: size('150') }}>
            12
          </div>
          <div className="flex size-[68px] items-center justify-center rounded-150 border border-border-default">
            <Icon name="camera" />
          </div>
          <div className={space} style={{ width: size('150') }}>
            12
          </div>
          <div className="flex-1">
            <p className="type-heading-small">Canon C100</p>
            <div className={space} style={{ height: size('25') }} />
            <p className="type-body-small text-text-subtle">Cameras</p>
          </div>
          <div className={space} style={{ width: size('150') }}>
            12
          </div>
        </div>
        <div className={space} style={{ height: size('150') }}>
          12
        </div>
      </div>
    </div>
  );
}

export function TypeTable({
  styles,
}: {
  styles: { name: string; className: string; size: string; use: string; sample: string }[];
}) {
  return (
    <Table
      head={['Sample', 'Text style', 'Size / line height', 'Where it goes']}
      rows={styles.map(({ name, className, size, use, sample }) => ({
        key: name,
        cells: [
          <span className={`${className} block text-text`}>{sample}</span>,
          <Code>{name}</Code>,
          <span className="whitespace-nowrap">{size}</span>,
          use,
        ],
      }))}
    />
  );
}

export function CornerTable({ tokens }: { tokens: TokenUse[] }) {
  const values = useTokens(tokens.map(({ name }) => `--radius-${name}`));
  return (
    <Table
      head={['Sample', 'Token', 'Value', 'Where it goes']}
      rows={tokens.map(({ name, use }) => ({
        key: name,
        cells: [
          <span
            className="block h-[48px] w-[72px] border-[1.5px] border-text bg-background"
            style={{ borderRadius: `var(--radius-${name})` }}
          />,
          <Code>radius-{name}</Code>,
          <span className="whitespace-nowrap">
            {name === 'full' ? 'Fully round' : pixels(values[`--radius-${name}`])}
          </span>,
          use,
        ],
      }))}
    />
  );
}

/** A phone screen with its four columns and the heights that never change. */
export function GridExample() {
  const bar = 'type-label-medium flex items-center justify-center bg-background-brand text-text-inverse';
  return (
    <div className="my-200 flex justify-center rounded-150 border border-border-default bg-background-disabled px-200 py-400">
      <div className="w-[390px] overflow-hidden rounded-300 border border-border-default bg-background">
        <div className={bar} style={{ height: 56 }}>
          Top bar, 56 px
        </div>
        <div className="flex h-[280px] gap-150 px-200">
          {[1, 2, 3, 4].map((column) => (
            <div
              key={column}
              className="type-label-medium flex flex-1 items-center justify-center bg-background-note-danger text-text-subtle"
            >
              {column}
            </div>
          ))}
        </div>
        <div
          className="type-label-medium flex items-center justify-center border-t border-border-default"
          style={{ height: 80 }}
        >
          Tab bar or button area, 80 px
        </div>
      </div>
    </div>
  );
}

const iconLabels: Partial<Record<IconName, string>> = {
  'calendar-check': 'Calendar with a check',
  'check-circle': 'Check in a circle',
  alarm: 'Alarm clock',
  info: 'Exclamation mark in a circle',
  warning: 'Warning triangle',
  location: 'Location pin',
  'chevron-down': 'Chevron down',
  'chevron-right': 'Chevron right',
};

export function IconTable() {
  return (
    <div className="my-200 grid grid-cols-2 gap-150 md:grid-cols-4">
      {(Object.keys(icons) as IconName[]).map((name) => (
        <div
          key={name}
          className="flex flex-col items-center gap-100 rounded-150 border border-border-default p-200 text-center"
        >
          <div className="flex items-center gap-200">
            <Icon name={name} />
            <Icon name={name} size="small" />
          </div>
          <p className="type-body-small text-text-subtle">
            {iconLabels[name] ?? name.charAt(0).toUpperCase() + name.slice(1)}
          </p>
        </div>
      ))}
    </div>
  );
}

/** The layers of a token, from a plain value to what people see. */
export function Layers({
  steps,
  children,
}: {
  steps: { title: string; value: string; note: string }[];
  children: ReactNode;
}) {
  return (
    <div className="my-200 grid grid-cols-1 gap-150 md:grid-cols-4">
      {steps.map(({ title, value, note }) => (
        <div key={title} className="flex flex-col gap-50 rounded-150 border border-border-default p-200">
          <p className="type-label-medium text-text-subtle">{title}</p>
          <p className="type-heading-small break-words">{value}</p>
          <p className="type-body-small text-text-subtle">{note}</p>
        </div>
      ))}
      <div className="flex flex-col gap-100 rounded-150 border border-border-default p-200">
        <p className="type-label-medium text-text-subtle">On the screen</p>
        {children}
      </div>
    </div>
  );
}

/** The same parts in the colours of different schools. Overdue stays red everywhere. */
export function Schools({ children }: { children: ReactNode }) {
  const schools = [
    { name: 'York University', colour: '#e31837' },
    { name: 'A school with blue', colour: '#1f5fbf' },
    { name: 'A school with green', colour: '#0f6b4f' },
  ];
  return (
    <div className="my-200 grid grid-cols-1 gap-200 md:grid-cols-3">
      {schools.map(({ name, colour }) => (
        <figure key={name} className="overflow-hidden rounded-150 border border-border-default">
          <div
            inert
            className="flex flex-col"
            style={
              {
                '--brand-500': colour,
                '--color-background-brand': colour,
                '--color-text-brand': colour,
              } as CSSProperties
            }
          >
            {children}
          </div>
          <figcaption className="type-body-small border-t border-border-default px-200 py-150 text-text-subtle">
            {name}: <Code>{colour}</Code>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
