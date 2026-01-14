import { describe, expect, it, vi } from "vitest";
import { GET } from "./route";

const getShowsPage = vi.hoisted(() => vi.fn());

vi.mock("@/lib/tvmaze/queries", () => ({
  getShowsPage,
}));

const makeRequest = (url: string) => ({
  nextUrl: new URL(url),
});

describe("GET /api/shows", () => {
  it("returns 400 for invalid page param", async () => {
    const res = await GET(makeRequest("http://localhost/api/shows?page=NaN"));
    expect(res.status).toBe(400);
    const body = await res.json();
    expect(body).toEqual({ error: "Invalid page parameter" });
    expect(getShowsPage).not.toHaveBeenCalled();
  });

  it("returns shows for valid page", async () => {
    getShowsPage.mockResolvedValue([{ id: 1, name: "Show", genres: [] }]);

    const res = await GET(makeRequest("http://localhost/api/shows?page=2"));
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body[0].id).toBe(1);
    expect(getShowsPage).toHaveBeenCalledWith(2);
  });
});
