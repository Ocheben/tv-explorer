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
});

export const mapEpisodeDtoToEpisode = (dto: TvMazeEpisodeDto): Episode => ({
  id: dto.id,
  name: dto.name,
  season: dto.season ?? undefined,
  number: dto.number ?? undefined,
  image: toImageRef(dto.image),
  summaryText: sanitizeHtml(dto.summary),
});
