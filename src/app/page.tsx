import Image from "next/image";
import Link from "next/link";
import { site, displayPhone, displayPhone2 } from "@/content/site";
import { services } from "@/content/services";
import { generalFaqs } from "@/content/faqs";
import {
  PhoneIcon,
  WhatsAppIcon,
  ShieldCheckIcon,
  ClockIcon,
  MapPinIcon,
  WrenchIcon,
  SparklesIcon,
  CheckIcon,
  ArrowLeftIcon,
  ServiceIcon,
  AwardIcon,
  UsersIcon,
  BuildingIcon,
  SnowflakeIcon,
} from "@/components/icons";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ContactForm } from "@/components/ContactForm";
import { InteractiveTroubleshooter } from "@/components/home/InteractiveTroubleshooter";
import { WorkPortfolio } from "@/components/home/WorkPortfolio";
import { LatestPosts } from "@/components/home/LatestPosts";
import { publishedAreas } from "@/content/areas";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "المتحدة للأجهزة الكهربائية | صيانة تكييف وأجهزة منزلية بالزقازيق",
  absolute: true,
  description:
    "المتحدة لصيانة الأجهزة المنزلية في الزقازيق: صيانة الأجهزة الكهربائية المنزلية والتكييف في الشرقية بإشراف م. محمد علي. ثلاجات، غسالات، غسالات أطباق وأفران. معاينة وتكلفة قبل العمل. اتصل: 01037102101.",
  path: "/",
});

