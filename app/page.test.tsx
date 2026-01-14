import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import HomePage from "./page";

const getShowsPage = vi.hoisted(() => vi.fn());

vi.mock("@/lib/tvmaze/queries", () => ({
  getShowsPage,
}));

describe("app/page", () => {
  it("renders home page with initial shows", async () => {
    getShowsPage.mockResolvedValue([{ id: 1, name: "Home Show", genres: [] }]);

    const ui = await HomePage();
    render(ui);

    expect(getShowsPage).toHaveBeenCalledWith(0);
    expect(screen.getByText(/discover your next series/i)).toBeInTheDocument();
  });
});
