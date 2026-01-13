"use server";

import { getFavorites, toggleFavorite } from "./store";
import type { FavoriteId } from "./types";

const toSerializable = (favorites: Set<FavoriteId>): FavoriteId[] => Array.from(favorites);

export const getFavoritesAction = async (): Promise<FavoriteId[]> => {
  const favorites = await getFavorites();
  return toSerializable(favorites);
};

export const toggleFavoriteAction = async (id: FavoriteId): Promise<FavoriteId[]> => {
  if (!Number.isInteger(id) || id <= 0) {
    // Invalid input: return current state without throwing to keep UX smooth.
    return getFavoritesAction();
  }

  const favorites = await toggleFavorite(id);
  return toSerializable(favorites);
};
