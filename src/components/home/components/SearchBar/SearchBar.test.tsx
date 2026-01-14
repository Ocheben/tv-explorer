import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { SearchBar } from ".";

describe("SearchBar", () => {
  it("calls onQueryChange when typing", async () => {
    const onQueryChange = vi.fn();
    render(
      <SearchBar
        query=""
        onQueryChange={onQueryChange}
        onClear={() => {}}
        inputRef={{ current: null }}
      />,
    );

    const user = userEvent.setup();
    await user.type(screen.getByLabelText("Search shows by title"), "ab");
    expect(onQueryChange).toHaveBeenCalled();
  });

  it("calls onClear when clicking clear button", async () => {
    const onClear = vi.fn();
    render(
      <SearchBar
        query="abc"
        onQueryChange={() => {}}
        onClear={onClear}
        inputRef={{ current: null }}
      />,
    );

    const user = userEvent.setup();
    await user.click(screen.getByRole("button", { name: /clear/i }));
    expect(onClear).toHaveBeenCalled();
  });
});
