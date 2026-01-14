import {
  mapEpisodeDtoToEpisode,
  mapShowDtoToShowDetails,
  mapShowDtoToShowListItem,
} from "../mappers";
import type { TvMazeEpisodeDto, TvMazeShowDto } from "../types";

const baseShowDto = (overrides: Partial<TvMazeShowDto> = {}): TvMazeShowDto => ({
  id: 1,
  url: "http://example.com/show/1",
  name: "Example Show",
  type: "Scripted",
  language: "English",
  genres: [],
  status: "Running",
  runtime: null,
  averageRuntime: null,
  premiered: null,
  ended: null,
  officialSite: null,
  schedule: { time: "", days: [] },
  rating: { average: null },
  weight: 1,
  network: null,
  webChannel: null,
  dvdCountry: null,
  externals: { tvrage: null, thetvdb: null, imdb: null },
  image: null,
  summary: null,
  updated: 0,
  _links: { self: { href: "http://example.com" } },
  ...overrides,
});

const baseEpisodeDto = (overrides: Partial<TvMazeEpisodeDto> = {}): TvMazeEpisodeDto => ({
  id: 1,
  url: "http://example.com/episode/1",
  name: "Pilot",
  season: 1,
  number: 1,
  type: "Regular",
  airdate: null,
  airtime: null,
  airstamp: null,
  runtime: null,
  rating: { average: null },
  image: null,
  summary: null,
  _links: { self: { href: "http://example.com" } },
  ...overrides,
});

describe("tvmaze mappers", () => {
  it("handles null images and missing summaries for shows", () => {
    const dto = baseShowDto({ image: null, summary: null });

    const listItem = mapShowDtoToShowListItem(dto);
    const details = mapShowDtoToShowDetails(dto);

    expect(listItem.image).toBeUndefined();
    expect(listItem.summaryText).toBeUndefined();
    expect(details.image).toBeUndefined();
    expect(details.summaryText).toBeUndefined();
  });

  it("falls back to available image sizes", () => {
    const dto = baseShowDto({
      image: { medium: null, original: "http://example.com/original.jpg" },
    });

    const listItem = mapShowDtoToShowListItem(dto);

    expect(listItem.image).toEqual({
      medium: "http://example.com/original.jpg",
      original: "http://example.com/original.jpg",
    });
  });

  it("sanitizes show summaries", () => {
    const dto = baseShowDto({ summary: "<p>Hello&nbsp;World</p>" });
    const listItem = mapShowDtoToShowListItem(dto);

    expect(listItem.summaryText).toBe("Hello World");
  });

  it("parses showId from episode links and guards invalid values", () => {
    const dtoWithShow = baseEpisodeDto({
      _links: { self: { href: "http://example.com" }, show: { href: "http://api.tvmaze.com/shows/42" } },
    });
    const dtoWithoutShow = baseEpisodeDto({
      _links: { self: { href: "http://example.com" }, show: { href: "http://api.tvmaze.com/shows/invalid" } },
    });

    expect(mapEpisodeDtoToEpisode(dtoWithShow).showId).toBe(42);
    expect(mapEpisodeDtoToEpisode(dtoWithoutShow).showId).toBeUndefined();
  });
});
