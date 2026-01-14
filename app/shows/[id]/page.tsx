import Link from "next/link";
import { notFound } from "next/navigation";
import { ShowAbout } from "@/components/show/ShowAbout";
import { ShowEpisodesSection } from "@/components/show/ShowEpisodesSection.client";
import { ShowHero } from "@/components/show/ShowHero";
import { getShowById, getShowEpisodes } from "@/lib/tvmaze/queries";
import type { Episode, ShowDetails } from "@/lib/tvmaze/types";

type ShowPageProps = {
  params: Promise<{ id: string }>;
};

export default async function ShowPage({ params }: ShowPageProps) {
  const { id } = await params;
  const showId = Number(id);

  if (!Number.isInteger(showId) || showId <= 0) {
    notFound();
  }

  let show: ShowDetails;
  let episodes: Episode[];

  try {
    [show, episodes] = await Promise.all([getShowById(showId), getShowEpisodes(showId)]);
  } catch {
    notFound();
  }

  const sortedEpisodes = [...episodes].sort((a, b) => {
    const seasonDiff = (a.season ?? 0) - (b.season ?? 0);
    if (seasonDiff !== 0) return seasonDiff;
    return (a.number ?? 0) - (b.number ?? 0);
  });

  return (
    <div className="space-y-10">
      <div>
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2 text-sm font-semibold text-slate-200 shadow-[0_8px_18px_-12px_rgba(0,0,0,0.6)] transition hover:border-indigo-400/60 hover:text-white"
        >
          ← Back to Home
        </Link>
      </div>

      <ShowHero show={show} />

      <ShowAbout summary={show.summaryText} />

      <ShowEpisodesSection episodes={sortedEpisodes} />
    </div>
  );
}
