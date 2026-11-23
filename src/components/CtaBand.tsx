import Link from "next/link";
import { PhoneIcon, SendIcon, WhatsAppIcon, ArrowLeftIcon } from "./icons";
import { displayPhone, site } from "@/content/site";

const whatsappUrl = `https://wa.me/${site.whatsapp}`;

/** Full-width conversion band — navy + brand pattern. */
export function CtaBand() {
  return (
    <section
      aria-label="اطلب خدمتك الآن"
      className="relative overflow-hidden bg-[#102B40] py-14 sm:py-16 text-white"
    >
      <div
        className="absolute -end-24 -top-24 h-72 w-72 rotate-12 rounded-[4rem] bg-[#13B8B0]/10 blur-2xl"
        aria-hidden
      />
      <div
        className="absolute -bottom-28 -start-16 h-72 w-72 -rotate-12 rounded-[4rem] bg-[#087F9B]/15 blur-2xl"
        aria-hidden
      />

      <div className="shell relative flex flex-col items-center gap-8 text-center lg:flex-row lg:justify-between lg:text-right">
        <div className="max-w-2xl text-right">
          <span className="eyebrow border-white/20 bg-white/10 text-[#13B8B0]">
            <SendIcon className="h-3.5 w-3.5" />
            استجابة وتنسيق سريع
          </span>
          <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-black text-white">
            تحتاج صيانة لتكييفك أو جهازك المنزلي اليوم؟
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-8 text-zinc-300">
            تواصل مباشرة مع <strong className="text-white">{site.engineer.name}</strong> عبر الهاتف أو واتساب لتأكيد موعد الفحص وتحديد التكلفة قبل بدء أي عمل.
          </p>
        </div>

        <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
          <a href={`tel:${site.phoneHref}`} className="btn btn-turquoise px-6 py-3.5 font-bold">
            <PhoneIcon className="h-4 w-4" />
            <span dir="ltr">{displayPhone}</span>
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost-light px-6 py-3.5 font-bold"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>واتساب مباشر</span>
          </a>
        </div>
      </div>

      <div className="shell relative mt-8 text-center">
        <Link prefetch={false}
          href="/services"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#13B8B0] transition-colors hover:text-white"
        >
          <span>استعراض كافة خدمات وتخصصات الشركة</span>
          <ArrowLeftIcon className="h-3.5 w-3.5" />
        </Link>
      </div>
    </section>
  );
}
