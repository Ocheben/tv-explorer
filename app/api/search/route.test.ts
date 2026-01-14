import { describe, expect, it, vi } from "vitest";
import { GET } from "./route";

const searchShows = vi.hoisted(() => vi.fn());

vi.mock("@/lib/tvmaze/queries", () => ({
  searchShows,
}));

const makeRequest = (url: string) => ({
  nextUrl: new URL(url),
});

describe("GET /api/search", () => {
  it("returns 400 for invalid query", async () => {
    const res = await GET(makeRequest("http://localhost/api/search?q=a"));
    expect(res.status).toBe(400);
    const body = await res.json();
    expect(body).toEqual({ error: "Invalid search query" });
    expect(searchShows).not.toHaveBeenCalled();
  });

  it("returns results for valid query", async () => {
    searchShows.mockResolvedValue([{ id: 1, name: "Show", genres: [] }]);

    const res = await GET(makeRequest("http://localhost/api/search?q=abc"));
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body[0].name).toBe("Show");
    expect(searchShows).toHaveBeenCalledWith("abc");
  });
});
