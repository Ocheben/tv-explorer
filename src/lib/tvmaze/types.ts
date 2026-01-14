export type TvMazeImageDto = {
  medium: string | null;
  original: string | null;
};

export type TvMazeRatingDto = {
  average: number | null;
};

export type TvMazeCountryDto = {
  name: string;
  code: string;
  timezone: string;
};

export type TvMazeNetworkDto = {
  id: number;
  name: string;
  country: TvMazeCountryDto | null;
  officialSite: string | null;
};

export type TvMazeWebChannelDto = {
  id: number;
  name: string;
  country: TvMazeCountryDto | null;
  officialSite: string | null;
};

export type TvMazeExternalsDto = {
  tvrage: number | null;
  thetvdb: number | null;
  imdb: string | null;
};

export type TvMazeLinksDto = {
  self: { href: string };
  previousepisode?: { href: string };
  nextepisode?: { href: string };
};

export type TvMazeScheduleDto = {
  time: string;
  days: string[];
};

export type TvMazeShowDto = {
  id: number;
  url: string;
  name: string;
  type: string;
  language: string;
  genres: string[];
  status: string;
  runtime: number | null;
  averageRuntime: number | null;
  premiered: string | null;
  ended: string | null;
  officialSite: string | null;
  schedule: TvMazeScheduleDto;
  rating: TvMazeRatingDto;
  weight: number;
  network: TvMazeNetworkDto | null;
  webChannel: TvMazeWebChannelDto | null;
  dvdCountry: TvMazeCountryDto | null;
  externals: TvMazeExternalsDto;
  image: TvMazeImageDto | null;
  summary: string | null;
  updated: number;
  _links: TvMazeLinksDto;
};

export type TvMazeEpisodeLinksDto = {
  self: { href: string };
  show?: { href: string };
};

export type TvMazeEpisodeDto = {
  id: number;
  url: string;
  name: string;
  season: number | null;
  number: number | null;
  type: string;
  airdate: string | null;
  airtime: string | null;
  airstamp: string | null;
  runtime: number | null;
  rating: TvMazeRatingDto;
  image: TvMazeImageDto | null;
  summary: string | null;
  _links: TvMazeEpisodeLinksDto;
};

export type TvMazeSearchShowDto = {
  score: number;
  show: TvMazeShowDto;
};

export type ImageRef = {
  medium: string;
  original: string;
};

export type ShowListItem = {
  id: number;
  name: string;
  genres: string[];
  image?: ImageRef;
  summaryText?: string;
  rating?: number;
};

export type ShowDetails = {
  id: number;
  name: string;
  genres: string[];
  image?: ImageRef;
  summaryText?: string;
  rating?: number;
  premiered?: string;
  ended?: string | null;
  status?: string;
  averageRuntime?: number | null;
};

export type Episode = {
  id: number;
  name: string;
  showId?: number;
  season?: number;
  number?: number;
  image?: ImageRef;
  summaryText?: string;
  airdate?: string;
  runtime?: number | null;
  rating?: number;
};
