import type { ShowListItem } from "@/lib/tvmaze/types";
import { ShowCard } from "../ShowCard";

type ShowGridProps = {
  shows: ShowListItem[];
};

export function ShowGrid({ shows }: ShowGridProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {shows.map((show) => (
        <ShowCard key={show.id} show={show} />
      ))}
    </div>
  );
}
