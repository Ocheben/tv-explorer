import Image from "next/image";
import Link from "next/link";
import type { ShowListItem } from "@/lib/tvmaze/types";

type ShowCardProps = {
  show: ShowListItem;
};

export function ShowCard({ show }: ShowCardProps) {
  const imageSrc = show.image?.medium ?? show.image?.original ?? null;
  const hasRating = typeof show.rating === "number";

  return (
    <Link
      href={`/shows/${show.id}`}
      className="focus-ring group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-800 bg-slate-950/70 shadow-lg shadow-black/30 transition hover:-translate-y-1 hover:border-teal-400/40 hover:shadow-teal-500/15"
    >
      <div className="relative aspect-[2/3] w-full overflow-hidden bg-gradient-to-br from-slate-900 to-slate-950">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={show.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition duration-300 group-hover:scale-[1.03]"
            priority={false}
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800 text-4xl font-bold uppercase text-slate-600">
            {show.name.charAt(0)}
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-950/10 to-slate-950/60" />
        {hasRating ? (
          <div className="absolute left-3 top-3 rounded-full border border-teal-400/50 bg-black/70 px-3 py-1 text-xs font-semibold text-teal-100 backdrop-blur">
            ⭐ {show.rating?.toFixed(1)}
          </div>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <h2 className="text-lg font-semibold text-slate-50 transition group-hover:text-teal-100">
            {show.name}
          </h2>
          {hasRating ? (
            <span className="rounded-full border border-slate-800 bg-slate-900 px-2 py-1 text-xs font-semibold text-teal-100">
              {show.rating?.toFixed(1)}
            </span>
          ) : null}
        </div>
        <p className="line-clamp-3 text-sm text-slate-400">{show.summaryText ?? "No summary."}</p>
        {show.genres.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {show.genres.map((genre) => (
              <span
                key={genre}
                className="rounded-full border border-slate-800 bg-slate-900 px-2.5 py-1 text-xs font-semibold text-slate-200"
              >
                {genre}
              </span>
            ))}
          </div>
        ) : null}
      </div>
    </Link>
  );
}
