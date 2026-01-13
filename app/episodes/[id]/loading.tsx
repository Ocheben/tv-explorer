export default function EpisodeLoading() {
  return (
    <div className="space-y-8">
      <div className="inline-flex h-5 w-32 animate-pulse rounded-full bg-zinc-800/70" />

      <article className="grid gap-6 rounded-2xl border border-zinc-800 bg-zinc-950/60 p-6 shadow-lg ring-1 ring-zinc-900 md:grid-cols-[320px,1fr]">
        <div className="relative aspect-video overflow-hidden rounded-xl bg-gradient-to-br from-zinc-900 to-zinc-950 md:aspect-[3/4]">
          <div className="absolute inset-0 animate-pulse bg-zinc-800/50" />
        </div>

        <div className="space-y-4">
          <div className="space-y-3">
            <div className="h-3 w-20 animate-pulse rounded-full bg-zinc-800/70" />
            <div className="h-8 w-2/3 animate-pulse rounded-lg bg-zinc-800/70" />
          </div>
          <div className="space-y-2">
            <div className="h-4 w-full animate-pulse rounded bg-zinc-800/70" />
            <div className="h-4 w-11/12 animate-pulse rounded bg-zinc-800/70" />
            <div className="h-4 w-3/4 animate-pulse rounded bg-zinc-800/70" />
          </div>
        </div>
      </article>
    </div>
  );
}
