import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

/** Centered section heading: orange eyebrow pill + title + accent divider. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  id,
  light = false,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  id?: string;
  light?: boolean;
  children?: ReactNode;
}) {
  return (
    <Reveal className="mx-auto mb-10 max-w-3xl text-center md:mb-14">
      <span className="eyebrow">{eyebrow}</span>
      <h2
        id={id}
        className={`mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl ${
          light ? "text-white" : "text-navy-800"
        }`}
      >
        {title}
      </h2>
      <div className="mx-auto mt-4 flex items-center justify-center gap-2" aria-hidden>
        <span className="h-1 w-10 rounded-full bg-navy-300/70" />
        <span className="h-2.5 w-2.5 rotate-45 rounded-[2px] bg-brand-500" />
        <span className="h-1 w-10 rounded-full bg-navy-300/70" />
      </div>
      {description && (
        <p
          className={`mt-4 text-base leading-8 ${
            light ? "text-navy-100/85" : "text-navy-600"
          }`}
        >
          {description}
        </p>
      )}
      {children}
    </Reveal>
  );
}
