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
        className="focus-ring inline-flex items-center gap-2 rounded-lg bg-teal-500 px-5 py-3 text-sm font-semibold text-black shadow transition hover:bg-teal-400 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {busy ? "Loading…" : "Load more"}
      </button>
    </div>
  );
}
