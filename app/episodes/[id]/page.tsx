import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FavoriteButton } from '@/components/episode/FavoriteButton.client';
import { getFavoritesAction } from '@/lib/favorites/actions';
import { getEpisodeById } from '@/lib/tvmaze/queries';
import type { Episode } from '@/lib/tvmaze/types';

type EpisodePageProps = {
  params: Promise<{ id: string }>;
};

const formatEpisodeCode = (episode: Episode): string | null => {
  const season = typeof episode.season === 'number' ? episode.season : null;
  const number = typeof episode.number === 'number' ? episode.number : null;

  if (season && number) {
    return `S${String(season).padStart(2, '0')}E${String(number).padStart(2, '0')}`;
  }
  if (season) return `Season ${season}`;
  return null;
};

export default async function EpisodePage({ params }: EpisodePageProps) {
  const { id } = await params;
  const episodeId = Number(id);

  if (!Number.isInteger(episodeId) || episodeId <= 0) {
    notFound();
  }

  let episode: Episode;
  const favorites = await getFavoritesAction();

  try {
    episode = await getEpisodeById(episodeId);
  } catch {
    notFound();
  }

  const code = formatEpisodeCode(episode);
  const imageSrc = episode.image?.original ?? episode.image?.medium ?? null;
  const altText = episode.name ? `${episode.name} still` : 'Episode image';
  const summary = episode.summaryText;
  const backHref = episode.showId ? `/shows/${episode.showId}` : '/';
  const backLabel = episode.showId ? 'Back to show' : 'Back home';

  return (
    <div className="space-y-8">
      <Link
        href={backHref}
        className="inline-flex items-center gap-2 text-sm font-semibold text-teal-400 transition hover:text-teal-300"
      >
        <span aria-hidden="true">←</span>
        {backLabel}
      </Link>

      <article className="grid gap-6 rounded-2xl border border-zinc-800 bg-zinc-950/60 p-6 shadow-lg ring-1 ring-zinc-900 md:grid-cols-[320px,1fr]">
        <div className="relative aspect-video overflow-hidden rounded-xl bg-gradient-to-br from-zinc-900 to-zinc-950 md:aspect-[3/4]">
          {imageSrc ? (
            <Image
              src={imageSrc}
              alt={altText}
              fill
              sizes="(max-width: 768px) 100vw, 320px"
              className="object-cover"
              priority
            />
          ) : (
            <div className="flex h-full items-center justify-center text-5xl font-bold uppercase text-zinc-600">
              {episode.name.charAt(0)}
            </div>
          )}
        </div>

        <div className="space-y-4">
          <div className="space-y-1">
            {code ? (
              <p className="text-xs font-semibold uppercase tracking-wide text-teal-400">{code}</p>
            ) : null}
            <div className="flex flex-wrap items-center gap-4">
              <h1 className="text-3xl font-semibold text-zinc-100 md:text-4xl">{episode.name}</h1>
              <FavoriteButton episodeId={episode.id} initialFavorites={favorites} />
            </div>
          </div>

          {summary ? (
            <p className="text-base leading-relaxed text-zinc-300">{summary}</p>
          ) : (
            <div className="rounded-lg border border-dashed border-zinc-800 bg-zinc-950/70 p-4">
              <p className="text-sm text-zinc-400">No summary available for this episode.</p>
            </div>
          )}
        </div>
      </article>
    </div>
  );
}
