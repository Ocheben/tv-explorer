import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ShowEpisodesSection } from "./ShowEpisodesSection.client";

const baseEpisodes = [
  { id: 1, name: "Episode One", season: 1, number: 1, summaryText: "First" },
  { id: 2, name: "Episode Two", season: 1, number: 2, summaryText: "Second" },
  { id: 3, name: "Episode Three", season: 2, number: 1, summaryText: "Third" },
];

describe("ShowEpisodesSection", () => {
  it("renders season tabs and filters by selected season", () => {
    render(<ShowEpisodesSection episodes={baseEpisodes} />);

    expect(screen.getByRole("button", { name: "Season 1" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Season 2" })).toBeInTheDocument();

    expect(screen.getByText("Episode One")).toBeInTheDocument();
    expect(screen.getByText("Episode Two")).toBeInTheDocument();
    expect(screen.queryByText("Episode Three")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Season 2" }));

    expect(screen.getByText("Episode Three")).toBeInTheDocument();
    expect(screen.queryByText("Episode One")).not.toBeInTheDocument();
  });
});
