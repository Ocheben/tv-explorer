type ShowAboutProps = {
  summary?: string;
};

export function ShowAbout({ summary }: ShowAboutProps) {
  if (!summary) return null;

  return (
    <section className="rounded-3xl border border-slate-800/70 bg-gradient-to-br from-slate-900/80 via-slate-950/70 to-black/80 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.55)] ring-1 ring-slate-900 md:p-8">
      <div className="mb-4 flex items-center gap-3">
        <div className="h-6 w-1.5 rounded-full bg-gradient-to-b from-indigo-400 to-violet-500" />
        <h2 className="text-2xl font-semibold text-slate-50">About</h2>
      </div>
      <p className="text-base leading-relaxed text-slate-200">{summary}</p>
    </section>
  );
}
