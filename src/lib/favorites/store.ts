import 'server-only';

import { promises as fs } from 'fs';
import path from 'path';

import type { FavoriteId, FavoriteSet } from './types';

const FAVORITES_PATH = path.join(process.cwd(), 'data', 'favorites.json');

const ensureDataDir = async () => {
  await fs.mkdir(path.dirname(FAVORITES_PATH), { recursive: true });
};

const writeFavoritesFile = async (favorites: FavoriteSet): Promise<void> => {
  await ensureDataDir();
  const data = JSON.stringify(Array.from(favorites), null, 2);
  await fs.writeFile(FAVORITES_PATH, data, 'utf8');
};

const isNodeErrorWithCode = (error: unknown): error is NodeJS.ErrnoException & { code: string } => {
  return typeof error === 'object' && error !== null && 'code' in error;
};

const readFavoritesFile = async (): Promise<FavoriteSet> => {
  await ensureDataDir();

  try {
    const raw = await fs.readFile(FAVORITES_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return new Set();

    const normalized = parsed
      .map((value) => Number(value))
      .filter((value): value is FavoriteId => Number.isInteger(value) && value > 0);

    return new Set(normalized);
  } catch (error: unknown) {
    // If the file is missing or unreadable, start fresh without failing the request.
    if (isNodeErrorWithCode(error) && error.code === 'ENOENT') {
      const empty = new Set<FavoriteId>();
      await writeFavoritesFile(empty);
      return empty;
    }

    return new Set<FavoriteId>();
  }
};

export const getFavorites = async (): Promise<FavoriteSet> => {
  return readFavoritesFile();
};

export const toggleFavorite = async (id: FavoriteId): Promise<FavoriteSet> => {
  const favorites = await readFavoritesFile();

  if (favorites.has(id)) {
    favorites.delete(id);
  } else {
    favorites.add(id);
  }

  await writeFavoritesFile(favorites);
  return favorites;
};
