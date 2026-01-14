import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import ShowPage from "./page";

const getShowById = vi.hoisted(() => vi.fn());
const getShowEpisodes = vi.hoisted(() => vi.fn());
const notFound = vi.hoisted(() =>
  vi.fn(() => {
    const error = new Error("notFound");
    throw error;
  }),
);

vi.mock("next/navigation", () => ({ notFound }));

vi.mock("@/lib/tvmaze/queries", () => ({
  getShowById,
  getShowEpisodes,
}));

vi.mock("@/components/show/ShowHeader", () => ({
  ShowHeader: ({ show }: { show: { name: string } }) => <div>Show: {show.name}</div>,
}));

vi.mock("@/components/show/EpisodeList", () => ({
  EpisodeList: ({ episodes }: { episodes: Array<{ name: string }> }) => (
    <ul>
      {episodes.map((ep) => (
        <li key={ep.name}>{ep.name}</li>
      ))}
    </ul>
  ),
}));

describe("app/shows/[id]/page", () => {
  it("renders show page when id is valid", async () => {
    getShowById.mockResolvedValue({ id: 1, name: "Show A", genres: [] });
    getShowEpisodes.mockResolvedValue([{ id: 1, name: "Pilot" }]);

    const ui = await ShowPage({ params: Promise.resolve({ id: "1" }) });
    render(ui);

    expect(screen.getByText("Show: Show A")).toBeInTheDocument();
    expect(screen.getByText("Pilot")).toBeInTheDocument();
  });

  it("calls notFound on invalid show id", async () => {
    await expect(ShowPage({ params: Promise.resolve({ id: "abc" }) })).rejects.toThrowError();
    expect(notFound).toHaveBeenCalled();
  });

  it("calls notFound when show fetch fails", async () => {
    getShowById.mockRejectedValue(new Error("fail"));
    getShowEpisodes.mockResolvedValue([]);

    await expect(ShowPage({ params: Promise.resolve({ id: "2" }) })).rejects.toThrowError();
    expect(notFound).toHaveBeenCalled();
  });
});
