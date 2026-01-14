import { useEffect } from "react";

type UseSearchShortcutsParams = {
  query: string;
  selectedGenre: string | null;
  genreInputId: string;
  focusSearchInput: () => void;
  clearSearchAndFilters: () => void;
  setLiveMessage: (message: string) => void;
};

const isFormFieldActive = () =>
  document.activeElement instanceof HTMLInputElement ||
  document.activeElement instanceof HTMLTextAreaElement;

export function useSearchShortcuts({
  query,
  selectedGenre,
  genreInputId,
  focusSearchInput,
  clearSearchAndFilters,
  setLiveMessage,
}: UseSearchShortcutsParams) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "/" && !event.metaKey && !event.ctrlKey && !event.altKey) {
        if (isFormFieldActive()) return;
        event.preventDefault();
        focusSearchInput();
        return;
      }

      if ((event.key === "k" || event.key === "K") && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        focusSearchInput();
        return;
      }

      if (
        (event.key === "g" || event.key === "G") &&
        event.shiftKey &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey
      ) {
        event.preventDefault();
        const genreInput = document.getElementById(genreInputId) as HTMLInputElement | null;
        genreInput?.focus();
        setLiveMessage("Genre select focused. Use arrows to choose a genre.");
        return;
      }

      if (event.key === "Escape") {
        if (query.length === 0 && !selectedGenre) return;
        event.preventDefault();
        clearSearchAndFilters();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [clearSearchAndFilters, focusSearchInput, genreInputId, query, selectedGenre, setLiveMessage]);
}
