import React from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import { useShowsPage } from ".";
import type { ShowListItem } from "@/lib/tvmaze/types";

const wrapper = (client: QueryClient) => {
  const Wrapper = ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={client}>{children}</QueryClientProvider>
  );
  Wrapper.displayName = "UseShowsPageTestWrapper";
  return Wrapper;
};

describe("useShowsPage", () => {
  let originalFetch: typeof global.fetch;

  beforeEach(() => {
    originalFetch = global.fetch;
  });

  afterEach(() => {
    global.fetch = originalFetch;
  });

  it("fetches shows for the requested page", async () => {
    const mockShows = [{ id: 1, name: "Page Show", genres: [] }] satisfies ShowListItem[];
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => mockShows,
    });
    global.fetch = fetchMock as unknown as typeof fetch;

    const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    const { result } = renderHook(() => useShowsPage({ page: 2 }), {
      wrapper: wrapper(queryClient),
    });

    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
    expect(fetchMock).toHaveBeenCalledWith("/api/shows?page=2", expect.any(Object));
    await waitFor(() => expect(result.current.data).toEqual(mockShows));
  });

  it("returns initialData immediately", async () => {
    const initialData = [{ id: 9, name: "Initial Show", genres: [] }] satisfies ShowListItem[];
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => [],
    });
    global.fetch = fetchMock as unknown as typeof fetch;

    const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    const { result } = renderHook(() => useShowsPage({ page: 0, initialData }), {
      wrapper: wrapper(queryClient),
    });

    expect(result.current.data).toEqual(initialData);
  });
});
