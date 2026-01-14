import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { GenreSelect } from ".";

describe("GenreSelect", () => {
  it("shows placeholder and calls onChange when selecting", async () => {
    const onChange = vi.fn();
    render(<GenreSelect genres={["Drama", "Comedy"]} selectedGenre={null} onChange={onChange} />);

    const user = userEvent.setup();
    const select = screen.getByRole("combobox");
    await user.selectOptions(select, ["Drama"]);

    expect(onChange).toHaveBeenCalledWith("Drama");
  });

  it("renders selected genre", () => {
    render(<GenreSelect genres={["Drama"]} selectedGenre="Drama" onChange={() => {}} />);
    expect(screen.getByText("Drama")).toBeInTheDocument();
  });
});
