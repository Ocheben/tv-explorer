import Image from "next/image";
import Link from "next/link";

type Breadcrumb = { label: string; href?: string };

type EpisodeBreadcrumbsProps = {
  backHref: string;
  backLabel: string;
  breadcrumbs: Breadcrumb[];
};

export function EpisodeBreadcrumbs({ backHref, backLabel, breadcrumbs }: EpisodeBreadcrumbsProps) {
  return (
    <div className="flex flex-col gap-2 text-sm text-slate-400">
      <Link
        href={backHref}
        className="inline-flex w-fit items-center gap-2 rounded-full border border-slate-800/60 bg-slate-900/60 px-3 py-1.5 font-semibold text-slate-200 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.7)] transition hover:border-indigo-500/50 hover:text-slate-50 hover:shadow-[0_12px_40px_-18px_rgba(99,102,241,0.35)]"
      >
        <Image src="/assets/f97b9de5061282d86f0fa4e77ba30a54d93e1545.svg" alt="" width={14} height={14} />
        {backLabel}
      </Link>

      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
        {breadcrumbs.map((crumb, index) => (
          <div key={`${crumb.label}-${index}`} className="flex items-center gap-2">
            {crumb.href ? (
              <Link href={crumb.href} className="font-medium text-slate-300 transition hover:text-slate-100">
                {crumb.label}
              </Link>
            ) : (
              <span className="font-semibold text-slate-100">{crumb.label}</span>
            )}
            {index < breadcrumbs.length - 1 ? (
              <Image src="/assets/b7c9fd2d038a98273b75e97c117c55da7ce00378.svg" alt="" width={12} height={4} />
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}
