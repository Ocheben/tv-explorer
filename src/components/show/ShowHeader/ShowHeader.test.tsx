import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ShowHeader } from ".";

describe("ShowHeader", () => {
  it("renders name, genres, and summary", () => {
    render(
      <ShowHeader
        show={{
          id: 1,
          name: "Test Show",
          genres: ["Drama", "Comedy"],
          summaryText: "Summary",
        }}
      />,
    );

    expect(screen.getByText("Test Show")).toBeInTheDocument();
    expect(screen.getByText("Drama")).toBeInTheDocument();
    expect(screen.getByText("Summary")).toBeInTheDocument();
  });
});
