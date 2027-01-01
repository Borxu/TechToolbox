import { Icon } from './Icon';

interface SearchAndFilterProps {
  search: string;
  onSearch(text: string): void;
  onFilter(): void;
  /** The button turns to the brand colour while a filter is on. */
  filtersOn: boolean;
  /** A thin line under the area, only while the list is scrolled. */
  scrolled?: boolean;
}

export function SearchAndFilter({ search, onSearch, onFilter, filtersOn, scrolled = false }: SearchAndFilterProps) {
  return (
    <div
      className={`flex h-[64px] shrink-0 items-center gap-150 border-b bg-background px-200 ${scrolled ? 'border-border-default' : 'border-background'}`}
    >
      <div className="flex h-[40px] min-w-0 flex-1 items-center gap-100 rounded-75 border border-border-default px-150 has-focus-visible:outline-2 has-focus-visible:outline-border-focus">
        <Icon name="search" size="small" className="text-icon-subtle" />
        <input
          type="text"
          inputMode="search"
          aria-label="Search equipment"
          placeholder="Search equipment"
          value={search}
          onChange={(event) => onSearch(event.target.value)}
          className="type-body-medium min-w-0 flex-1 outline-none placeholder:text-text-subtle"
        />
        {search && (
          <button
            type="button"
            aria-label="Clear search"
            // Keeps the keyboard open, because the field keeps the focus
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => onSearch('')}
            className="-m-150 p-150 text-icon-subtle"
          >
            <Icon name="close" size="small" />
          </button>
        )}
      </div>
      <button
        type="button"
        aria-label={filtersOn ? 'Filter equipment, filters are on' : 'Filter equipment'}
        onClick={onFilter}
        className={`flex size-[40px] shrink-0 items-center justify-center rounded-75 ${filtersOn ? 'bg-background-brand text-text-inverse' : 'border border-border-default bg-background'}`}
      >
        <Icon name="filter" />
      </button>
    </div>
  );
}
