type MetaChipProps = {
  label: string;
  value: string;
  tone?: "amber" | "indigo" | "violet";
};

const toneStyles: Record<NonNullable<MetaChipProps["tone"]>, string> = {
  amber: "from-amber-500/15 to-amber-400/10 border-amber-400/30 shadow-amber-500/20",
  indigo: "from-indigo-500/15 to-indigo-400/10 border-indigo-400/30 shadow-indigo-500/20",
  violet: "from-violet-500/15 to-violet-400/10 border-violet-400/30 shadow-violet-500/20",
};

function MetaChip({ label, value, tone = "indigo" }: MetaChipProps) {
  return (
    <div
      className={`flex flex-col gap-1 rounded-2xl border bg-gradient-to-br px-4 py-3 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.6)] ${toneStyles[tone]}`}
    >
      <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-300">
        {label}
      </span>
      <span className="text-xl font-bold text-slate-50">{value}</span>
    </div>
  );
}

type ShowMetaChipsProps = {
  rating?: number;
  premiered?: string;
  status?: string;
};

export function ShowMetaChips({ rating, premiered, status }: ShowMetaChipsProps) {
  const chips: Array<MetaChipProps | null> = [
    rating != null ? { label: "Rating", value: `${rating.toFixed(1)}/10`, tone: "amber" } : null,
    premiered
      ? (() => {
          const year = new Date(premiered).getFullYear();
          if (Number.isNaN(year)) return null;
          return { label: "Premiered", value: year.toString(), tone: "indigo" } as const;
        })()
      : null,
    status ? { label: "Status", value: status, tone: "violet" } : null,
  ];

  const visibleChips = chips.filter(Boolean) as MetaChipProps[];
  if (visibleChips.length === 0) return null;

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {visibleChips.map((chip) => (
        <MetaChip key={chip.label} {...chip} />
      ))}
    </div>
  );
}
