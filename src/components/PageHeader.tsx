import { Breadcrumbs } from "./Breadcrumbs";
import type { Crumb } from "@/lib/schema";

/** Navy banner used on all inner pages: breadcrumbs + eyebrow + H1. */
export function PageHeader({
  eyebrow,
  title,
  description,
  crumbs,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  crumbs: Crumb[];
}) {
  return (
    <>
      <Breadcrumbs items={crumbs} />
      <section className="relative overflow-hidden bg-[#102B40] py-12 text-white sm:py-16">
        <div
          className="absolute inset-0 bg-gradient-to-l from-navy-950 via-[#102B40] to-navy-900"
          aria-hidden
        />
        <div
          className="absolute -top-24 end-1/4 h-64 w-64 rounded-full bg-[#13B8B0]/10 blur-3xl"
          aria-hidden
        />
        <div
          className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-[#13B8B0] via-[#087F9B] to-[#13B8B0]"
          aria-hidden
        />

        <div className="shell relative text-right">
          <span className="eyebrow border-white/20 bg-white/10 text-[#13B8B0]">
            {eyebrow}
          </span>
          <h1 className="mt-4 max-w-3xl text-3xl font-black tracking-tight sm:text-4xl lg:text-[2.75rem] text-white">
            {title}
          </h1>
          {description && (
            <p className="mt-4 max-w-2xl text-base leading-8 text-zinc-300">
              {description}
            </p>
          )}
        </div>
      </section>
    </>
  );
}
