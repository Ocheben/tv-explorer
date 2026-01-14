"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { QueryClient, QueryClientProvider, useQueryClient } from "@tanstack/react-query";
import type { ShowListItem } from "@/lib/tvmaze/types";
import { ShowGrid } from "@/components/show/ShowGrid";
import { VisuallyHidden } from "@/components/ui/VisuallyHidden";
import { useSearch } from "./hooks/useSearch";
import { useSearchShortcuts } from "./hooks/useSearchShortcuts";
import { useShowsPage, fetchShowsPage } from "./hooks/useShowsPage";
import { SearchBar } from "./components/SearchBar";
import { GenreSelect } from "./components/GenreSelect";
import { StatusBar } from "./components/StatusBar";
import { EmptyState } from "./components/EmptyState";
import { LoadMoreButton } from "./components/LoadMoreButton";
import { ExplorerHeader } from "./components/ExplorerHeader";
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

function HomeExplorerContent({ initialShows, initialPage }: HomeExplorerProps) {
  const [query, setQuery] = useState<string>("");
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null);
  const [page, setPage] = useState<number>(initialPage);
  const [liveMessage, setLiveMessage] = useState<string>("Browsing all shows.");

  const searchInputRef = useRef<HTMLInputElement>(null);
  const genreInputId = "genre-select-input";
  const queryClient = useQueryClient();

  const { isSearchEnabled, isSearching, results: searchResults } = useSearch(query);
  const { isFetching: isFetchingPage, isError: isPageError, refetch } = useShowsPage({
    page,
    initialData: page === 0 ? initialShows : undefined,
  });

  const mode: Mode = isSearchEnabled ? "search" : "all";

  const focusSearchInput = useCallback(() => {
    searchInputRef.current?.focus();
    setLiveMessage("Search focused. Type to search shows.");
  }, []);

  const clearSearchAndFilters = useCallback(() => {
    setQuery("");
    setSelectedGenre(null);
    setLiveMessage("Search and genre filters cleared.");
  }, []);

  const loadedPages = useMemo(() => {
    const pages: ShowListItem[][] = [];
    for (let i = 0; i <= page; i += 1) {
      const data = queryClient.getQueryData<ShowListItem[]>(["shows-page", i]);
      if (data) {
        pages.push(data);
      }
    }
    return pages;
  }, [page, queryClient]);

  const allShows = useMemo(() => dedupeById(loadedPages.flat()), [loadedPages]);

  const genreSource = mode === "search" ? searchResults : allShows;
  const safeSelectedGenre = useMemo(() => {
    if (!selectedGenre) return null;
    const genreExists = genreSource.some((show) => show.genres.includes(selectedGenre));
    return genreExists ? selectedGenre : null;
  }, [genreSource, selectedGenre]);

  useSearchShortcuts({
    query,
    selectedGenre: safeSelectedGenre,
    genreInputId,
    focusSearchInput,
    clearSearchAndFilters,
    setLiveMessage,
  });

  const availableGenres = useMemo(() => {
    const genres = new Set<string>();
    genreSource.forEach((show) => {
      show.genres.forEach((genre) => genres.add(genre));
    });
    return Array.from(genres).sort((a, b) => a.localeCompare(b));
  }, [genreSource]);

  const displayedShows = useMemo(
    () => filterByGenre(genreSource, safeSelectedGenre),
    [genreSource, safeSelectedGenre],
  );

  const handleGenreChange = (value: string | null) => {
    setSelectedGenre(value);
  };

  useEffect(() => {
    if (isPageError) {
      console.error(`Failed to load shows page ${page}`);
    }
  }, [isPageError, page]);

  const handleLoadMore = () => {
    if (mode !== "all") return;
    const nextPage = page + 1;
    void queryClient
      .prefetchQuery({
        queryKey: ["shows-page", nextPage],
        queryFn: ({ signal }) => fetchShowsPage(nextPage, signal),
      })
      .then(() => setPage(nextPage));
    if (isPageError) {
      void refetch();
    }
  };

  const handleClearSearch = () => {
    clearSearchAndFilters();
  };

  const isBusy = mode === "search" ? isSearching : isFetchingPage && page > 0;

  return (
    <section
      id="explore"
      className="space-y-6 rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-2xl backdrop-blur sm:space-y-8 sm:p-8"
    >
          <ExplorerHeader mode={mode} selectedGenre={safeSelectedGenre} />

      <div className="flex flex-col gap-4 lg:flex-row lg:items-end">
        <div className="flex-1">
          <SearchBar
            query={query}
            onQueryChange={setQuery}
            onClear={handleClearSearch}
            inputRef={searchInputRef}
          />
        </div>

        <div className="w-full lg:w-64">
          <GenreSelect
            genres={availableGenres}
            selectedGenre={safeSelectedGenre}
            onChange={handleGenreChange}
            inputId={genreInputId}
          />
        </div>
      </div>

      <StatusBar
        count={displayedShows.length}
        mode={mode}
        selectedGenre={safeSelectedGenre}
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
