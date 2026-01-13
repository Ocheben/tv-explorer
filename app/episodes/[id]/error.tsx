"use client";

type EpisodeErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function EpisodeError({ error, reset }: EpisodeErrorProps) {
  return (
    <div
      role="alert"
      aria-live="assertive"
      className="space-y-4 rounded-2xl border border-red-900/40 bg-red-950/40 p-6 text-red-100 ring-1 ring-red-900/40"
    >
      <div className="space-y-1">
        <h1 className="text-xl font-semibold">Something went wrong</h1>
        <p className="text-sm text-red-100/90">
          {error.message || "We couldn't load this episode right now."}
        </p>
      </div>

      <button
        type="button"
        onClick={reset}
        className="inline-flex items-center justify-center rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400"
      >
        Retry
      </button>
    </div>
  );
}
