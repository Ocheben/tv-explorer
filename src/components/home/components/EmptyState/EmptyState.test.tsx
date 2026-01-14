import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { EmptyState } from ".";

describe("EmptyState", () => {
  it("renders guidance text", () => {
    render(<EmptyState />);
    expect(screen.getByText("No shows found")).toBeInTheDocument();
    expect(screen.getByText("Try a different search or genre.")).toBeInTheDocument();
  });
});
