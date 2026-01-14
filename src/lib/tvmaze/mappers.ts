import { sanitizeHtml } from '../utils/sanitizeHtml';
import type {
  Episode,
  ImageRef,
  ShowDetails,
  ShowListItem,
  TvMazeEpisodeDto,
  TvMazeImageDto,
  TvMazeShowDto,
} from './types';

const toImageRef = (image: TvMazeImageDto | null | undefined): ImageRef | undefined => {
  if (!image) return undefined;

  const medium = image.medium ?? image.original ?? '';
  const original = image.original ?? image.medium ?? '';

  if (!medium && !original) return undefined;

  return {
    medium: medium || original,
    original: original || medium,
  };
};

const extractShowIdFromLinks = (dto: TvMazeEpisodeDto): number | undefined => {
  const href = dto._links?.show?.href;
  if (!href) return undefined;

  const match = href.match(/\/shows\/(\d+)/);
  const id = match ? Number(match[1]) : Number.NaN;

  if (!Number.isInteger(id) || id <= 0) return undefined;

  return id;
};

export const mapShowDtoToShowListItem = (dto: TvMazeShowDto): ShowListItem => ({
  id: dto.id,
  name: dto.name,
  genres: dto.genres ?? [],
  image: toImageRef(dto.image),
  summaryText: sanitizeHtml(dto.summary),
  rating: dto.rating.average ?? undefined,
});

export const mapShowDtoToShowDetails = (dto: TvMazeShowDto): ShowDetails => ({
  id: dto.id,
  name: dto.name,
  genres: dto.genres ?? [],
  image: toImageRef(dto.image),
  summaryText: sanitizeHtml(dto.summary),
  rating: dto.rating.average ?? undefined,
  premiered: dto.premiered ?? undefined,
  ended: dto.ended ?? null,
  status: dto.status ?? undefined,
  averageRuntime: dto.averageRuntime ?? dto.runtime ?? null,
});

export const mapEpisodeDtoToEpisode = (dto: TvMazeEpisodeDto): Episode => ({
  id: dto.id,
  name: dto.name,
  showId: extractShowIdFromLinks(dto),
  season: dto.season ?? undefined,
  number: dto.number ?? undefined,
  image: toImageRef(dto.image),
  summaryText: sanitizeHtml(dto.summary),
  airdate: dto.airdate ?? undefined,
  runtime: dto.runtime ?? null,
  rating: dto.rating.average ?? undefined,
});
