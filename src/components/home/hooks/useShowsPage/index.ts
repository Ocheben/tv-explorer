"use client";

import { useQuery } from "@tanstack/react-query";
import type { QueryFunctionContext, UseQueryOptions } from "@tanstack/react-query";
import type { ShowListItem } from "@/lib/tvmaze/types";

const fetchShowsPage = async (
  page: number,
  signal?: QueryFunctionContext["signal"],
): Promise<ShowListItem[]> => {
  const response = await fetch(`/api/shows?page=${page}`, { signal });

  if (!response.ok) {
    throw new Error(`Failed to load shows page ${page}`);
  }

  const shows: ShowListItem[] = await response.json();
  return shows;
};

type UseShowsPageParams = {
  page: number;
  initialData?: ShowListItem[];
  enabled?: boolean;
};

export function useShowsPage({
  page,
  initialData,
  enabled = true,
}: UseShowsPageParams) {
  const queryOptions: UseQueryOptions<
    ShowListItem[],
    Error,
    ShowListItem[],
    ["shows-page", number]
  > = {
    queryKey: ["shows-page", page],
    queryFn: ({ signal }) => fetchShowsPage(page, signal),
    initialData,
    enabled,
    staleTime: 2 * 60 * 1000,
  };

  return useQuery(queryOptions);
}

export { fetchShowsPage };
