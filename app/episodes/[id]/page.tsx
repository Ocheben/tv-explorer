import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { FavoriteButton } from "@/components/episode/FavoriteButton.client";
import { EpisodeBreadcrumbs } from "@/components/episode/EpisodeBreadcrumbs";
import { EpisodeHeroMedia } from "@/components/episode/EpisodeHeroMedia";
import { EpisodeMetaCards } from "@/components/episode/EpisodeMetaCards";
import { EpisodeSummaryCard } from "@/components/episode/EpisodeSummaryCard";
import { Container } from "@/components/ui/Container";
import {
  formatEpisodeCode,
  formatLongAirdate,
  formatRuntimeMinutes,
  formatSeasonEpisodeLabel,
} from "@/components/show/utils";
import { getFavoritesAction } from "@/lib/favorites/actions";
import { getEpisodeById } from "@/lib/tvmaze/queries";
import type { Episode } from "@/lib/tvmaze/types";

type EpisodePageProps = {
  params: Promise<{ id: string }>;
};

export default async function EpisodePage({ params }: EpisodePageProps) {
  const { id } = await params;
  const episodeId = Number(id);

  if (!Number.isInteger(episodeId) || episodeId <= 0) {
    notFound();
  }

  let episode: Episode;
  let favorites: number[] = [];

  try {
    favorites = await getFavoritesAction();
  } catch {
    favorites = [];
  }

  try {
    episode = await getEpisodeById(episodeId);
  } catch {
    notFound();
  }

  const code = formatEpisodeCode(episode.season, episode.number);
  const seasonEpisodeLabel = formatSeasonEpisodeLabel(episode.season, episode.number);
  const imageSrc = episode.image?.original ?? episode.image?.medium ?? null;
  const altText = episode.name ? `${episode.name} still` : "Episode image";
  const summary = episode.summaryText;
  const backHref = episode.showId ? `/shows/${episode.showId}` : "/";
  const backLabel = episode.showId ? "Back to show" : "Back home";
  const airdate = formatLongAirdate(episode.airdate) ?? "Date TBC";
  const runtime = formatRuntimeMinutes(episode.runtime) ?? "Runtime TBC";

  const breadcrumbs = [
    { label: "Home", href: "/" },
    episode.showId ? { label: "Show", href: backHref } : null,
    { label: code ? `${code}: ${episode.name}` : episode.name },
  ].filter(Boolean) as Array<{ label: string; href?: string }>;

  return (
    <div className="relative isolate min-h-screen overflow-hidden pb-16 pt-10">
      <Container className="relative space-y-6">
        <EpisodeBreadcrumbs backHref={backHref} backLabel={backLabel} breadcrumbs={breadcrumbs} />

        <section className="rounded-[28px] border border-slate-800/70 bg-gradient-to-b from-[#11182f]/95 via-[#0d1326]/92 to-[#0a0f1e]/94 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.55)] ring-1 ring-slate-900/60 sm:p-8">
          <header className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-3">
              {seasonEpisodeLabel ? (
                <span className="inline-flex items-center gap-2 rounded-full border border-indigo-500/35 bg-indigo-500/10 px-4 py-1.5 text-[12px] font-semibold uppercase tracking-[0.16em] text-indigo-100 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.7)]">
                  <span className="inline-flex size-5 items-center justify-center rounded-full bg-indigo-500/20">
                    <Image src="/assets/8a57b12683053a1057e90b734b439f2cb6de6302.svg" alt="" width={12} height={12} />
                  </span>
                  {seasonEpisodeLabel}
                </span>
              ) : null}

              <div className="flex flex-wrap items-center gap-4">
                <h1 className="text-4xl font-extrabold text-slate-50 drop-shadow-sm md:text-5xl">{episode.name}</h1>
                <FavoriteButton episodeId={episode.id} initialFavorites={favorites} />
              </div>
            </div>
          </header>

          <EpisodeMetaCards airdate={airdate} runtime={runtime} />

          <EpisodeHeroMedia
            imageSrc={imageSrc}
            altText={altText}
            titleInitial={episode.name.charAt(0)}
          />

          <EpisodeSummaryCard summary={summary} />

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href={episode.showId ? `/shows/${episode.showId}#episodes` : "/"}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-indigo-500/50 bg-gradient-to-r from-indigo-500 to-violet-500 px-4 py-2 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(99,102,241,0.45)] transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
            >
              View All Episodes
            </Link>
            <Link
              href="/shows"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-700/80 bg-slate-900/60 px-4 py-2 text-sm font-semibold text-slate-200 shadow-[0_10px_28px_-14px_rgba(0,0,0,0.7)] transition hover:border-indigo-400/50 hover:text-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
            >
              Browse Shows
            </Link>
          </div>
        </section>
      </Container>
    </div>
  );
}
