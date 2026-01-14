import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { EpisodeList } from ".";

describe("EpisodeList", () => {
  it("renders episodes with codes and names", () => {
    render(
      <EpisodeList
        episodes={[
          { id: 1, name: "Pilot", season: 1, number: 1 },
          { id: 2, name: "Finale", season: 2, number: 10 },
        ]}
      />,
    );

    expect(screen.getByText("S01E01")).toBeInTheDocument();
    expect(screen.getByText("Pilot")).toBeInTheDocument();
    expect(screen.getByText("Finale")).toBeInTheDocument();
  });
});
