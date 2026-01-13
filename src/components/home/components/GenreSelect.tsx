"use client";

import Select from "@atlaskit/select";

type GenreOption = { label: string; value: string };

type GenreSelectProps = {
  genres: string[];
  selectedGenre: string | null;
  onChange: (genre: string | null) => void;
};

export function GenreSelect({ genres, selectedGenre, onChange }: GenreSelectProps) {
  const options: GenreOption[] = genres.map((genre) => ({ label: genre, value: genre }));
  const value: GenreOption | null = selectedGenre
    ? { label: selectedGenre, value: selectedGenre }
    : null;
  const handleChange = (option: GenreOption | null) => onChange(option?.value ?? null);

  return (
    <label className="flex flex-col gap-2 text-sm font-medium text-zinc-200">
      Genre
      <Select
        className="text-base"
        classNamePrefix="genre"
        options={options}
        value={value}
        onChange={handleChange}
        placeholder="All genres"
        isClearable
      />
    </label>
  );
}
