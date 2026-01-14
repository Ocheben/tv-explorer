import type { ShowDetails } from "@/lib/tvmaze/types";

type ShowGenresProps = {
  genres: ShowDetails["genres"];
};

export function ShowGenres({ genres }: ShowGenresProps) {
  if (!genres?.length) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {genres.map((genre) => (
        <span
          key={genre}
          className="rounded-full border border-slate-800/80 bg-slate-900/60 px-3 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-slate-200 shadow-[0_4px_12px_-6px_rgba(0,0,0,0.6)]"
        >
          {genre}
        </span>
      ))}
    </div>
  );
}
