import { notFound } from "next/navigation";
import { EpisodeList } from "@/components/show/EpisodeList";
import { ShowHeader } from "@/components/show/ShowHeader";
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

  return (
    <div className="space-y-10">
      <ShowHeader show={show} />

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50 md:text-2xl">
          Episodes
        </h2>
        {episodes.length === 0 ? (
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            No episodes available for this show.
          </p>
        ) : (
          <EpisodeList episodes={episodes} />
        )}
      </section>
    </div>
  );
}
