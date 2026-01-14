import Image from "next/image";
import Link from "next/link";
import type { Episode } from "@/lib/tvmaze/types";
import { formatAirdate, formatEpisodeCode, formatRuntime } from "./utils";

type EpisodeCardProps = {
  episode: Episode;
};

export function EpisodeCard({ episode }: EpisodeCardProps) {
  const code = formatEpisodeCode(episode.season, episode.number);
  const airdate = formatAirdate(episode.airdate);
  const runtime = formatRuntime(episode.runtime);
  const imageSrc = episode.image?.medium ?? episode.image?.original ?? null;

  return (
    <Link
      href={`/episodes/${episode.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-800/70 bg-slate-950/80 shadow-[0_16px_40px_-18px_rgba(0,0,0,0.75)] transition duration-200 hover:-translate-y-1 hover:border-indigo-400/50 hover:shadow-indigo-500/20"
    >
      <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-slate-900 via-slate-950 to-black">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={episode.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition duration-300 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-4xl font-bold uppercase text-slate-600">
            {episode.name.charAt(0)}
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-950/15 to-slate-950/80" />
        {code ? (
          <div className="absolute left-3 top-3 rounded-lg bg-indigo-600/90 px-3 py-1 text-xs font-semibold text-white shadow-lg">
            {code}
          </div>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-lg font-semibold text-slate-50 transition group-hover:text-indigo-100">
            {episode.name}
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">
          {airdate ? (
            <div className="inline-flex items-center gap-1 rounded-full border border-slate-800 bg-slate-900/60 px-3 py-1">
              <span>{airdate}</span>
            </div>
          ) : null}
          {runtime ? (
            <div className="inline-flex items-center gap-1 rounded-full border border-slate-800 bg-slate-900/60 px-3 py-1">
              <span>{runtime}</span>
            </div>
          ) : null}
        </div>

        {episode.summaryText ? (
          <p className="line-clamp-3 text-sm text-slate-300">{episode.summaryText}</p>
        ) : (
          <p className="text-sm text-slate-500">No summary available.</p>
        )}
      </div>
    </Link>
  );
}
