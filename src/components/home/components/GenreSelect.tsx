type GenreSelectProps = {
  genres: string[];
  selectedGenre: string | null;
  onChange: (genre: string | null) => void;
};

export function GenreSelect({ genres, selectedGenre, onChange }: GenreSelectProps) {
  return (
    <label className="flex flex-col gap-2 text-sm font-medium text-zinc-200">
      Genre
      <select
        value={selectedGenre ?? ""}
        onChange={(event) => onChange(event.target.value || null)}
        className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-3 text-base text-zinc-100 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/40"
      >
        <option value="">All genres</option>
        {genres.map((genre) => (
          <option key={genre} value={genre}>
            {genre}
          </option>
        ))}
      </select>
    </label>
  );
}
