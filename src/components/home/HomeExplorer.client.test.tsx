import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { HomeExplorer } from "./HomeExplorer.client";
import type { ShowListItem } from "@/lib/tvmaze/types";

const mockUseSearch = vi.fn();
vi.mock("./hooks/useSearch", () => ({
  useSearch: (...args: [string]) => mockUseSearch(...args),
}));

const renderHome = (shows: ShowListItem[] = [], initialPage = 0) =>
  render(<HomeExplorer initialShows={shows} initialPage={initialPage} />);

describe("HomeExplorer", () => {
  beforeEach(() => {
    mockUseSearch.mockReturnValue({
      debouncedQuery: "",
      isSearchEnabled: false,
      results: [],
      isSearching: false,
    });
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it("triggers search hook when typing and renders results", async () => {
    const user = userEvent.setup();
    mockUseSearch.mockReturnValue({
      debouncedQuery: "ab",
      isSearchEnabled: true,
      isSearching: false,
      results: [{ id: 2, name: "Search Hit", genres: ["Drama"] }],
    });

    renderHome([{ id: 1, name: "Starter", genres: ["Comedy"] }]);

    const input = screen.getByLabelText("Search shows by title");
    await user.type(input, "ab");

    expect(mockUseSearch).toHaveBeenLastCalledWith("ab");
    expect(screen.getByText("Search Hit")).toBeInTheDocument();
  });

  it("filters by selected genre", async () => {
    const user = userEvent.setup();

    renderHome([
      { id: 1, name: "Drama Show", genres: ["Drama"] },
      { id: 2, name: "Comedy Show", genres: ["Comedy"] },
    ]);

    const combobox = screen.getByRole("combobox");
    await user.selectOptions(combobox, ["Drama"]);

    expect(screen.getByText("Drama Show")).toBeInTheDocument();
    expect(screen.queryByText("Comedy Show")).not.toBeInTheDocument();
  });

  it("appends shows when loading more and dedupes by id", async () => {
    const user = userEvent.setup();

    const fetchMock = vi.fn(async (url: RequestInfo | URL) => {
      if (typeof url === "string" && url.includes("page=1")) {
        return {
          ok: true,
          json: async () => [
            { id: 1, name: "Starter", genres: ["Comedy"] },
            { id: 2, name: "New Show", genres: ["Drama"] },
          ] satisfies ShowListItem[],
        };
      }
      return { ok: true, json: async () => [] };
    });
    global.fetch = fetchMock as unknown as typeof fetch;

    renderHome([{ id: 1, name: "Starter", genres: ["Comedy"] }]);

    await user.click(screen.getByRole("button", { name: /load more/i }));

    await waitFor(() => expect(fetchMock).toHaveBeenCalled());
    await waitFor(() => expect(screen.getAllByText("Starter")).toHaveLength(1));
    expect(screen.getByText("New Show")).toBeInTheDocument();
  });
});
