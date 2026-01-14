import type { Mode } from "../../types";

type StatusBarProps = {
  count: number;
  mode: Mode;
  selectedGenre: string | null;
  isBusy: boolean;
};

export function StatusBar({ count, mode, selectedGenre, isBusy }: StatusBarProps) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-slate-800 bg-slate-950/70 p-4 text-sm text-slate-300 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1 rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs font-semibold text-slate-100">
          {count} <span className="text-slate-400">{count === 1 ? "show" : "shows"}</span>
        </span>
        <span className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs font-semibold text-slate-100">
          {mode === "search" ? "Search" : "All"}
        </span>
        {selectedGenre ? (
          <span className="rounded-full border border-teal-300/40 bg-teal-500/15 px-3 py-1 text-xs font-semibold text-teal-100">
            {selectedGenre}
          </span>
        ) : null}
      </div>
      {isBusy ? (
        <span className="inline-flex items-center gap-2 text-xs text-teal-100">
          <span className="h-2 w-2 animate-pulse rounded-full bg-teal-300" />
          Loading…
        </span>
      ) : null}
    </div>
  );
}
