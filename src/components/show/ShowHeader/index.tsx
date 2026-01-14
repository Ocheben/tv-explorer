import type { ShowDetails } from "@/lib/tvmaze/types";

type ShowHeaderProps = {
  show: ShowDetails;
};

export function ShowHeader({ show }: ShowHeaderProps) {
  const imageSrc = show.image?.medium ?? show.image?.original ?? null;

  return (
    <header className="grid gap-6 rounded-2xl border border-zinc-800 bg-zinc-950/60 p-6 shadow-lg ring-1 ring-zinc-900 md:grid-cols-[240px,1fr]">
      <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-gradient-to-br from-zinc-900 to-zinc-950">
        {imageSrc ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={imageSrc} alt={show.name} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center text-5xl font-bold uppercase text-zinc-600">
            {show.name.charAt(0)}
          </div>
        )}
      </div>

      <div className="space-y-3">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wide text-teal-400">TV Show</p>
          <h1 className="text-3xl font-semibold text-zinc-100 md:text-4xl">{show.name}</h1>
        </div>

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

        {show.summaryText ? (
          <p className="text-base leading-relaxed text-zinc-300">{show.summaryText}</p>
        ) : null}
      </div>
    </header>
  );
}
