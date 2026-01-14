"use client";

import Select from "@atlaskit/select";

type GenreOption = { label: string; value: string };

type GenreSelectProps = {
  genres: string[];
  selectedGenre: string | null;
  onChange: (genre: string | null) => void;
  inputId?: string;
};

export function GenreSelect({
  genres,
  selectedGenre,
  onChange,
  inputId: providedInputId,
}: GenreSelectProps) {
  const options: GenreOption[] = genres.map((genre) => ({ label: genre, value: genre }));
  const value: GenreOption | null = selectedGenre
    ? { label: selectedGenre, value: selectedGenre }
    : null;
  const handleChange = (option: GenreOption | null) => onChange(option?.value ?? null);
  const inputId = providedInputId ?? "genre-select-input";
  const helperId = `${inputId}-helper`;

  return (
    <label htmlFor={inputId} className="flex flex-col gap-2 text-sm font-medium text-zinc-200">
      Genre
      <Select
        className="text-base"
        classNamePrefix="genre"
        inputId={inputId}
        aria-describedby={helperId}
        options={options}
        value={value}
        onChange={handleChange}
        placeholder="All genres"
        isClearable
      />
      <span id={helperId} className="text-xs font-normal text-zinc-400">
        Shift+G focuses this select. Esc clears search and genre filters.
      </span>
    </label>
  );
}
