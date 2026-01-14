export function HomeHero() {
  return (
    <section className="overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-br from-teal-500/15 via-cyan-400/10 to-slate-950 shadow-2xl">
      <div className="grid gap-8 p-8 md:grid-cols-[1.1fr,0.9fr] md:p-12">
        <div className="space-y-6">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-teal-200">
            TV Explorer
          </p>
          <div className="space-y-4">
            <h1 className="text-4xl font-semibold leading-tight text-slate-50 sm:text-5xl">
              Discover your next series
            </h1>
            <p className="max-w-2xl text-base text-slate-200/80 sm:text-lg">
              Browse live TVMaze data with instant search, genre filters, and accessible keyboard
              shortcuts.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#explore"
              className="inline-flex items-center gap-2 rounded-xl bg-teal-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-teal-500/30 transition hover:bg-teal-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300"
            >
              Start exploring
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
