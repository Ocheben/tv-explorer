import type { Mode } from "../types";

type ExplorerHeaderProps = {
  mode: Mode;
  selectedGenre: string | null;
};

export function ExplorerHeader({ mode, selectedGenre }: ExplorerHeaderProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="space-y-1.5">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-teal-200">Explore</p>
        <h2 className="text-2xl font-semibold text-slate-50">Browse the catalog</h2>
        <p className="text-sm text-slate-400">
          Search by title, filter by genre, and load more results from TVMaze.
        </p>
      </div>
      <div className="flex items-center gap-2 text-xs text-slate-300">
        <span className="rounded-full border border-slate-700 bg-slate-800 px-3 py-1">
          Showing: {mode === "search" ? "Search" : "All"}
        </span>
        {selectedGenre ? (
          <span className="rounded-full border border-teal-400/40 bg-teal-500/15 px-3 py-1 text-teal-100">
            {selectedGenre}
          </span>
        ) : null}
      </div>
    </div>
  );
}
