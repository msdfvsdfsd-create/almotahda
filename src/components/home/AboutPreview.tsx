import Image from "next/image";
import Link from "next/link";
import { Reveal } from "../Reveal";
import { ArrowLeftIcon, AwardIcon, CheckIcon, UsersIcon, WrenchIcon } from "../icons";

const points = [
  "فريق فني متخصص في جميع التخصصات",
  "أدوات وقطع غيار معتمدة عالية الجودة",
  "أسعار مناسبة وشفافة قبل بدء العمل",
];

/** Homepage "about" preview — uses the real brand signage photo. */
export function AboutPreview() {
  return (
    <section aria-labelledby="about-heading" className="py-16 sm:py-24">
      <div className="shell grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Copy (appears on the right in RTL) */}
        <div>
          <Reveal>
            <span className="eyebrow">من نحن</span>
            <h2
              id="about-heading"
              className="mt-4 text-3xl font-extrabold tracking-tight text-navy-800 sm:text-4xl"
            >
              شركة المتحدة للصيانة والخدمات الفنية
            </h2>
          </Reveal>

          <Reveal delay={90}>
            <p className="mt-5 text-base leading-8 text-navy-600">
              نحن فريق عمل رائد في مجال الصيانة والخدمات الفنية، نقدم حلول
              صيانة شاملة لمنازل وشركات محافظة الشرقية بخبرة عملية تتجاوز عشر
              سنوات. هدفنا تحقيق أعلى معايير الجودة مع توفير الوقت والتكلفة
              على عميلنا.
            </p>
            <p className="mt-4 text-base leading-8 text-navy-600">
              من أول معاينة حتى تسليم المشروع، ستجد فريقًا منظّمًا يلتزم
              بالمواعيد ويشرح كل خطوة بشفافية — لأن راحة بالك أمانة نتحمّلها.
            </p>
          </Reveal>

          <Reveal delay={180}>
            <ul className="mt-7 flex flex-col gap-4">
              {points.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-100 text-brand-600">
                    <CheckIcon className="h-4 w-4" />
                  </span>
                  <span className="text-[15px] font-semibold leading-7 text-navy-700">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={260}>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link prefetch={false} href="/about" className="btn btn-dark">
                اعرف المزيد عنّا
                <ArrowLeftIcon className="h-5 w-5" />
              </Link>
              <Link prefetch={false} href="/contact" className="btn btn-outline-dark">
                احجز معاينة
              </Link>
            </div>
          </Reveal>
        </div>

        {/* Visual: real signage photo + overlay badges */}
        <Reveal className="relative" delay={120}>
          <div className="relative overflow-hidden rounded-[2rem] border border-navy-100 shadow-soft">
            <Image
              src="/images/brand-signage.png"
              alt="لافتة المتحدة للصيانة والخدمات الفنية المضيئة في مقر الشركة"
              width={1536}
              height={1024}
              className="h-full w-full object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority={false}
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-navy-950/55 via-transparent to-transparent"
              aria-hidden
            />
          </div>

          {/* experience badge */}
          <div className="absolute -bottom-6 -start-4 flex items-center gap-3 rounded-2xl border border-brand-100 bg-white px-5 py-4 shadow-2xl sm:-start-8">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-navy-800 text-brand-400">
              <AwardIcon className="h-6 w-6" />
            </span>
            <span className="flex flex-col">
              <span className="text-base font-extrabold leading-6 text-navy-800">
                خبرة أكثر من 10 سنوات
              </span>
              <span className="text-xs font-semibold text-navy-500">
                في خدمة المنازل والمنشآت
              </span>
            </span>
          </div>

          {/* small floating chip */}
          <div className="absolute -top-5 end-4 hidden items-center gap-2 rounded-2xl border border-navy-100 bg-white px-4 py-3 shadow-xl sm:flex">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600">
              <WrenchIcon className="h-5 w-5" />
            </span>
            <span className="flex flex-col">
              <span className="text-sm font-extrabold text-navy-800">
                فنيون متخصصون
              </span>
              <span className="text-[11px] font-semibold text-navy-500">
                بضمان مكتوب
              </span>
            </span>
          </div>

          {/* decorative users chip */}
          <div className="absolute -bottom-5 end-6 hidden items-center gap-2 rounded-2xl border border-navy-100 bg-white px-4 py-3 shadow-xl sm:flex">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-navy-800 text-white">
              <UsersIcon className="h-5 w-5" />
            </span>
            <span className="text-sm font-extrabold text-navy-800">
              عملاء يثقون بنا
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
