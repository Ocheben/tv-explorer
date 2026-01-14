import Image from "next/image";

type EpisodeHeroMediaProps = {
  imageSrc: string | null;
  altText: string;
  titleInitial: string;
};

export function EpisodeHeroMedia({ imageSrc, altText, titleInitial }: EpisodeHeroMediaProps) {
  return (
    <div className="mt-8 overflow-hidden rounded-3xl border border-slate-800/70 bg-slate-900/40 shadow-[0_24px_80px_rgba(0,0,0,0.55)]">
      <div className="relative aspect-[16/9]">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={altText}
            fill
            sizes="(max-width: 768px) 100vw, 1040px"
            className="object-cover"
            priority
          />
        ) : (
          <div className="flex h-full items-center justify-center text-6xl font-bold uppercase text-slate-600">
            {titleInitial}
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="inline-flex size-16 items-center justify-center rounded-full border border-indigo-300/60 bg-gradient-to-br from-indigo-500 to-violet-500 shadow-[0_16px_50px_rgba(99,102,241,0.45)]">
            <Image src="/assets/8960033b61eef9503ca0f36a88a3c060986e2468.svg" alt="Play" width={36} height={36} />
          </span>
        </div>
      </div>
    </div>
  );
}
