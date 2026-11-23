import Link from "next/link";
import JsonLd from "./JsonLd";
import { ChevronLeftIcon } from "./icons";
import { breadcrumbSchema, type Crumb } from "@/lib/schema";

/** Visible breadcrumb trail + matching BreadcrumbList JSON-LD. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all: Crumb[] = [{ label: "الرئيسية", href: "/" }, ...items];

  return (
    <>
      <nav
        aria-label="مسار التصفح"
        className="border-b border-navy-100 bg-navy-50/70"
      >
        <div className="shell py-3">
          <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm">
            {all.map((crumb, i) => {
              const last = i === all.length - 1;
              return (
                <li key={i} className="flex items-center gap-1.5">
                  {i > 0 && (
                    <ChevronLeftIcon
                      className="h-3.5 w-3.5 text-navy-300"
                      aria-hidden
                    />
                  )}
                  {crumb.href && !last ? (
                    <Link prefetch={false}
                      href={crumb.href}
                      className="text-navy-600 underline-offset-4 transition-colors hover:text-brand-600 hover:underline"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span
                      aria-current={last ? "page" : undefined}
                      className={
                        last
                          ? "font-bold text-navy-800"
                          : "text-navy-700 font-semibold"
                      }
                    >
                      {crumb.label}
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </nav>
      <JsonLd data={breadcrumbSchema(items)} />
    </>
  );
}
