"use client";

import Select from "@atlaskit/select";
import type { StylesConfig } from "@atlaskit/select";

type GenreOption = { label: string; value: string };

type GenreSelectProps = {
  genres: string[];
  selectedGenre: string | null;
  onChange: (genre: string | null) => void;
  inputId?: string;
};

const selectStyles: StylesConfig<GenreOption> = {
  control: (base) => ({
    ...base,
    backgroundColor: "rgba(2,6,23,0.8)",
    borderColor: "rgb(51,65,85)",
    borderRadius: "0.75rem",
    minHeight: "48px",
    boxShadow: "inset 0 1px 0 rgba(255,255,255,0.04)",
  }),
  menu: (base) => ({
    ...base,
    backgroundColor: "rgb(15,23,42)",
    borderRadius: "0.75rem",
    overflow: "hidden",
  }),
  option: (base, state) => ({
    ...base,
    backgroundColor: state.isFocused ? "rgba(45,212,191,0.1)" : "transparent",
    color: "rgb(226,232,240)",
  }),
  singleValue: (base) => ({ ...base, color: "rgb(226,232,240)" }),
  placeholder: (base) => ({ ...base, color: "rgb(148,163,184)" }),
  input: (base) => ({ ...base, color: "rgb(226,232,240)" }),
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
    <label htmlFor={inputId} className="flex flex-col gap-2 text-sm font-medium text-slate-200">
      <span className="text-xs uppercase tracking-[0.2em] text-teal-200">Genre</span>
      <Select
        className="text-base"
        classNamePrefix="genre"
        id={inputId}
        aria-describedby={helperId}
        options={options}
        value={value}
        onChange={handleChange}
        placeholder="All genres"
        isClearable
        styles={selectStyles}
      />
      <span id={helperId} className="text-xs font-normal text-slate-400">
        Shift+G
      </span>
    </label>
  );
}
