export function EmptyState() {
  return (
    <div className="rounded-xl border border-dashed border-zinc-800 bg-zinc-900/60 p-8 text-center text-zinc-300">
      <p className="text-lg font-semibold text-zinc-100">No shows found</p>
      <p className="text-sm text-zinc-400">Try a different search or genre.</p>
    </div>
  );
}
