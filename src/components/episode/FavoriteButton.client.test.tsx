import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { FavoriteButton } from "./FavoriteButton.client";

const toggleFavoriteAction = vi.hoisted(() => vi.fn());

vi.mock("@/lib/favorites/actions", () => ({
  toggleFavoriteAction,
}));

describe("FavoriteButton", () => {
  it("renders non-favorited state by default", () => {
    render(<FavoriteButton episodeId={1} initialFavorites={[]} />);
    const button = screen.getByRole("button", { name: /add to favorites/i });
    expect(button).toBeInTheDocument();
    expect(button).toHaveAttribute("aria-pressed", "false");
  });

  it("toggles to favorited after click", async () => {
    toggleFavoriteAction.mockResolvedValue([1]);

    render(<FavoriteButton episodeId={1} initialFavorites={[]} />);
    const button = screen.getByRole("button", { name: /add to favorites/i });

    const user = userEvent.setup();
    await user.click(button);

    await waitFor(() => expect(toggleFavoriteAction).toHaveBeenCalledWith(1));
    await waitFor(() =>
      expect(screen.getByRole("button", { name: /favorited/i })).toHaveAttribute(
        "aria-pressed",
        "true",
      ),
    );
  });
});
