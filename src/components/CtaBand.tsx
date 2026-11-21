import Link from "next/link";
import { PhoneIcon, SendIcon, WhatsAppIcon, ArrowLeftIcon } from "./icons";
import { displayPhone, site } from "@/content/site";

const whatsappUrl = `https://wa.me/${site.whatsapp}`;

/** Full-width conversion band — navy + brand pattern. */
export function CtaBand() {
  return (
    <section
      aria-label="اطلب خدمتك الآن"
      className="relative overflow-hidden bg-navy-900 py-14 sm:py-16"
    >
      <div className="brand-pattern absolute inset-0" aria-hidden />
      {/* orange diagonal accent */}
      <div
        className="absolute -end-24 -top-24 h-72 w-72 rotate-12 rounded-[4rem] bg-brand-500/15 blur-2xl"
        aria-hidden
      />
      <div
        className="absolute -bottom-28 -start-16 h-72 w-72 -rotate-12 rounded-[4rem] bg-brand-500/10 blur-2xl"
        aria-hidden
      />

      <div className="shell relative flex flex-col items-center gap-8 text-center lg:flex-row lg:justify-between lg:text-start">
        <div className="max-w-2xl">
          <span className="eyebrow border-brand-500/30 bg-brand-500/10 text-brand-300">
            <SendIcon className="h-3.5 w-3.5" />
            استجابة سريعة
          </span>
          <h2 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">
            عندك عطل مستعجل؟ فريقنا جاهز للخروج إليك اليوم
          </h2>
          <p className="mt-3 text-base leading-8 text-navy-100/85">
            اتصل بنا أو أرسل رسالة واتساب بوصف العطل، وسنؤكد لك موعد الوصول
            وتقدير التكلفة قبل بدء أي عمل.
          </p>
        </div>

        <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
          <a href={`tel:${site.phoneHref}`} className="btn btn-primary px-6 py-4">
            <PhoneIcon className="h-5 w-5" />
            <span dir="ltr">{displayPhone}</span>
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost-light px-6 py-4"
          >
            <WhatsAppIcon className="h-5 w-5" />
            واتساب مباشر
          </a>
        </div>
      </div>

      <div className="shell relative mt-10 text-center">
        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-sm font-bold text-brand-300 underline-offset-4 transition-colors hover:text-brand-400 hover:underline"
        >
          أو تصفّح جميع الخدمات أولًا
          <ArrowLeftIcon className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
