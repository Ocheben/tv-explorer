"use client";

import type { RefObject } from "react";

type SearchBarProps = {
  query: string;
  onQueryChange: (value: string) => void;
  onClear: () => void;
  inputRef: RefObject<HTMLInputElement | null>;
};

export function SearchBar({ query, onQueryChange, onClear, inputRef }: SearchBarProps) {
  const inputId = "search-shows-input";
  const helperId = "search-shows-helper";

  return (
    <label htmlFor={inputId} className="flex flex-col gap-2 text-sm font-medium text-slate-200">
      <span className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-teal-200">
        Search shows
        <span className="rounded-md border border-teal-300/40 bg-teal-500/10 px-2 py-0.5 text-[11px] font-semibold text-teal-100">
          /
        </span>
      </span>
      <div className="relative">
        <input
          ref={inputRef}
          id={inputId}
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.currentTarget.value)}
          placeholder="Type at least 2 characters..."
          aria-label="Search shows by title"
          aria-describedby={helperId}
          className="w-full rounded-xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-base text-slate-100 placeholder:text-slate-500 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition focus:border-teal-400 focus:outline-none focus:ring-2 focus:ring-teal-400/50"
        />
        {query.length > 0 ? (
          <button
            type="button"
            onClick={onClear}
            className="absolute inset-y-0 right-2 my-1 inline-flex items-center gap-1 rounded-lg px-3 text-xs font-semibold text-slate-300 transition hover:text-teal-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300"
          >
            Clear
          </button>
        ) : null}
      </div>
      <span id={helperId} className="text-xs font-normal text-slate-400">
        Press / to search
      </span>
    </label>
  );
}
