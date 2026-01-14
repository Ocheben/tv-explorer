"use client";

import Button from "@atlaskit/button/new";
import Textfield from "@atlaskit/textfield";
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
    <label htmlFor={inputId} className="flex flex-col gap-2 text-sm font-medium text-zinc-200">
      <span className="flex items-center gap-2">
        Search shows
        <span className="rounded bg-zinc-800 px-2 py-0.5 text-xs text-zinc-400">/</span>
      </span>
      <div className="relative">
        <Textfield
          ref={inputRef}
          id={inputId}
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.currentTarget.value)}
          placeholder="Type at least 2 characters..."
          aria-label="Search shows by title"
          aria-describedby={helperId}
          className="w-full rounded-lg bg-zinc-900 text-base text-zinc-100 placeholder:text-zinc-500"
        />
        {query.length > 0 ? (
          <div className="absolute inset-y-0 right-2 my-1 flex items-center">
            <Button
              type="button"
              appearance="subtle"
              spacing="compact"
              onClick={onClear}
            >
              Clear
            </Button>
          </div>
        ) : null}
      </div>
      <span id={helperId} className="text-xs font-normal text-zinc-400">
        Press / or Cmd/Ctrl+K to focus search. Esc clears search and genre filters.
      </span>
    </label>
  );
}
