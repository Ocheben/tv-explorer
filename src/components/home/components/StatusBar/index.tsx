import type { Mode } from "../../types";

type StatusBarProps = {
  count: number;
  mode: Mode;
  selectedGenre: string | null;
  isBusy: boolean;
};

export function StatusBar({ count, mode, selectedGenre, isBusy }: StatusBarProps) {
  return (
    <div className="flex items-center justify-between text-sm text-zinc-400">
      <div className="flex items-center gap-2">
        <span className="inline-flex items-center gap-1 rounded-full bg-zinc-900 px-3 py-1 text-xs font-semibold text-zinc-200">
          {count} <span className="text-zinc-500">{count === 1 ? "show" : "shows"}</span>
        </span>
        <span className="rounded-full bg-zinc-900 px-3 py-1 text-xs font-semibold text-zinc-200">
          {mode === "search" ? "Search" : "All"}
        </span>
        {selectedGenre ? (
          <span className="rounded-full bg-teal-950 px-3 py-1 text-xs font-semibold text-teal-200">
            {selectedGenre}
          </span>
        ) : null}
      </div>
      {isBusy ? <span className="animate-pulse text-xs text-teal-200">Loading...</span> : null}
    </div>
  );
}
