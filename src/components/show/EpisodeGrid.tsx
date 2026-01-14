import type { Episode } from "@/lib/tvmaze/types";
import { EpisodeCard } from "./EpisodeCard";

type EpisodeGridProps = {
  episodes: Episode[];
};

export function EpisodeGrid({ episodes }: EpisodeGridProps) {
  if (!episodes.length) {
    return (
      <p className="rounded-2xl border border-slate-800/70 bg-slate-950/70 p-6 text-sm text-slate-300">
        No episodes available for this season.
      </p>
    );
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {episodes.map((episode) => (
        <EpisodeCard key={episode.id} episode={episode} />
      ))}
    </div>
  );
}
