import { renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { useSearchShortcuts } from ".";

const createKeyboardEvent = (key: string, options: KeyboardEventInit = {}) =>
  new KeyboardEvent("keydown", { key, ...options });

describe("useSearchShortcuts", () => {
  it("focuses search on / when not in a form field", () => {
    const focusSearchInput = vi.fn();
    const clearSearchAndFilters = vi.fn();
    const setLiveMessage = vi.fn();

    renderHook(() =>
      useSearchShortcuts({
        query: "",
        selectedGenre: null,
        genreInputId: "genre-select-input",
        focusSearchInput,
        clearSearchAndFilters,
        setLiveMessage,
      }),
    );

    window.dispatchEvent(createKeyboardEvent("/"));

    expect(focusSearchInput).toHaveBeenCalledTimes(1);
  });

  it("does not focus search on / when a form field is active", () => {
    const focusSearchInput = vi.fn();
    const clearSearchAndFilters = vi.fn();
    const setLiveMessage = vi.fn();
    const input = document.createElement("input");
    document.body.appendChild(input);
    input.focus();

    renderHook(() =>
      useSearchShortcuts({
        query: "",
        selectedGenre: null,
        genreInputId: "genre-select-input",
        focusSearchInput,
        clearSearchAndFilters,
        setLiveMessage,
      }),
    );

    window.dispatchEvent(createKeyboardEvent("/"));

    expect(focusSearchInput).not.toHaveBeenCalled();
  });

  it("focuses genre select on Shift+G and announces", () => {
    const focusSearchInput = vi.fn();
    const clearSearchAndFilters = vi.fn();
    const setLiveMessage = vi.fn();
    const select = document.createElement("input");
    select.id = "genre-select-input";
    document.body.appendChild(select);

    renderHook(() =>
      useSearchShortcuts({
        query: "",
        selectedGenre: null,
        genreInputId: "genre-select-input",
        focusSearchInput,
        clearSearchAndFilters,
        setLiveMessage,
      }),
    );

    window.dispatchEvent(createKeyboardEvent("g", { shiftKey: true }));

    expect(document.activeElement).toBe(select);
    expect(setLiveMessage).toHaveBeenCalledWith(
      "Genre select focused. Use arrows to choose a genre.",
    );
  });

  it("clears search and filters on Escape when something is set", () => {
    const focusSearchInput = vi.fn();
    const clearSearchAndFilters = vi.fn();
    const setLiveMessage = vi.fn();

    renderHook(() =>
      useSearchShortcuts({
        query: "abc",
        selectedGenre: "Drama",
        genreInputId: "genre-select-input",
        focusSearchInput,
        clearSearchAndFilters,
        setLiveMessage,
      }),
    );

    window.dispatchEvent(createKeyboardEvent("Escape"));

    expect(clearSearchAndFilters).toHaveBeenCalledTimes(1);
  });

  it("does nothing on Escape when nothing is set", () => {
    const focusSearchInput = vi.fn();
    const clearSearchAndFilters = vi.fn();
    const setLiveMessage = vi.fn();

    renderHook(() =>
      useSearchShortcuts({
        query: "",
        selectedGenre: null,
        genreInputId: "genre-select-input",
        focusSearchInput,
        clearSearchAndFilters,
        setLiveMessage,
      }),
    );

    window.dispatchEvent(createKeyboardEvent("Escape"));

    expect(clearSearchAndFilters).not.toHaveBeenCalled();
  });
});
