import Image from "next/image";
import type { ShowDetails } from "@/lib/tvmaze/types";

type ShowHeaderProps = {
  show: ShowDetails;
};

export function ShowHeader({ show }: ShowHeaderProps) {
  const imageSrc = show.image?.original ?? show.image?.medium ?? null;
  const altText = show.name ? `${show.name} poster` : "Show poster";
  const summary = show.summaryText ?? "No summary available for this show.";

  return (
    <header className="grid gap-6 rounded-2xl border border-zinc-800 bg-zinc-950/60 p-6 shadow-lg ring-1 ring-zinc-800 md:grid-cols-[240px,1fr]">
      <div className="relative aspect-[2/3] w-full overflow-hidden rounded-xl bg-gradient-to-br from-zinc-900 to-zinc-950">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={altText}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 240px, 300px"
            className="object-cover"
            priority
          />
        ) : (
          <div className="flex h-full items-center justify-center text-5xl font-bold uppercase text-zinc-600">
            {show.name.charAt(0)}
          </div>
        )}
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <p className="text-sm font-medium uppercase tracking-wide text-teal-400">Show</p>
          <h1 className="text-3xl font-semibold text-zinc-100 md:text-4xl">{show.name}</h1>
        </div>

        {show.genres.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {show.genres.map((genre) => (
              <span
                key={genre}
                className="rounded-full bg-zinc-900 px-3 py-1 text-xs font-semibold text-zinc-300 ring-1 ring-zinc-800"
              >
                {genre}
              </span>
            ))}
          </div>
        ) : null}

        <p className="text-base leading-relaxed text-zinc-300">{summary}</p>
      </div>
    </header>
  );
}
