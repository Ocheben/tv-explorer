import Link from "next/link";
import type { Episode } from "@/lib/tvmaze/types";

type EpisodeListProps = {
  episodes: Episode[];
};

export function EpisodeList({ episodes }: EpisodeListProps) {
  return (
    <ul className="divide-y divide-zinc-800 rounded-xl border border-zinc-800 bg-zinc-950/60">
      {episodes.map((episode) => {
        const code =
          typeof episode.season === "number" && typeof episode.number === "number"
            ? `S${String(episode.season).padStart(2, "0")}E${String(episode.number).padStart(2, "0")}`
            : null;

        return (
          <li key={episode.id}>
            <Link
              href={`/episodes/${episode.id}`}
              className="focus-ring flex items-start justify-between gap-4 p-4 transition hover:bg-zinc-900/60"
            >
              <div className="space-y-1">
                {code ? <p className="text-sm font-semibold text-teal-300">{code}</p> : null}
                <p className="text-base font-medium text-zinc-100">{episode.name}</p>
              </div>
              {episode.image?.medium ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={episode.image.medium}
                  alt={episode.name}
                  className="h-20 w-36 rounded-lg object-cover"
                />
              ) : null}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
