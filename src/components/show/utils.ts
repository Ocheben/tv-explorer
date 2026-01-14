export const formatEpisodeCode = (season?: number, number?: number) => {
  if (typeof season === "number" && typeof number === "number") {
    return `S${String(season).padStart(2, "0")}E${String(number).padStart(2, "0")}`;
  }
  if (typeof number === "number") {
    return `E${String(number).padStart(2, "0")}`;
  }
  return null;
};

export const formatAirdate = (airdate?: string) => {
  if (!airdate) return null;
  const parts = airdate.split("-");
  if (parts.length === 3) {
    const [year, month, day] = parts;
    return `${day}/${month}/${year}`;
  }
  return airdate;
};

export const formatRuntime = (runtime?: number | null) => {
  if (runtime == null) return null;
  return `${runtime}m`;
};

export const formatLongAirdate = (airdate?: string) => {
  if (!airdate) return null;
  const parsed = new Date(airdate);
  if (Number.isNaN(parsed.getTime())) return null;

  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(parsed);
};

export const formatRuntimeMinutes = (runtime?: number | null) => {
  if (runtime == null) return null;
  return `${runtime} minutes`;
};

export const formatSeasonEpisodeLabel = (season?: number | null, number?: number | null): string | null => {
  const seasonNum = typeof season === "number" ? season : null;
  const episodeNum = typeof number === "number" ? number : null;

  if (seasonNum && episodeNum) return `Season ${seasonNum} • Episode ${episodeNum}`;
  if (seasonNum) return `Season ${seasonNum}`;
  if (episodeNum) return `Episode ${episodeNum}`;
  return null;
};
