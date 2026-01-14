import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { StatusBar } from ".";

describe("StatusBar", () => {
  it("shows count, mode, and selected genre", () => {
    render(<StatusBar count={2} mode="all" selectedGenre="Drama" isBusy={false} />);
    expect(screen.getByText("2")).toBeInTheDocument();
    expect(screen.getByText("All")).toBeInTheDocument();
    expect(screen.getByText("Drama")).toBeInTheDocument();
  });

  it("shows loading indicator when busy", () => {
    render(<StatusBar count={1} mode="search" selectedGenre={null} isBusy={true} />);
    expect(screen.getByText(/loading/i)).toBeInTheDocument();
  });
});
