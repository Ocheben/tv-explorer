"use client";

import { useState, useTransition } from "react";
import Button from "@atlaskit/button/new";
import { toggleFavoriteAction } from "@/lib/favorites/actions";
import type { FavoriteId } from "@/lib/favorites/types";

type FavoriteButtonProps = {
  episodeId: FavoriteId;
  initialFavorites: FavoriteId[];
};

export function FavoriteButton({ episodeId, initialFavorites }: FavoriteButtonProps) {
  const [favorites, setFavorites] = useState<FavoriteId[]>(initialFavorites);
  const [isPending, startTransition] = useTransition();

  const isFavorite = favorites.includes(episodeId);

  const handleToggle = () => {
    startTransition(async () => {
      const updated = await toggleFavoriteAction(episodeId);
      setFavorites(updated);
    });
  };

  return (
    <Button
      onClick={handleToggle}
      isDisabled={isPending}
      isSelected={isFavorite}
      aria-pressed={isFavorite}
      appearance={isFavorite ? "primary" : "default"}
    >
      {isFavorite ? "Favorited" : "Add to favorites"}
    </Button>
  );
}
