import Image from "next/image";
import Link from "next/link";
import type { Episode } from "@/lib/tvmaze/types";

type EpisodeListProps = {
  episodes: Episode[];
};

const formatEpisodeCode = (episode: Episode): string | null => {
  const season = typeof episode.season === "number" ? episode.season : null;
  const number = typeof episode.number === "number" ? episode.number : null;

  if (season && number) {
    return `S${String(season).padStart(2, "0")}E${String(number).padStart(2, "0")}`;
  }
  if (season) return `Season ${season}`;
  return null;
};

export function EpisodeList({ episodes }: EpisodeListProps) {
  return (
    <ul className="space-y-3">
      {episodes.map((episode) => {
        const code = formatEpisodeCode(episode);
        const imageSrc = episode.image?.medium ?? episode.image?.original ?? null;
        const title = code ? `${code} — ${episode.name}` : episode.name;
        const description = episode.summaryText ?? "No summary available.";

        return (
          <li key={episode.id}>
            <Link
              href={`/episodes/${episode.id}`}
              className="group flex gap-4 rounded-2xl border border-zinc-800 bg-zinc-950/60 p-4 ring-1 ring-transparent transition hover:border-teal-500/60 hover:ring-teal-500/40"
            >
              <div className="relative h-28 w-20 overflow-hidden rounded-lg bg-gradient-to-br from-zinc-900 to-zinc-950">
                {imageSrc ? (
                  <Image
                    src={imageSrc}
                    alt={title}
                    fill
                    sizes="80px"
                    className="object-cover transition duration-300 group-hover:scale-[1.02]"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-2xl font-semibold text-zinc-600">
                    {episode.name.charAt(0)}
                  </div>
                )}
              </div>

              <div className="flex min-w-0 flex-col gap-2">
                <h3 className="text-lg font-semibold text-zinc-100 group-hover:text-teal-200">
                  {title}
                </h3>
                {code ? (
                  <p className="text-xs font-medium uppercase tracking-wide text-zinc-400">
                    {code}
                  </p>
                ) : null}
                <p className="line-clamp-2 text-sm text-zinc-300">{description}</p>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
