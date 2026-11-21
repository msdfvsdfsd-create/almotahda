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
      <section className="relative overflow-hidden bg-navy-900 py-12 text-white sm:py-16">
        <div
          className="absolute inset-0 bg-gradient-to-l from-navy-950 via-navy-900 to-navy-800"
          aria-hidden
        />
        <div className="brand-pattern absolute inset-0 opacity-60" aria-hidden />
        <div
          className="absolute -top-24 end-1/4 h-64 w-64 rounded-full bg-brand-500/12 blur-3xl"
          aria-hidden
        />
        <div
          className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-brand-500 via-brand-400 to-brand-500"
          aria-hidden
        />

        <div className="shell relative">
          <span className="eyebrow border-brand-500/30 bg-brand-500/10 text-brand-300">
            {eyebrow}
          </span>
          <h1 className="mt-4 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[2.75rem]">
            {title}
          </h1>
          {description && (
            <p className="mt-4 max-w-2xl text-base leading-8 text-navy-100/85">
              {description}
            </p>
          )}
        </div>
      </section>
    </>
  );
}
