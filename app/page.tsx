import { HomeExplorer } from "@/components/home/HomeExplorer.client";
import { HomeHero } from "@/components/home/HomeHero";
import { getShowsPage } from "@/lib/tvmaze/queries";

export default async function HomePage() {
  const initialShows = await getShowsPage(0);

  return (
    <div className="space-y-10 lg:space-y-12">
      <HomeHero />
      <HomeExplorer initialShows={initialShows} initialPage={0} />
    </div>
  );
}
