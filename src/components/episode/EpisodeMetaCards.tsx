import Image from "next/image";

type EpisodeMetaCardsProps = {
  airdate: string;
  runtime: string;
};

export function EpisodeMetaCards({ airdate, runtime }: EpisodeMetaCardsProps) {
  return (
    <div className="mt-6 grid gap-4 sm:grid-cols-2">
      <div className="flex items-center gap-3 rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-indigo-500/15 to-indigo-500/5 px-4 py-3 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.8)]">
        <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-indigo-500/15 shadow-[0_10px_32px_-16px_rgba(99,102,241,0.8)]">
          <Image src="/assets/793801342f9d8fecd6e44985d2fed51653c5a4d7.svg" alt="" width={24} height={24} />
        </span>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-300">Air Date</p>
          <p className="text-lg font-semibold text-slate-50">{airdate}</p>
        </div>
      </div>

      <div className="flex items-center gap-3 rounded-2xl border border-violet-500/30 bg-gradient-to-br from-violet-500/15 to-violet-500/5 px-4 py-3 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.8)]">
        <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-violet-500/15 shadow-[0_10px_32px_-16px_rgba(139,92,246,0.8)]">
          <Image src="/assets/1e60eeb71f1367251728a6b319bd4c4c3aa8696f.svg" alt="" width={24} height={24} />
        </span>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-300">Runtime</p>
          <p className="text-lg font-semibold text-slate-50">{runtime}</p>
        </div>
      </div>
    </div>
  );
}
