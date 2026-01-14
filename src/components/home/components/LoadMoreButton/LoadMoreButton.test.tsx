import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { LoadMoreButton } from ".";

describe("LoadMoreButton", () => {
  it("calls onClick when enabled", async () => {
    const onClick = vi.fn();
    render(<LoadMoreButton onClick={onClick} disabled={false} busy={false} />);
    const user = userEvent.setup();
    await user.click(screen.getByRole("button", { name: /load more/i }));
    expect(onClick).toHaveBeenCalled();
  });

  it("shows loading state when busy", () => {
    render(<LoadMoreButton onClick={() => {}} disabled={true} busy={true} />);
    const btn = screen.getByRole("button", { name: /loading/i });
    expect(btn).toHaveAttribute("aria-busy", "true");
    expect(btn).toBeDisabled();
  });
});
