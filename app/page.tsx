import { HomeExplorer } from "@/components/home/HomeExplorer.client";
import { getShowsPage } from "@/lib/tvmaze/queries";

export default async function HomePage() {
  const initialShows = await getShowsPage(0);

  return (
    <div className="space-y-8">
      <header className="space-y-2 text-center sm:text-left">
        <p className="text-sm font-medium uppercase tracking-wide text-teal-400">
          TV Explorer
        </p>
        <h1 className="text-3xl font-semibold text-zinc-900 dark:text-zinc-50">
          Discover shows to watch next
        </h1>
        <p className="text-base text-zinc-600 dark:text-zinc-400">
          Browse the TVMaze catalog, search by title, and filter by genre.
        </p>
      </header>

      <HomeExplorer initialShows={initialShows} initialPage={0} />
    </div>
  );
}
