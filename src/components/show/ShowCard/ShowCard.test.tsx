import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ShowCard } from ".";
import type { ShowListItem } from "@/lib/tvmaze/types";

const baseShow: ShowListItem = {
  id: 1,
  name: "Example",
  genres: ["Drama"],
};

describe("ShowCard", () => {
  it("renders name and genres", () => {
    render(<ShowCard show={baseShow} />);
    expect(screen.getByText("Example")).toBeInTheDocument();
    expect(screen.getByText("Drama")).toBeInTheDocument();
  });

  it("renders initial when no image", () => {
    render(<ShowCard show={baseShow} />);
    expect(screen.getByText("E")).toBeInTheDocument();
  });
});
