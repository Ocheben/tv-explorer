import Image from "next/image";
import type { ShowDetails } from "@/lib/tvmaze/types";
import { ShowGenres } from "./ShowGenres";
import { ShowMetaChips } from "./ShowMetaChips";

type ShowHeroProps = {
  show: ShowDetails;
};

export function ShowHero({ show }: ShowHeroProps) {
  const imageSrc = show.image?.original ?? show.image?.medium ?? null;

  return (
    <section className="overflow-hidden rounded-3xl border border-slate-800/70 bg-slate-950/80 shadow-[0_20px_60px_rgba(0,0,0,0.55)] ring-1 ring-slate-900">
      <div className="grid gap-8 p-6 md:grid-cols-[320px,1fr] md:p-10">
        <div className="relative aspect-[2/3] overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-slate-950 to-black shadow-[0_12px_40px_-18px_rgba(0,0,0,0.9)]">
          {imageSrc ? (
            <Image
              src={imageSrc}
              alt={show.name}
              fill
              sizes="(max-width: 768px) 80vw, 320px"
              className="object-cover"
              priority
            />
          ) : (
            <div className="flex h-full items-center justify-center text-6xl font-bold uppercase text-slate-700">
              {show.name.charAt(0)}
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-slate-950/10 to-transparent" />
        </div>

        <div className="flex flex-col gap-6">
          <div className="space-y-2">
            <span className="inline-flex rounded-full border border-indigo-500/40 bg-indigo-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-indigo-100">
              TV Show
            </span>
            <h1 className="text-4xl font-bold text-slate-50 drop-shadow-sm md:text-5xl">{show.name}</h1>
          </div>

          <ShowGenres genres={show.genres} />

          <ShowMetaChips rating={show.rating} premiered={show.premiered ?? undefined} status={show.status} />
        </div>
      </div>
    </section>
  );
}
