import { QuoteIcon, StarFilledIcon } from "./icons";
import { Reveal } from "./Reveal";
import { testimonials } from "@/content/testimonials";

/** Client reviews grid — static (no carousel JS). */
export function TestimonialsSection() {
  return (
    <section aria-labelledby="testimonials-heading" className="bg-navy-50/60 py-16 sm:py-20">
      <div className="shell">
        <Reveal className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="eyebrow">آراء العملاء</span>
            <h2
              id="testimonials-heading"
              className="mt-4 text-3xl font-extrabold tracking-tight text-navy-800 sm:text-4xl"
            >
              ثقة عملائنا هي أفضل ضمان
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-navy-600">
            نفخر بثقة عملائنا في الزقازيق والشرقية، ونعمل على الحفاظ عليها في
            كل عمل ننفذه.
          </p>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 90}>
              <figure className="card relative flex h-full flex-col p-6">
                <QuoteIcon
                  className="absolute end-5 top-5 h-9 w-9 text-brand-100"
                  aria-hidden
                />
                <div
                  className="flex items-center gap-1 text-brand-500"
                  aria-label={`تقييم ${t.rating} من 5`}
                >
                  {Array.from({ length: t.rating }).map((_, s) => (
                    <StarFilledIcon key={s} className="h-4.5 w-4.5" />
                  ))}
                </div>

                <blockquote className="mt-4 flex-1 text-[15px] leading-8 text-navy-700">
                  {t.text}
                </blockquote>

                <figcaption className="mt-5 flex items-center gap-3 border-t border-navy-100 pt-4">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-navy-700 to-navy-900 font-extrabold text-white">
                    {t.name.charAt(0)}
                  </span>
                  <span className="flex flex-col">
                    <span className="text-sm font-extrabold text-navy-800">
                      {t.name}
                    </span>
                    <span className="text-xs text-navy-500">
                      {t.location} · {t.service}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
