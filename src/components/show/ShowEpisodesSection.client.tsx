"use client";

import { useMemo, useState } from "react";
import type { Episode } from "@/lib/tvmaze/types";
import { EpisodeGrid } from "./EpisodeGrid";

type SeasonTabsProps = {
  seasons: number[];
  activeSeason: number | null;
  onSelect: (season: number) => void;
};

function SeasonTabs({ seasons, activeSeason, onSelect }: SeasonTabsProps) {
  if (seasons.length <= 1) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {seasons.map((season) => {
        const isActive = season === activeSeason;
        const label = season === 0 ? "Specials" : `Season ${season}`;
        return (
          <button
            key={season}
            type="button"
            onClick={() => onSelect(season)}
            className={`rounded-xl border px-4 py-2 text-sm font-semibold transition ${
              isActive
                ? "border-indigo-400/70 bg-gradient-to-r from-indigo-500/80 to-violet-500/70 text-white shadow-[0_12px_30px_-12px_rgba(99,102,241,0.55)]"
                : "border-slate-800 bg-slate-900/70 text-slate-200 hover:border-indigo-500/40 hover:text-white"
            }`}
            aria-pressed={isActive}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}

type ShowEpisodesSectionProps = {
  episodes: Episode[];
};

export function ShowEpisodesSection({ episodes }: ShowEpisodesSectionProps) {
  const seasons = useMemo(() => {
    const seasonNumbers = new Set<number>();
    episodes.forEach((episode) => {
      const season = episode.season ?? 0;
      if (Number.isInteger(season)) {
        seasonNumbers.add(season);
      }
    });
    return Array.from(seasonNumbers).sort((a, b) => a - b);
  }, [episodes]);

  const [selectedSeason, setSelectedSeason] = useState<number | null>(seasons[0] ?? null);
  const activeSeason = useMemo(() => {
    if (selectedSeason != null && seasons.includes(selectedSeason)) {
      return selectedSeason;
    }
    return seasons[0] ?? null;
  }, [selectedSeason, seasons]);

  const episodesBySeason = useMemo(() => {
    const grouped = new Map<number, Episode[]>();
    episodes.forEach((episode) => {
      const season = episode.season ?? 0;
      const list = grouped.get(season) ?? [];
      list.push(episode);
      grouped.set(season, list);
    });
    return grouped;
  }, [episodes]);

  const visibleEpisodes =
    activeSeason != null ? episodesBySeason.get(activeSeason) ?? [] : episodesBySeason.values().next().value ?? [];

  return (
    <section className="rounded-3xl border border-slate-800/70 bg-slate-950/80 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.55)] ring-1 ring-slate-900 md:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500/40 to-violet-500/40 text-sm font-semibold uppercase tracking-[0.12em] text-indigo-100">
            EP
          </div>
          <h2 className="text-2xl font-semibold text-slate-50">Episodes</h2>
        </div>
        <SeasonTabs seasons={seasons} activeSeason={activeSeason} onSelect={setSelectedSeason} />
      </div>

      <EpisodeGrid episodes={visibleEpisodes} />
    </section>
  );
}
