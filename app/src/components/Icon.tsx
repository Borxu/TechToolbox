import { icons, type IconName } from './icons';

interface IconProps {
  name: IconName;
  /** Medium is 24 px, for the top bar, the tabs and the notes. Small is 18 px, for the cards and fields. */
  size?: 'medium' | 'small';
  className?: string;
}

/** Icons are always next to a text or inside a labelled button, so screen readers skip them. */
export function Icon({ name, size = 'medium', className = '' }: IconProps) {
  const { viewBox, paths } = icons[name][size];
  const pixels = size === 'medium' ? 24 : 18;
  return (
    <svg
      aria-hidden="true"
      width={pixels}
      height={pixels}
      viewBox={viewBox}
      fill="none"
      className={`block shrink-0 ${className}`}
    >
      {paths.map((path) =>
        'filled' in path ? (
          <path key={path.d} d={path.d} fill="currentColor" />
        ) : (
          <path
            key={path.d}
            d={path.d}
            stroke="currentColor"
            strokeWidth={path.strokeWidth}
            strokeLinecap="round"
            strokeLinejoin={'round' in path ? 'round' : undefined}
          />
        ),
      )}
    </svg>
  );
}
