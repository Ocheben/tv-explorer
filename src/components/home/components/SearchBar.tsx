import type { RefObject } from "react";

type SearchBarProps = {
  query: string;
  onQueryChange: (value: string) => void;
  onClear: () => void;
  inputRef: RefObject<HTMLInputElement | null>;
};

export function SearchBar({ query, onQueryChange, onClear, inputRef }: SearchBarProps) {
  return (
    <label className="flex flex-col gap-2 text-sm font-medium text-zinc-200">
      <span className="flex items-center gap-2">
        Search shows
        <span className="rounded bg-zinc-800 px-2 py-0.5 text-xs text-zinc-400">/</span>
      </span>
      <div className="relative">
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Type at least 2 characters..."
          aria-label="Search shows by title"
          className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-3 text-base text-zinc-100 placeholder:text-zinc-500 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/40"
        />
        {query.length > 0 ? (
          <button
            type="button"
            onClick={onClear}
            className="absolute inset-y-0 right-2 my-1 rounded-md px-3 text-sm font-medium text-zinc-300 hover:bg-zinc-800"
          >
            Clear
          </button>
        ) : null}
      </div>
    </label>
  );
}
