import { fetchJson } from './client';
import {
  mapEpisodeDtoToEpisode,
  mapShowDtoToShowDetails,
  mapShowDtoToShowListItem,
} from './mappers';
import type {
  Episode,
  ShowDetails,
  ShowListItem,
  TvMazeEpisodeDto,
  TvMazeSearchShowDto,
  TvMazeShowDto,
} from './types';

const TVMAZE_BASE_URL = 'https://api.tvmaze.com';

export const getShowsPage = async (page: number): Promise<ShowListItem[]> => {
  const shows = await fetchJson<TvMazeShowDto[]>(`${TVMAZE_BASE_URL}/shows?page=${page}`, {
    next: { revalidate: 3600 },
  });

  return shows.map(mapShowDtoToShowListItem);
};

export const searchShows = async (query: string): Promise<ShowListItem[]> => {
  const results = await fetchJson<TvMazeSearchShowDto[]>(
    `${TVMAZE_BASE_URL}/search/shows?q=${encodeURIComponent(query)}`,
    { next: { revalidate: 300 } },
  );

  return results.map((entry) => mapShowDtoToShowListItem(entry.show));
};

export const getShowById = async (id: number): Promise<ShowDetails> => {
  const show = await fetchJson<TvMazeShowDto>(`${TVMAZE_BASE_URL}/shows/${id}`, {
    next: { revalidate: 3600 },
  });

  return mapShowDtoToShowDetails(show);
};

export const getShowEpisodes = async (showId: number): Promise<Episode[]> => {
  const episodes = await fetchJson<TvMazeEpisodeDto[]>(
    `${TVMAZE_BASE_URL}/shows/${showId}/episodes`,
    { next: { revalidate: 3600 } },
  );

  return episodes.map(mapEpisodeDtoToEpisode);
};

export const getEpisodeById = async (id: number): Promise<Episode> => {
  const episode = await fetchJson<TvMazeEpisodeDto>(`${TVMAZE_BASE_URL}/episodes/${id}`, {
    next: { revalidate: 3600 },
  });

  return mapEpisodeDtoToEpisode(episode);
};
