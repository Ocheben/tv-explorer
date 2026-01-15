import 'server-only';

import { promises as fs } from 'fs';
import { tmpdir } from 'os';
import path from 'path';

import type { FavoriteId, FavoriteSet } from './types';

const ROOT_DATA_DIR = process.env.FAVORITES_DATA_DIR ?? path.join(process.cwd(), 'data');
const FALLBACK_DATA_DIR = path.join(tmpdir(), 'tv-explorer');

let favoritesPath = path.join(ROOT_DATA_DIR, 'favorites.json');

const isNodeErrorWithCode = (error: unknown): error is NodeJS.ErrnoException & { code: string } => {
  return typeof error === 'object' && error !== null && 'code' in error;
};

const isReadOnlyError = (error: unknown) => {
  return isNodeErrorWithCode(error) && (error.code === 'EROFS' || error.code === 'EACCES' || error.code === 'EPERM');
};

const ensureDataDir = async () => {
  try {
    await fs.mkdir(path.dirname(favoritesPath), { recursive: true });
  } catch (error) {
    if (isReadOnlyError(error)) {
      favoritesPath = path.join(FALLBACK_DATA_DIR, 'favorites.json');
      await fs.mkdir(path.dirname(favoritesPath), { recursive: true });
      return;
    }

    throw error;
  }
};

const writeFavoritesFile = async (favorites: FavoriteSet): Promise<void> => {
  await ensureDataDir();
  const data = JSON.stringify(Array.from(favorites), null, 2);
  try {
    await fs.writeFile(favoritesPath, data, 'utf8');
  } catch (error) {
    if (isReadOnlyError(error)) return;
    throw error;
  }
};

const readFavoritesFile = async (): Promise<FavoriteSet> => {
  await ensureDataDir();

  try {
    const raw = await fs.readFile(favoritesPath, 'utf8');
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return new Set();

    const normalized = parsed
      .map((value) => Number(value))
      .filter((value): value is FavoriteId => Number.isInteger(value) && value > 0);

    return new Set(normalized);
  } catch (error: unknown) {
    if (isReadOnlyError(error)) {
      return new Set<FavoriteId>();
    }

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
