type EpisodeSummaryCardProps = {
  summary?: string | null;
};

export function EpisodeSummaryCard({ summary }: EpisodeSummaryCardProps) {
  return (
    <div className="mt-8 rounded-3xl border border-slate-800/70 bg-gradient-to-br from-[#0f152b]/95 via-[#0d1325]/90 to-[#0b101f]/95 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
      <div className="flex items-center gap-3">
        <span className="h-6 w-1 rounded-full bg-gradient-to-b from-indigo-400 to-violet-400" />
        <h2 className="text-xl font-semibold text-slate-50">Episode Summary</h2>
      </div>
      {summary ? (
        <p className="mt-4 text-base leading-relaxed text-slate-300">{summary}</p>
      ) : (
        <div className="mt-4 rounded-2xl border border-dashed border-slate-700/80 bg-slate-900/60 p-4">
          <p className="text-sm text-slate-400">No summary available for this episode.</p>
        </div>
      )}
    </div>
  );
}
