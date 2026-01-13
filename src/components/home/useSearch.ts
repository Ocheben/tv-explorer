"use client";

import { useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type { ShowListItem } from "@/lib/tvmaze/types";

type ShowsResponse = {
  shows: ShowListItem[];
};

type UseSearchResult = {
  debouncedQuery: string;
  isSearchEnabled: boolean;
  results: ShowListItem[];
  isSearching: boolean;
};

const DEBOUNCE_MS = 300;

export function useSearch(query: string): UseSearchResult {
  const [debounced, setDebounced] = useState<string>(query);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => setDebounced(query), DEBOUNCE_MS);
    return () => window.clearTimeout(timeoutId);
  }, [query]);

  const debouncedQuery = debounced.trim();
  const isSearchEnabled = debouncedQuery.length >= 2;

  const { data, isFetching } = useQuery({
    queryKey: ["search-shows", debouncedQuery],
    queryFn: async ({ signal }) => {
      const response = await fetch(
        `/api/search?query=${encodeURIComponent(debouncedQuery)}`,
        { signal },
      );

      if (!response.ok) {
        throw new Error(`Failed to search shows for "${debouncedQuery}"`);
      }

      const payload: ShowsResponse = await response.json();
      return payload.shows;
    },
    enabled: isSearchEnabled,
    staleTime: 5 * 60 * 1000,
  });

  const results = useMemo<ShowListItem[]>(
    () => (isSearchEnabled ? data ?? [] : []),
    [data, isSearchEnabled],
  );

  return {
    debouncedQuery,
    isSearchEnabled,
    results,
    isSearching: isFetching,
  };
}
