type LoadMoreButtonProps = {
  onClick: () => void;
  disabled: boolean;
  busy: boolean;
};

export function LoadMoreButton({ onClick, disabled, busy }: LoadMoreButtonProps) {
  return (
    <div className="flex justify-center">
      <button
        type="button"
        onClick={onClick}
        disabled={disabled}
        aria-busy={busy}
        className="focus-ring inline-flex items-center gap-2 rounded-xl border border-teal-400/40 bg-gradient-to-r from-teal-500 to-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-teal-500/30 transition hover:from-teal-400 hover:to-cyan-400 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {busy ? "Loading…" : "Load more"}
      </button>
    </div>
  );
}
