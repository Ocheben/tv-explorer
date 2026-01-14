"use client";

import "@/lib/atlaskit/featureFlags.client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { ShowListItem } from "@/lib/tvmaze/types";
import { ShowGrid } from "@/components/show/ShowGrid";
import { VisuallyHidden } from "@/components/ui/VisuallyHidden";
import { useSearch } from "./hooks/useSearch";
import { useSearchShortcuts } from "./hooks/useSearchShortcuts";
import { SearchBar } from "./components/SearchBar";
import { GenreSelect } from "./components/GenreSelect";
import { StatusBar } from "./components/StatusBar";
import { EmptyState } from "./components/EmptyState";
import { LoadMoreButton } from "./components/LoadMoreButton";
import type { Mode } from "./types";

type HomeExplorerProps = {
  initialShows: ShowListItem[];
  initialPage: number;
};

const dedupeById = (items: ShowListItem[]): ShowListItem[] => {
  const seen = new Set<number>();
  const unique: ShowListItem[] = [];

  items.forEach((item) => {
    if (!seen.has(item.id)) {
      seen.add(item.id);
      unique.push(item);
    }
  });

  return unique;
};

const filterByGenre = (items: ShowListItem[], genre: string | null): ShowListItem[] =>
  genre ? items.filter((item) => item.genres.includes(genre)) : items;

const fetchShowsPage = async (page: number, signal?: AbortSignal): Promise<ShowListItem[]> => {
  const response = await fetch(`/api/shows?page=${page}`, { signal });

  if (!response.ok) {
    throw new Error(`Failed to load shows page ${page}`);
  }

  const shows: ShowListItem[] = await response.json();
  return shows;
};

function HomeExplorerContent({ initialShows, initialPage }: HomeExplorerProps) {
  const [query, setQuery] = useState<string>("");
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null);
  const [mode, setMode] = useState<Mode>("all");
  const [page, setPage] = useState<number>(initialPage);
  const [allShows, setAllShows] = useState<ShowListItem[]>(initialShows);
  const [isPaginating, setIsPaginating] = useState<boolean>(false);
  const [liveMessage, setLiveMessage] = useState<string>("Browsing all shows.");

  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const genreInputId = "genre-select-input";

  const { isSearchEnabled, isSearching, results: searchResults } = useSearch(query);

  const focusSearchInput = useCallback(() => {
    searchInputRef.current?.focus();
    setLiveMessage("Search focused. Type to search shows.");
  }, []);

  const clearSearchAndFilters = useCallback(() => {
    setQuery("");
    setSelectedGenre(null);
    setLiveMessage("Search and genre filters cleared.");
  }, []);

  useEffect(() => {
    setMode(isSearchEnabled ? "search" : "all");
  }, [isSearchEnabled]);

  const genreSource = mode === "search" ? searchResults : allShows;

  useEffect(() => {
    if (!selectedGenre) return;
    const genreExists = genreSource.some((show) => show.genres.includes(selectedGenre));
    if (!genreExists) {
      setSelectedGenre(null);
    }
  }, [genreSource, selectedGenre]);

  useSearchShortcuts({
    query,
    selectedGenre,
    genreInputId,
    focusSearchInput,
    clearSearchAndFilters,
    setLiveMessage,
  });

  useEffect(() => {
    setLiveMessage(mode === "search" ? "Search mode active." : "Browsing all shows.");
  }, [mode]);

  const availableGenres = useMemo(() => {
    const genres = new Set<string>();
    genreSource.forEach((show) => {
      show.genres.forEach((genre) => genres.add(genre));
    });
    return Array.from(genres).sort((a, b) => a.localeCompare(b));
  }, [genreSource]);

  const displayedShows = useMemo(
    () => filterByGenre(genreSource, selectedGenre),
    [genreSource, selectedGenre],
  );

  const handleGenreChange = (value: string | null) => {
    setSelectedGenre(value);
  };

  const handleLoadMore = async () => {
    if (mode !== "all") return;

    const nextPage = page + 1;
    setIsPaginating(true);

    try {
      const nextShows = await fetchShowsPage(nextPage);
      const mergedAll = dedupeById([...allShows, ...nextShows]);

      setPage(nextPage);
      setAllShows(mergedAll);
    } catch (error) {
      console.error(error);
    } finally {
      setIsPaginating(false);
    }
  };

  const handleClearSearch = () => {
    clearSearchAndFilters();
  };

  const isBusy = mode === "search" ? isSearching : isPaginating;

  return (
    <section className="space-y-6 rounded-2xl bg-zinc-950/60 p-6 shadow-lg ring-1 ring-zinc-800">
      <div className="flex flex-col gap-4 md:flex-row md:items-end">
        <div className="flex-1">
          <SearchBar
            query={query}
            onQueryChange={setQuery}
            onClear={handleClearSearch}
            inputRef={searchInputRef}
          />
        </div>

        <div className="w-full md:w-56">
          <GenreSelect
            genres={availableGenres}
            selectedGenre={selectedGenre}
            onChange={handleGenreChange}
            inputId={genreInputId}
          />
        </div>
      </div>

      <StatusBar
        count={displayedShows.length}
        mode={mode}
        selectedGenre={selectedGenre}
        isBusy={isBusy}
      />

      <VisuallyHidden aria-live="polite" role="status">
        {liveMessage}
      </VisuallyHidden>

      {displayedShows.length === 0 ? <EmptyState /> : <ShowGrid shows={displayedShows} />}

      {mode === "all" ? (
        <LoadMoreButton onClick={handleLoadMore} disabled={isBusy} busy={isBusy} />
      ) : null}
    </section>
  );
}

export function HomeExplorer({ initialShows, initialPage }: HomeExplorerProps) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <HomeExplorerContent initialShows={initialShows} initialPage={initialPage} />
    </QueryClientProvider>
  );
}
