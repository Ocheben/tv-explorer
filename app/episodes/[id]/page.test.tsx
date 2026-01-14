import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import EpisodePage from "./page";

const getFavoritesAction = vi.hoisted(() => vi.fn());
const getEpisodeById = vi.hoisted(() => vi.fn());
const notFound = vi.hoisted(() =>
  vi.fn(() => {
    const error = new Error("notFound");
    throw error;
  }),
);

vi.mock("next/navigation", () => ({ notFound }));

vi.mock("@/lib/favorites/actions", () => ({
  getFavoritesAction,
}));

vi.mock("@/lib/tvmaze/queries", () => ({
  getEpisodeById,
}));

vi.mock("@/components/episode/FavoriteButton.client", () => ({
  FavoriteButton: () => <button type="button">fav</button>,
}));

describe("app/episodes/[id]/page", () => {
  it("renders episode page with favorites", async () => {
    getFavoritesAction.mockResolvedValue([1]);
    getEpisodeById.mockResolvedValue({
      id: 1,
      name: "Episode A",
      summaryText: "Summary",
      image: null,
      showId: 5,
      season: 1,
      number: 2,
      airdate: "2011-09-29",
      runtime: 60,
    });

    const ui = await EpisodePage({ params: Promise.resolve({ id: "1" }) });
    render(ui);

    expect(getFavoritesAction).toHaveBeenCalled();
    expect(screen.getByRole("heading", { name: "Episode A" })).toBeInTheDocument();
    expect(screen.getByText("Summary")).toBeInTheDocument();
    expect(screen.getByText(/Season 1 • Episode 2/)).toBeInTheDocument();
    expect(screen.getByText(/Thursday, September 29, 2011/)).toBeInTheDocument();
    expect(screen.getByText(/60 minutes/)).toBeInTheDocument();
  });

  it("calls notFound on invalid episode id", async () => {
    await expect(EpisodePage({ params: Promise.resolve({ id: "-1" }) })).rejects.toThrowError();
    expect(notFound).toHaveBeenCalled();
  });

  it("calls notFound when episode fetch fails", async () => {
    getFavoritesAction.mockResolvedValue([]);
    getEpisodeById.mockRejectedValue(new Error("fail"));

    await expect(EpisodePage({ params: Promise.resolve({ id: "3" }) })).rejects.toThrowError();
    expect(notFound).toHaveBeenCalled();
  });
});
