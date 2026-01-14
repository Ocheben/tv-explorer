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

describe("app/shows/[id]/page", () => {
  it("renders show page when id is valid", async () => {
    getShowById.mockResolvedValue({ id: 1, name: "Show A", genres: [], summaryText: "Summary" });
    getShowEpisodes.mockResolvedValue([{ id: 1, name: "Pilot", season: 1, number: 1 }]);

    const ui = await ShowPage({ params: Promise.resolve({ id: "1" }) });
    render(ui);

    expect(screen.getByText("Show A")).toBeInTheDocument();
    expect(screen.getByText("Summary")).toBeInTheDocument();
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