export default function HomePage() {
  const homeFaqs = generalFaqs.slice(0, 5);

  return (
    <>
      {/* 1. CORPORATE PREMIUM HERO SECTION */}
      <section className="relative overflow-hidden hero-corporate text-white pt-12 pb-20 lg:pt-16 lg:pb-28 border-b border-navy-800">
        {/* Soft Ambient Lights */}
        <div className="absolute top-1/4 -right-24 w-[480px] h-[480px] rounded-full bg-[#13B8B0]/10 blur-[130px] pointer-events-none ambient-light-1" />
        <div className="absolute bottom-10 -left-20 w-[480px] h-[480px] rounded-full bg-[#087F9B]/15 blur-[130px] pointer-events-none ambient-light-2" />

        <div className="shell relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Right Column: Hero Typography & Actions */}
            <div className="lg:col-span-7 space-y-6 text-right">
              {/* Official Status Pill */}
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-[#13B8B0] text-xs font-bold shadow-xs backdrop-blur-md">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                </span>
                <span>خدمات التبريد والتكييف وصيانة الأجهزة بالشرقية</span>
              </div>

              {/* Headline */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-[52px] font-black leading-[1.25] text-white tracking-tight">
                المتحدة للأجهزة الكهربائية <br />
                <span className="bg-gradient-to-l from-[#13B8B0] via-teal-200 to-white bg-clip-text text-transparent font-black">
                  تكييف وأجهزة منزلية بالزقازيق
                </span>
              </h1>

              {/* Subhead */}
              <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-2xl">
                {site.heroSubtitle}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <a
                  href="#contact"
                  className="btn btn-turquoise text-xs sm:text-sm py-3 px-5 font-bold"
                >
                  <WrenchIcon className="h-4 w-4" />
                  <span>احجز خدمة الآن</span>
                </a>

                <a
                  href={`tel:${site.phoneHref}`}
                  className="btn btn-ghost-light text-xs sm:text-sm py-3 px-4 font-bold inline-flex items-center gap-2"
                  dir="ltr"
                >
                  <PhoneIcon className="h-4 w-4 text-[#13B8B0]" />
                  <span>{displayPhone}</span>
                </a>

                <a
                  href={`tel:${site.phone2Href}`}
                  className="btn btn-ghost-light text-xs sm:text-sm py-3 px-4 font-bold inline-flex items-center gap-2"
                  dir="ltr"
                >
                  <PhoneIcon className="h-4 w-4 text-[#E9AD55]" />
                  <span>{displayPhone2}</span>
                </a>

                <a
                  href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
                    "السلام عليكم م. محمد علي، أحتاج استفسار وحجز صيانة من موقع المتحدة."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm py-3 px-4 font-bold inline-flex items-center gap-2"
                >
                  <WhatsAppIcon className="h-4 w-4 text-white" />
                  <span>واتساب مباشر</span>
                </a>
              </div>

              {/* Quick Trust Strip */}
              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-y-2 gap-x-5 text-xs font-semibold text-zinc-300">
                <div className="flex items-center gap-1.5">
                  <SnowflakeIcon className="h-4 w-4 text-[#13B8B0] shrink-0" />
                  <span>التبريد والتكييف</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckIcon className="h-4 w-4 text-[#13B8B0] shrink-0" />
                  <span>غسالات فوق أوتوماتيك</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckIcon className="h-4 w-4 text-[#13B8B0] shrink-0" />
                  <span>غسالات الأطباق</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckIcon className="h-4 w-4 text-[#13B8B0] shrink-0" />
                  <span>المجفف (الدراير)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPinIcon className="h-4 w-4 text-[#E9AD55] shrink-0" />
                  <span>الزقازيق والشرقية</span>
                </div>
              </div>
            </div>

            {/* Left Column: Official Profile Spotlight Card */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl p-6 sm:p-7 card-navy-glass text-white space-y-6">
                {/* Person Portrait with Circular Frame */}
                <div className="flex items-center gap-4 border-b border-white/10 pb-5">
                  <div className="relative h-20 w-20 sm:h-24 sm:w-24 shrink-0 rounded-full overflow-hidden border-2 border-[#13B8B0] shadow-lg bg-navy-900">
                    <Image
                      src="/images/eng-mohamed-ali-circle.png"
                      alt="م. محمد علي - مسؤول المتحدة للصيانة"
                      fill
                      className="object-cover"
                      priority
                    />
                  </div>
                  <div className="space-y-1 text-right">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#13B8B0]/20 text-[#13B8B0] text-[11px] font-bold border border-[#13B8B0]/30 inline-block">
                      إدارة وإشراف هندسي
                    </span>
                    <h2 className="text-lg sm:text-xl font-black text-white">
                      {site.engineer.name}
                    </h2>
                    <p className="text-xs text-zinc-300">
                      {site.engineer.title}
                    </p>
                  </div>
                </div>

                {/* Core Specialization Pills */}
                <div className="space-y-2.5 text-right">
                  <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider block">
                    نطاق تخصصات الشركة والأجهزة:
                  </span>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="p-2 rounded-xl bg-white/5 border border-white/10 flex items-center gap-2 text-zinc-200">
                      <CheckIcon className="h-3.5 w-3.5 text-[#13B8B0] shrink-0" />
                      <span>تأسيس وتركيب التكييف</span>
                    </div>
                    <div className="p-2 rounded-xl bg-white/5 border border-white/10 flex items-center gap-2 text-zinc-200">
                      <CheckIcon className="h-3.5 w-3.5 text-[#13B8B0] shrink-0" />
                      <span>تمديدات مواسير النحاس</span>
                    </div>
                    <div className="p-2 rounded-xl bg-white/5 border border-white/10 flex items-center gap-2 text-zinc-200">
                      <CheckIcon className="h-3.5 w-3.5 text-[#13B8B0] shrink-0" />
                      <span>صيانة وإصلاح التكييف</span>
                    </div>
                    <div className="p-2 rounded-xl bg-white/5 border border-white/10 flex items-center gap-2 text-zinc-200">
                      <CheckIcon className="h-3.5 w-3.5 text-[#13B8B0] shrink-0" />
                      <span>الثلاجات والديب فريزر</span>
                    </div>
                    <div className="p-2 rounded-xl bg-white/5 border border-white/10 flex items-center gap-2 text-zinc-200">
                      <CheckIcon className="h-3.5 w-3.5 text-[#13B8B0] shrink-0" />
                      <span>غسالات أوتوماتيك وفوق أوتوماتيك</span>
                    </div>
                    <div className="p-2 rounded-xl bg-white/5 border border-white/10 flex items-center gap-2 text-zinc-200">
                      <CheckIcon className="h-3.5 w-3.5 text-[#13B8B0] shrink-0" />
                      <span>غسالات الأطباق ومجففات الملابس</span>
                    </div>
                  </div>
                </div>

                {/* Direct Connect Box */}
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-3">
                  <div className="flex items-center justify-between text-xs font-bold text-zinc-300">
                    <span>أرقام الاتصال المباشر:</span>
                    <span className="text-emerald-400 font-bold text-[11px]">متاح للاتصال الآن</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2" dir="ltr">
                    <a
                      href={`tel:${site.phoneHref}`}
                      className="btn btn-turquoise w-full py-2.5 text-xs sm:text-sm font-black justify-center gap-1.5"
                    >
                      <PhoneIcon className="h-4 w-4" />
                      <span>{displayPhone}</span>
                    </a>
                    <a
                      href={`tel:${site.phone2Href}`}
                      className="btn bg-white/15 hover:bg-white/25 text-white border border-white/20 w-full py-2.5 text-xs sm:text-sm font-black justify-center gap-1.5"
                    >
                      <PhoneIcon className="h-4 w-4 text-[#13B8B0]" />
                      <span>{displayPhone2}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. VERIFIED FEATURES BAR */}
      <section className="bg-white border-b border-zinc-200/80 py-5">
        <div className="shell">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-zinc-50 border border-zinc-200/70 text-right">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-teal-50 text-[#087F9B]">
                <WrenchIcon className="h-5 w-5" />
              </span>
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-[#102B40]">
                  خدمات تركيب وصيانة
                </h4>
                <p className="text-[11px] text-[#475569]">تنفيذ شامل لكافة التجهيزات</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-xl bg-zinc-50 border border-zinc-200/70 text-right">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-teal-50 text-[#087F9B]">
                <SnowflakeIcon className="h-5 w-5" />
              </span>
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-[#102B40]">
                  تخصص في التبريد والتكييف
                </h4>
                <p className="text-[11px] text-[#475569]">تأسيس ومواسير وصيانة</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-xl bg-zinc-50 border border-zinc-200/70 text-right">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-teal-50 text-[#087F9B]">
                <ServiceIcon name="refrigerator" className="h-5 w-5" />
              </span>
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-[#102B40]">
                  صيانة الأجهزة المنزلية
                </h4>
                <p className="text-[11px] text-[#475569]">غسالات، أطباق، مجففات، ثلاجات</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-xl bg-zinc-50 border border-zinc-200/70 text-right">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-teal-50 text-[#087F9B]">
                <PhoneIcon className="h-5 w-5" />
              </span>
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-[#102B40]">
                  تواصل مباشر مع الشركة
                </h4>
                <p className="text-[11px] text-[#475569]">بدون وسطاء أو تأخير</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORE SERVICES SECTION (6 OFFICIAL SERVICES) */}
      <section className="py-20 bg-[#F3F5F4]" id="services">
        <div className="shell space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="eyebrow">
              <WrenchIcon className="h-4 w-4" />
              خدمات وتخصصات الشركة
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#102B40]">
              خدمات هندسية متخصصة في التكييف والأجهزة المنزلية
            </h2>
            <p className="text-sm sm:text-base text-[#475569]">
              نقدم حلولاً متكاملة تجمع بين الدقة الفنية وجودة قطع الغيار والاهتمام براحة العميل في الزقازيق والشرقية.
            </p>
          </div>

          {/* 6 Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <div
                key={service.slug}
                className="card-corporate overflow-hidden flex flex-col justify-between group"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-900">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute bottom-3 end-3">
                      <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/90 text-[#087F9B] shadow-sm">
                        <ServiceIcon name={service.icon} className="h-5 w-5" />
                      </span>
                    </div>
                  </div>

                  <div className="p-6 space-y-3 text-right">
                    <span className="text-[11px] font-extrabold text-[#087F9B]">
                      {service.shortTitle}
                    </span>
                    <h3 className="text-lg font-bold text-[#102B40] leading-snug">
                      {service.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#475569] leading-relaxed line-clamp-3">
                      {service.summary}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <Link prefetch={false}
                    href={`/services/${service.slug}`}
                    className="btn btn-outline-dark w-full py-2.5 text-xs font-bold justify-between group-hover:bg-[#087F9B] group-hover:border-[#087F9B] group-hover:text-white transition-all"
                  >
                    <span>عرض التفاصيل</span>
                    <ArrowLeftIcon className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ABOUT COMPANY & OWNER SECTION */}
      <section className="py-20 bg-white border-y border-zinc-200/80" id="about">
        <div className="shell">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Right: Owner Image in Circular / Rounded Frame */}
            <div className="lg:col-span-5 order-2 lg:order-1 text-center">
              <div className="relative mx-auto max-w-sm rounded-3xl p-4 bg-[#F3F5F4] border border-zinc-200/90 shadow-md space-y-4">
                <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-navy-950 border border-zinc-200">
                  <Image
                    src="/images/eng-mohamed-ali.png"
                    alt="م. محمد علي - صاحب ومسؤول شركة المتحدة للصيانة"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-3 bg-white rounded-xl border border-zinc-200 text-center space-y-0.5">
                  <div className="text-base font-black text-[#102B40]">
                    {site.engineer.name}
                  </div>
                  <div className="text-xs text-[#087F9B] font-bold">
                    صاحب ومسؤول {site.name}
                  </div>
                  <div className="text-[11px] text-[#475569]">
                    الزقازيق ومحافظة الشرقية
                  </div>
                </div>
              </div>
            </div>

            {/* Left: About Text & Philosophy */}
            <div className="lg:col-span-7 space-y-6 text-right order-1 lg:order-2">
              <span className="eyebrow">
                <AwardIcon className="h-4 w-4" />
                عن الشركة والمسؤول
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#102B40] leading-tight">
                خبرة واهتمام.. لأن راحتك تهمنا
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-[#475569] leading-relaxed">
                <p>
                  تأسست <strong className="text-[#102B40]">المتحدة للصيانة (Al Motahda Maintenance)</strong> تحت إدارة <strong className="text-[#102B40]">{site.engineer.name}</strong> لتقديم نموذج عمل هندسي متميز في قطاع التبريد والتكييف وصيانة الأجهزة المنزلية.
                </p>
                <p>
                  ترتكز فلسفة عملنا على أن راحة العميل تبدأ من التشخيص الصحيح والدقة المتناهية في أعمال التركيب والتمديد، واستخدام أفضل الخامات المعزولة وقطع الغيار المطابقة للمواصفات الفنية، لضمان استدامة عمل الأجهزة بأعلى كفاءة تشغيلية.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-[#F3F5F4] border border-zinc-200 text-right space-y-1">
                  <div className="text-xs font-bold text-[#087F9B]">اسم الشركة الرسمي</div>
                  <div className="text-sm font-extrabold text-[#102B40]">{site.name} ({site.nameEn})</div>
                </div>
                <div className="p-4 rounded-xl bg-[#F3F5F4] border border-zinc-200 text-right space-y-1">
                  <div className="text-xs font-bold text-[#087F9B]">المسؤول المباشر</div>
                  <div className="text-sm font-extrabold text-[#102B40]">{site.engineer.name}</div>
                </div>
              </div>

              <div className="pt-2 flex items-center gap-4">
                <a
                  href={`tel:${site.phoneHref}`}
                  className="btn btn-primary text-sm py-3 px-6 font-bold"
                >
                  <PhoneIcon className="h-4 w-4" />
                  <span>تواصل مع م. محمد علي</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE AL MOTAHDA SECTION (NAVY BACKGROUND) */}
      <section className="py-20 bg-[#102B40] text-white">
        <div className="shell space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-[#13B8B0] text-xs font-bold border border-white/15">
              <AwardIcon className="h-4 w-4" />
              معايير الجودة والالتزام
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white">
              لماذا تختار شركة المتحدة للصيانة؟
            </h2>
            <p className="text-sm sm:text-base text-zinc-300">
              نهتم بأدق التفاصيل الهندسية لنضمن لك خدمة موثوقة تدوم طويلاً وتمنحك راحة البال.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl card-navy-glass text-right space-y-3">
              <div className="h-12 w-12 rounded-xl bg-[#13B8B0]/20 text-[#13B8B0] flex items-center justify-center font-bold">
                <WrenchIcon className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-white">
                الاهتمام بجودة أعمال الصيانة
              </h3>
              <p className="text-xs text-zinc-300 leading-relaxed">
                فحص دقيق لتحديد السبب الفعلي للأعطال والتعامل معها بحرفية تمنع تكرار المشكلة.
              </p>
            </div>

            <div className="p-6 rounded-2xl card-navy-glass text-right space-y-3">
              <div className="h-12 w-12 rounded-xl bg-[#13B8B0]/20 text-[#13B8B0] flex items-center justify-center font-bold">
                <SnowflakeIcon className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-white">
                خدمات متخصصة في التبريد والتكييف
              </h3>
              <p className="text-xs text-zinc-300 leading-relaxed">
                تأسيس مسارات، كبس النيتروجين، عزل مواسير النحاس، وشحن الفريون الأصلي المعتمد.
              </p>
            </div>

            <div className="p-6 rounded-2xl card-navy-glass text-right space-y-3">
              <div className="h-12 w-12 rounded-xl bg-[#13B8B0]/20 text-[#13B8B0] flex items-center justify-center font-bold">
                <ServiceIcon name="refrigerator" className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-white">
                صيانة مجموعة من الأجهزة المنزلية
              </h3>
              <p className="text-xs text-zinc-300 leading-relaxed">
                خدمات متكاملة تشمل الثلاجات، الديب فريزر، الغسالات الأوتوماتيك، والأفران والمسطحات.
              </p>
            </div>

            <div className="p-6 rounded-2xl card-navy-glass text-right space-y-3">
              <div className="h-12 w-12 rounded-xl bg-[#13B8B0]/20 text-[#13B8B0] flex items-center justify-center font-bold">
                <PhoneIcon className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-white">
                سهولة التواصل وطلب الخدمة
              </h3>
              <p className="text-xs text-zinc-300 leading-relaxed">
                تواصل فوري عبر الهاتف أو واتساب وتنسيق سريع للمواعيد دون إجراءات معقدة.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. WORK PORTFOLIO (FILTERABLE) */}
      <WorkPortfolio />

      {/* 7. INTERACTIVE DIAGNOSTIC TROUBLESHOOTER */}
      <section className="py-20 bg-[#F3F5F4]" id="troubleshooter">
        <div className="shell space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="eyebrow">
              <SparklesIcon className="h-4 w-4" />
              مساعد الصيانة التفاعلي
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#102B40]">
              شخّص عطل جهازك وتعرّف على الحلول المقترحة
            </h2>
            <p className="text-sm text-[#475569]">
              حدد المشكلة التي تواجه جهازك لنعرض لك السبب الهندسي المرجح وزمن الفحص المقترح.
            </p>
          </div>

          <InteractiveTroubleshooter />
        </div>
      </section>

      {/* 8. CUSTOMER REVIEWS (AUTHENTIC & READY) */}
      <section className="py-20 bg-white border-y border-zinc-200/80">
        <div className="shell space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="eyebrow">
              <UsersIcon className="h-4 w-4" />
              ثقة ورضا العملاء
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#102B40]">
              تجارب حقيقية تعكس اهتمامنا بالجودة
            </h2>
            <p className="text-sm text-[#475569]">
              نفتخر بخدمة أهالي الزقازيق ومحافظة الشرقية، ونسعد دائماً بتلقي ملاحظاتكم وتقييماتكم المباشرة بعد كل زيارة صيانة.
            </p>
          </div>

          <div className="max-w-3xl mx-auto p-8 rounded-3xl bg-[#F3F5F4] border border-zinc-200 text-center space-y-4">
            <div className="h-12 w-12 rounded-full bg-teal-100 text-[#087F9B] mx-auto flex items-center justify-center">
              <CheckIcon className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-[#102B40]">
              هل تلقيت خدمة صيانة من المتحدة مؤخراً؟
            </h3>
            <p className="text-xs sm:text-sm text-[#475569] max-w-md mx-auto leading-relaxed">
              رأيك يساعدنا على تطوير جودة الخدمة باستمرار. شاركنا تجربتك وتقييمك لعمل الفني عبر واتساب لنشرها في هذا القسم.
            </p>
            <div className="pt-2">
              <a
                href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
                  "السلام عليكم، أود مشاركة تقييمي لتجربة الصيانة مع شركة المتحدة."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-dark text-xs sm:text-sm py-2.5 px-6 font-bold"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>إرسال تقييمك لخدمة الصيانة</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 9. CONTACT & BOOKING SECTION */}
      <section className="py-20 bg-[#F3F5F4]" id="contact">
        <div className="shell">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Right: Contact Information */}
            <div className="lg:col-span-5 space-y-6 text-right">
              <span className="eyebrow">
                <PhoneIcon className="h-4 w-4" />
                تواصل وحجز صيانة
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#102B40]">
                احجز موعد الصيانة بكل سهولة
              </h2>
              <p className="text-sm text-[#475569] leading-relaxed">
                سجل بيانات طلبك عبر النموذج، وسيقوم <strong className="text-[#102B40]">{site.engineer.name}</strong> بمتابعة طلبك والاتصال بك لتحديد الموعد المناسب لزيارة الفحص.
              </p>

              <div className="space-y-4 pt-2">
                <a
                  href={`tel:${site.phoneHref}`}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-zinc-200 hover:border-[#087F9B] transition-all shadow-xs"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-teal-50 text-[#087F9B]">
                    <PhoneIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <span className="text-xs text-[#475569] block">رقم الاتصال المباشر (1)</span>
                    <span className="text-base font-black text-[#102B40]" dir="ltr">
                      {displayPhone}
                    </span>
                  </div>
                </a>

                <a
                  href={`tel:${site.phone2Href}`}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-zinc-200 hover:border-[#087F9B] transition-all shadow-xs"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-teal-50 text-[#087F9B]">
                    <PhoneIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <span className="text-xs text-[#475569] block">رقم الاتصال والمتابعة (2)</span>
                    <span className="text-base font-black text-[#102B40]" dir="ltr">
                      {displayPhone2}
                    </span>
                  </div>
                </a>

                <a
                  href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
                    "السلام عليكم م. محمد علي، أحتاج حجز صيانة من موقع المتحدة."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-zinc-200 hover:border-emerald-500 transition-all shadow-xs"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-emerald-50 text-emerald-600">
                    <WhatsAppIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <span className="text-xs text-[#475569] block">المحادثة عبر واتساب</span>
                    <span className="text-sm font-bold text-emerald-700">
                      رد ومتابعة سريعة
                    </span>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-zinc-200 shadow-xs">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-amber-50 text-[#E9AD55]">
                    <MapPinIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <span className="text-xs text-[#475569] block">نطاق الخدمة</span>
                    <span className="text-sm font-bold text-[#102B40]">
                      الزقازيق وكافة مراكز وقرى محافظة الشرقية
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Left: Functional Contact Form */}
            <div className="lg:col-span-7">
              <div className="p-6 sm:p-8 rounded-3xl bg-white border border-zinc-200/90 shadow-md">
                <div className="mb-6 text-right space-y-1">
                  <h3 className="text-lg font-black text-[#102B40]">
                    نموذج طلب صيانة أو تركيب
                  </h3>
                  <p className="text-xs text-[#475569]">
                    يرجى تعبئة البيانات بدقة لنتمكن من توفير الفني وقطع الغيار المناسبة.
                  </p>
                </div>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. FAQS ACCORDION */}
      <section className="py-20 bg-white border-t border-zinc-200/80">
        <div className="shell max-w-3xl space-y-8">
          <div className="text-center space-y-3">
            <span className="eyebrow">
              <SparklesIcon className="h-4 w-4" />
              إجابات سريعة
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#102B40]">
              الأسئلة الشائعة حول خدمات الصيانة
            </h2>
          </div>

          <FaqAccordion faqs={homeFaqs} />

          <div className="text-center">
            <Link
              prefetch={false}
              href="/faq"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#087F9B] underline-offset-4 hover:underline"
            >
              كل الأسئلة الشائعة
              <ArrowLeftIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 10b. SERVICE AREAS */}
      <section className="py-16 bg-[#F3F5F4] border-t border-zinc-200/80">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="eyebrow">
                <MapPinIcon className="h-4 w-4" />
                مناطق الخدمة
              </span>
              <h2 className="mt-3 text-2xl sm:text-3xl font-black text-[#102B40]">
                بنشتغل فين في محافظة الشرقية؟
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-7 text-[#475569]">
                مقرنا في الزقازيق، وبننسّق زيارات لباقي مراكز الشرقية بالتنسيق
                المسبق للمواعيد.
              </p>
            </div>
            <Link
              prefetch={false}
              href="/areas"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#087F9B] underline-offset-4 hover:underline"
            >
              كل المناطق
              <ArrowLeftIcon className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {publishedAreas.map((area) => (
              <Link
                prefetch={false}
                key={area.slug}
                href={`/areas/${area.slug}`}
                className="group rounded-2xl border border-zinc-200 bg-white p-5 transition-colors hover:border-[#087F9B]"
              >
                <p className="text-base font-black text-[#102B40] group-hover:text-[#087F9B]">
                  {area.name}
                </p>
                <p className="mt-1 text-xs text-zinc-500">
                  {area.isBase ? "مقر الشركة" : `حوالي ${area.distanceKm} كم من الزقازيق`}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 10c. LATEST ARTICLES */}
      <LatestPosts />

      {/* 11. OFFICIAL COMPANY BANNER */}
      <section className="py-16 bg-[#F3F5F4] border-t border-zinc-200">
        <div className="shell max-w-4xl mx-auto space-y-6 text-center">
          <div className="space-y-2">
            <span className="eyebrow mx-auto">
              <AwardIcon className="h-4 w-4" />
              الاعتماد والخبرة الميدانية
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#102B40]">
              بطاقة التعريف الرسمية لخدمات الصيانة
            </h2>
            <p className="text-sm text-[#475569]">
              إشراف هندسي مباشر تحت إدارة م. محمد علي — التبريد والتكييف وصيانة كافة الأجهزة المنزلية
            </p>
          </div>

          <div className="relative max-w-lg mx-auto rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-white">
            <Image
              src="/images/official-flyer.jpg"
              alt="بطاقة التعريف الرسمية - م. محمد علي المتحدة للصيانة"
              width={700}
              height={700}
              className="w-full h-auto object-cover"
            />
          </div>

          <div className="pt-2 flex flex-wrap justify-center items-center gap-3">
            <a
              href={`tel:${site.phoneHref}`}
              className="btn btn-primary text-xs sm:text-sm py-2.5 px-5 font-bold inline-flex items-center gap-2"
              dir="ltr"
            >
              <PhoneIcon className="h-4 w-4" />
              <span>{displayPhone}</span>
            </a>
            <a
              href={`tel:${site.phone2Href}`}
              className="btn btn-outline-dark text-xs sm:text-sm py-2.5 px-5 font-bold inline-flex items-center gap-2"
              dir="ltr"
            >
              <PhoneIcon className="h-4 w-4 text-[#087F9B]" />
              <span>{displayPhone2}</span>
            </a>
            <a
              href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
                "السلام عليكم م. محمد علي، أحتاج استفسار وحجز صيانة من موقع المتحدة."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm py-2.5 px-5 font-bold inline-flex items-center gap-2"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>تواصل واتساب</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
