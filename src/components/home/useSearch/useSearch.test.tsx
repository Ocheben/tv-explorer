import React from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { useSearch } from ".";
import type { ShowListItem } from "@/lib/tvmaze/types";

describe("useSearch", () => {
  it("debounces input and fetches results", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () =>
        [{ id: 99, name: "Hook Result", genres: ["Drama"] }] satisfies ShowListItem[],
    });
    global.fetch = fetchMock as unknown as typeof fetch;

    const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );

    const { result, rerender } = renderHook(({ query }) => useSearch(query), {
      initialProps: { query: "" },
      wrapper,
    });

    rerender({ query: "ab" });

    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1), { timeout: 2000 });

    expect(result.current.debouncedQuery).toBe("ab");
    expect(result.current.results[0]?.name).toBe("Hook Result");
  });
});
