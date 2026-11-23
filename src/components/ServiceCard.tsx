import Link from "next/link";
import { ArrowLeftIcon, ServiceIcon } from "./icons";
import { accentGradient } from "@/lib/accents";
import type { Service } from "@/content/services";

/** Service card used on the homepage, services index and related sections. */
export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link prefetch={false}
      href={`/services/${service.slug}`}
      className="group card relative flex h-full flex-col overflow-hidden p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-300 hover:shadow-soft"
    >
      {/* top accent hairline */}
      <span
        className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${accentGradient[service.accent]}`}
        aria-hidden
      />

      <span
        className={`grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-lg ${accentGradient[service.accent]}`}
      >
        <ServiceIcon name={service.icon} className="h-7 w-7" />
      </span>

      <h3 className="mt-5 text-lg font-extrabold text-navy-800 transition-colors group-hover:text-brand-600">
        {service.title}
      </h3>
      <p className="mt-2.5 flex-1 text-sm leading-7 text-navy-600">
        {service.summary}
      </p>

      <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand-600">
        تفاصيل الخدمة
        <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-50 transition-all duration-300 group-hover:bg-brand-500 group-hover:text-white">
          <ArrowLeftIcon className="h-4 w-4" />
        </span>
      </span>
    </Link>
  );
}
