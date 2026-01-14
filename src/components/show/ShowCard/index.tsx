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
      className="focus-ring group flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 transition hover:border-teal-500/60 hover:shadow-lg hover:shadow-teal-500/10"
    >
      <div className="relative aspect-[2/3] w-full overflow-hidden bg-gradient-to-br from-zinc-900 to-zinc-950">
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
          <div className="flex h/full items-center justify-center bg-gradient-to-br from-zinc-900 to-zinc-800 text-4xl font-bold uppercase text-zinc-600">
            {show.name.charAt(0)}
          </div>
        )}
        {hasRating ? (
          <div className="absolute left-3 top-3 rounded-full bg-black/70 px-3 py-1 text-xs font-semibold text-teal-200 ring-1 ring-teal-500/50 backdrop-blur">
            ⭐ {show.rating?.toFixed(1)}
          </div>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-start justify-between gap-2">
          <h2 className="text-lg font-semibold text-zinc-50 group-hover:text-teal-200">
            {show.name}
          </h2>
        </div>
        <p className="line-clamp-3 text-sm text-zinc-400">{show.summaryText ?? "No summary."}</p>
        {show.genres.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {show.genres.map((genre) => (
              <span
                key={genre}
                className="rounded-full bg-zinc-900 px-2.5 py-1 text-xs font-semibold text-zinc-300 ring-1 ring-zinc-800"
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
