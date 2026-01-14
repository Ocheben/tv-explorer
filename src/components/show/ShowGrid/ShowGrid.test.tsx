import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ShowGrid } from ".";

describe("ShowGrid", () => {
  it("renders a card for each show", () => {
    render(
      <ShowGrid
        shows={[
          { id: 1, name: "One", genres: [] },
          { id: 2, name: "Two", genres: [] },
        ]}
      />,
    );
    expect(screen.getByText("One")).toBeInTheDocument();
    expect(screen.getByText("Two")).toBeInTheDocument();
  });
});
