import Image from "next/image";
import Link from "next/link";
import { site, displayPhone, displayPhone2 } from "@/content/site";
import { services } from "@/content/services";
import { generalFaqs } from "@/content/faqs";
import { sortedPosts } from "@/content/posts";
import { testimonials } from "@/content/testimonials";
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
  StarFilledIcon,
  QuoteIcon,
  ServiceIcon,
  AwardIcon,
  ZapIcon,
  DropletIcon,
  SnowflakeIcon,
} from "@/components/icons";
import { Reveal } from "@/components/Reveal";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ContactForm } from "@/components/ContactForm";
import { InteractiveTroubleshooter } from "@/components/home/InteractiveTroubleshooter";

export default function HomePage() {
  const latestPosts = sortedPosts.slice(0, 3);
  const homeFaqs = generalFaqs.slice(0, 5);

  return (
    <>
      {/* 1. BESPOKE MODERN HERO SECTION WITH CONCEALED AMBIENT LIGHTING */}
      <section className="relative overflow-hidden hero-industrial-charcoal text-white pt-14 pb-20 lg:pt-20 lg:pb-28 border-b border-zinc-800/80">
        {/* Concealed indirect ambient backlighting */}
        <div className="absolute top-1/4 -right-20 w-[500px] h-[500px] rounded-full bg-amber-500/8 blur-[140px] pointer-events-none ambient-light-concealed-1" />
        <div className="absolute bottom-10 -left-20 w-[500px] h-[500px] rounded-full bg-slate-400/6 blur-[140px] pointer-events-none ambient-light-concealed-2" />
        {/* Concealed hairline top border glow */}
        <div className="absolute top-0 left-0 right-0 h-px hairline-concealed-glow pointer-events-none" />

        <div className="shell relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Right Column: Hero Typography & Actions */}
            <div className="lg:col-span-7 space-y-6 text-right">
              {/* Live Status Pill with electric pulse */}
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold shadow-sm backdrop-blur-md">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500"></span>
                </span>
                <span>فريق الصيانة متاح الآن في الزقازيق ومراكز الشرقية</span>
              </div>

              {/* Headline with metallic warm amber gradient */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-[54px] font-black leading-[1.2] text-white tracking-tight">
                حلول هندسية متكاملة <br />
                <span className="bg-gradient-to-l from-amber-400 via-orange-400 to-amber-200 bg-clip-text text-transparent font-black">
                  لصيانة الأجهزة والمنازل
                </span>{" "}
                بضمان معتمد
              </h1>

              {/* Subhead */}
              <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-2xl">
                خدمات صيانة وإصلاح الأجهزة المنزلية بإشراف <strong className="text-white font-bold">{site.engineer.name}</strong>، 
                بالإضافة لأعمال السباكة والكهرباء والتكييف. فحص دقيق للسبب الجذري للأعطال، قطع غيار موثوقة، وزيارة في نفس اليوم بالزقازيق والشرقية.
              </p>

              {/* Action Buttons with high-voltage glow */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={`tel:${site.phoneHref}`}
                  className="btn btn-primary glow-btn text-sm sm:text-base py-3.5 px-6 font-bold"
                >
                  <PhoneIcon className="h-5 w-5" />
                  <span>اتصل الآن: {displayPhone}</span>
                </a>

                <a
                  href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
                    "السلام عليكم م. محمد علي حسن، أحتاج فحص وصيانة جهاز منزلي."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn bg-emerald-600 hover:bg-emerald-500 glow-btn text-white text-sm sm:text-base py-3.5 px-6 font-bold inline-flex items-center gap-2"
                >
                  <WhatsAppIcon className="h-5 w-5 text-white" />
                  <span>محادثة واتساب سريعة</span>
                </a>

                <a
                  href="#troubleshooter"
                  className="btn btn-ghost-light text-sm sm:text-base py-3.5 px-5 font-bold"
                >
                  <span>تشخيص العطل فورياً</span>
                  <ArrowLeftIcon className="h-4 w-4" />
                </a>
              </div>

              {/* Quick Trust Badges */}
              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-y-2 gap-x-6 text-xs font-bold text-zinc-300">
                <div className="flex items-center gap-2">
                  <ShieldCheckIcon className="h-4.5 w-4.5 text-amber-400 shrink-0" />
                  <span>ضمان كتابي على كل إصلاح</span>
                </div>
                <div className="flex items-center gap-2">
                  <ClockIcon className="h-4.5 w-4.5 text-amber-400 shrink-0" />
                  <span>خدمة طوارئ 24 ساعة</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPinIcon className="h-4.5 w-4.5 text-amber-400 shrink-0" />
                  <span>تغطية مراكز وقرى الشرقية</span>
                </div>
              </div>
            </div>

            {/* Left Column: Bento Spotlight Card with concealed backlighting */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl p-6 card-concealed-light text-white space-y-5">
                {/* Engineer badge header */}
                <div className="flex items-center justify-between pb-4 border-b border-zinc-800/80">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 text-white flex items-center justify-center font-black text-xl shadow-lg">
                      م
                    </div>
                    <div>
                      <h3 className="font-black text-base text-white">{site.engineer.name}</h3>
                      <p className="text-xs font-bold text-amber-400">{site.engineer.title}</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-300 text-[11px] font-bold border border-amber-500/30">
                    معتمد بالشرقية
                  </span>
                </div>

                {/* Specialties preview pills */}
                <div className="space-y-2">
                  <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider block">
                    التخصصات والأجهزة المشمولة:
                  </span>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="p-2.5 rounded-xl bg-zinc-900/80 border border-zinc-800/80 flex items-center gap-2">
                      <CheckIcon className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                      <span>الغسالات بأنواعها</span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-zinc-900/80 border border-zinc-800/80 flex items-center gap-2">
                      <CheckIcon className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                      <span>الثلاجات والديب فريزر</span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-zinc-900/80 border border-zinc-800/80 flex items-center gap-2">
                      <CheckIcon className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                      <span>غسالات الأطباق</span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-zinc-900/80 border border-zinc-800/80 flex items-center gap-2">
                      <CheckIcon className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                      <span>المجففات والأفران</span>
                    </div>
                  </div>
                </div>

                {/* Direct Hotlines Card */}
                <div className="p-4 rounded-2xl bg-zinc-900/90 border border-zinc-800/90 space-y-3">
                  <div className="text-xs font-bold text-zinc-400 flex items-center justify-between">
                    <span>خطوط الحجز والاستفسار:</span>
                    <span className="text-emerald-400 text-[11px] font-bold">جاهز لاستقبال الطلبات</span>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <a
                      href={`tel:${site.phoneHref}`}
                      className="flex-1 py-2.5 px-3 rounded-xl bg-brand-500 hover:bg-brand-600 glow-btn text-white font-extrabold text-xs text-center flex items-center justify-center gap-1.5 transition"
                      dir="ltr"
                    >
                      <PhoneIcon className="h-3.5 w-3.5" />
                      <span>{displayPhone}</span>
                    </a>
                    <a
                      href={`tel:${site.phone2Href}`}
                      className="flex-1 py-2.5 px-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-extrabold text-xs text-center flex items-center justify-center gap-1.5 border border-zinc-700 transition"
                      dir="ltr"
                    >
                      <PhoneIcon className="h-3.5 w-3.5 text-amber-400" />
                      <span>{displayPhone2}</span>
                    </a>
                  </div>
                </div>

                {/* Quality pledge */}
                <p className="text-xs text-zinc-400 text-center italic">
                  فحص دقيق للأعطال • أسعار واضحة قبل البدء • ضمان كتابي على الإصلاح
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE PROBLEM SOLVER WIDGET (BESPOKE WEB APP FEATURE) */}
      <section className="py-16 bg-zinc-50/60" id="troubleshooter">
        <div className="shell">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
            <span className="eyebrow">
              <SparklesIcon className="h-4 w-4" />
              مساعد الصيانة التفاعلي
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-950">
              شخّص مشكلتك وتعرّف على الحل فوراً
            </h2>
            <p className="text-sm text-zinc-600">
              لا داعي للحيرة؛ حدد العطل الذي يواجهك لنعرض لك السبب المرجح وزمن الاستجابة المتوقع.
            </p>
          </div>

          <InteractiveTroubleshooter />
        </div>
      </section>

      {/* 3. MODERN BENTO GRID SERVICES (NO BORING DUPLICATE CARDS) */}
      <section className="py-20 bg-white" id="services">
        <div className="shell space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="eyebrow">
              <WrenchIcon className="h-4 w-4" />
              منظومة الصيانة المتكاملة
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-navy-950">
              خدمات فنية متخصصة تغطي كل ركن في منزلك
            </h2>
            <p className="text-sm sm:text-base text-zinc-600">
              فريق عمل متكامل يجمع بين الهندسة والحرفية العالية لتلبية كافة متطلبات الصيانة بالشرقية.
            </p>
          </div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
            {/* Bento Card 1: Main Appliances Spotlight (Span 8) */}
            <div className="md:col-span-12 lg:col-span-8 rounded-3xl border border-zinc-200/90 bg-gradient-to-br from-zinc-50 via-white to-orange-50/20 p-7 md:p-9 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="px-3.5 py-1 rounded-full bg-brand-500 text-white font-bold text-xs shadow-xs">
                    الخدمة الأكثر طلباً
                  </span>
                  <span className="text-xs font-bold text-zinc-500">
                    إشراف: {site.engineer.name}
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl sm:text-3xl font-black text-navy-950 group-hover:text-brand-600 transition-colors">
                    صيانة وإصلاح الأجهزة المنزلية بالمنزل
                  </h3>
                  <p className="text-sm sm:text-base text-zinc-600 leading-relaxed mt-2">
                    إصلاح فوري للغسالات الأوتوماتيك والعادية، الثلاجات والديب فريزر، غسالات الأطباق، والمجففات. نصلك أينما كنت في الزقازيق ومراكز وقرى الشرقية مع قطع غيار أصلية وضمان كتابي.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="p-3 rounded-xl bg-white border border-zinc-200 flex items-center gap-2.5 text-xs font-bold text-navy-900">
                    <CheckIcon className="h-4 w-4 text-brand-500 shrink-0" />
                    <span>فحص الأعطال وتحديد سبب المشكلة</span>
                  </div>
                  <div className="p-3 rounded-xl bg-white border border-zinc-200 flex items-center gap-2.5 text-xs font-bold text-navy-900">
                    <CheckIcon className="h-4 w-4 text-brand-500 shrink-0" />
                    <span>شحن فريون أصلي ومعالجة التسريبات</span>
                  </div>
                  <div className="p-3 rounded-xl bg-white border border-zinc-200 flex items-center gap-2.5 text-xs font-bold text-navy-900">
                    <CheckIcon className="h-4 w-4 text-brand-500 shrink-0" />
                    <span>صيانة الكروت والمواتير وطلمبات الطرد</span>
                  </div>
                  <div className="p-3 rounded-xl bg-white border border-zinc-200 flex items-center gap-2.5 text-xs font-bold text-navy-900">
                    <CheckIcon className="h-4 w-4 text-brand-500 shrink-0" />
                    <span>إصلاح كامل داخل المنزل دون نقله</span>
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-zinc-200/80 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <a
                    href={`tel:${site.phoneHref}`}
                    className="btn btn-primary text-xs font-bold py-2.5 px-4"
                  >
                    <PhoneIcon className="h-4 w-4" />
                    <span>حجز فني: {displayPhone}</span>
                  </a>
                  <a
                    href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
                      "السلام عليكم، أحتاج حجز صيانة جهاز منزلي."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-2.5 px-4 inline-flex items-center gap-1.5"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>واتساب</span>
                  </a>
                </div>

                <Link
                  href="/services/appliance-repair"
                  className="text-xs font-bold text-brand-600 hover:underline flex items-center gap-1"
                >
                  <span>تفاصيل الخدمة والضمان</span>
                  <ArrowLeftIcon className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Bento Card 2: Emergency Plumbing & Leak Detection (Span 4) */}
            <div className="md:col-span-6 lg:col-span-4 rounded-3xl border border-zinc-200 bg-white p-7 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center font-bold">
                  <DropletIcon className="h-6 w-6" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-teal-600 uppercase tracking-wider block">
                    كشف وإصلاح السباكة
                  </span>
                  <h3 className="text-xl font-extrabold text-navy-950 group-hover:text-teal-600 transition-colors mt-1">
                    أعمال السباكة وكشف التسربات
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                  كشف تسربات المياه بأجهزة إلكترونية بدون تكسير عشوائي، تركيب وصيانة السخانات والمضخات، ومعالجة الانسدادات بضمان مكتوب.
                </p>
              </div>

              <div className="pt-6 border-t border-zinc-100 flex items-center justify-between">
                <Link
                  href="/services/plumbing"
                  className="text-xs font-bold text-navy-900 group-hover:text-teal-600 flex items-center gap-1 transition"
                >
                  <span>التفاصيل والأسعار</span>
                  <ArrowLeftIcon className="h-3.5 w-3.5" />
                </Link>
                <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded">
                  طوارئ 24/7
                </span>
              </div>
            </div>

            {/* Bento Card 3: Electrical Systems & Safety (Span 4) */}
            <div className="md:col-span-6 lg:col-span-4 rounded-3xl border border-zinc-200 bg-white p-7 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
                  <ZapIcon className="h-6 w-6" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-amber-600 uppercase tracking-wider block">
                    كهرباء وشبكات
                  </span>
                  <h3 className="text-xl font-extrabold text-navy-950 group-hover:text-amber-600 transition-colors mt-1">
                    الأعمال الكهربائية واللوحات
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                  تمديدات كهربائية متوافقة مع الكود المصري، إصلاح القفز والشورت الكهربائي، صيانة اللوحات والقواطع، وتأمين المنشآت.
                </p>
              </div>

              <div className="pt-6 border-t border-zinc-100 flex items-center justify-between">
                <Link
                  href="/services/electrical"
                  className="text-xs font-bold text-navy-900 group-hover:text-amber-600 flex items-center gap-1 transition"
                >
                  <span>التفاصيل والأسعار</span>
                  <ArrowLeftIcon className="h-3.5 w-3.5" />
                </Link>
                <span className="text-[11px] font-bold text-zinc-500">معايير أمان</span>
              </div>
            </div>

            {/* Bento Card 4: AC & Refrigeration (Span 4) */}
            <div className="md:col-span-6 lg:col-span-4 rounded-3xl border border-zinc-200 bg-white p-7 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-cyan-50 text-cyan-600 flex items-center justify-center font-bold">
                  <SnowflakeIcon className="h-6 w-6" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-cyan-600 uppercase tracking-wider block">
                    تكييف وتبريد
                  </span>
                  <h3 className="text-xl font-extrabold text-navy-950 group-hover:text-cyan-600 transition-colors mt-1">
                    صيانة التكييف والتبريد
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                  تنظيف وتعقيم دورة التكييف، فحص وتعبئة الفريون، صيانة الكومبروسر، وعقود صيانة دورية قبل موسم الصيف.
                </p>
              </div>

              <div className="pt-6 border-t border-zinc-100 flex items-center justify-between">
                <Link
                  href="/services/ac-maintenance"
                  className="text-xs font-bold text-navy-900 group-hover:text-cyan-600 flex items-center gap-1 transition"
                >
                  <span>التفاصيل والأسعار</span>
                  <ArrowLeftIcon className="h-3.5 w-3.5" />
                </Link>
                <span className="text-[11px] font-bold text-zinc-500">جميع الماركات</span>
              </div>
            </div>

            {/* Bento Card 5: Comprehensive Contracts & Painting (Span 4) */}
            <div className="md:col-span-6 lg:col-span-4 rounded-3xl border border-zinc-200 bg-white p-7 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center font-bold">
                  <ShieldCheckIcon className="h-6 w-6" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-brand-600 uppercase tracking-wider block">
                    عقود دورية
                  </span>
                  <h3 className="text-xl font-extrabold text-navy-950 group-hover:text-brand-600 transition-colors mt-1">
                    صيانة شاملة ودهانات
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                  عقود صيانة دورية للمنازل والشركات بالشرقية بزيارات مجدولة، بالإضافة لأعمال الدهانات والتشطيبات ومعالجة الرطوبة.
                </p>
              </div>

              <div className="pt-6 border-t border-zinc-100 flex items-center justify-between">
                <Link
                  href="/services/comprehensive-maintenance"
                  className="text-xs font-bold text-navy-900 group-hover:text-brand-600 flex items-center gap-1 transition"
                >
                  <span>التفاصيل والأسعار</span>
                  <ArrowLeftIcon className="h-3.5 w-3.5" />
                </Link>
                <span className="text-[11px] font-bold text-zinc-500">للمنازل والشركات</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. REAL WORK SHOWCASE & WHY CHOOSE US (CLEAN MODERN LAYOUT) */}
      <section className="py-20 bg-zinc-50/70">
        <div className="shell">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Visual Flyer Card without cropping */}
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className="rounded-3xl overflow-hidden border border-zinc-200 bg-white p-4 shadow-xl space-y-4">
                <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-zinc-950 border border-zinc-800">
                  <Image
                    src="/images/work-1.jpeg"
                    alt="م. محمد علي حسن - صيانة الأجهزة المنزلية"
                    fill
                    className="object-contain"
                    sizes="(max-width: 768px) 100vw, 450px"
                    priority
                  />
                </div>
                <div className="p-3 bg-zinc-50 rounded-xl border border-zinc-200 text-center">
                  <div className="text-sm font-extrabold text-navy-950">
                    {site.engineer.name}
                  </div>
                  <div className="text-xs text-brand-600 font-bold">
                    {site.engineer.title} بالزقازيق والشرقية
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Values and Guarantees */}
            <div className="lg:col-span-7 space-y-6 text-right order-1 lg:order-2">
              <span className="eyebrow">
                <AwardIcon className="h-4 w-4" />
                لماذا يفضلنا أهالي الشرقية؟
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-navy-950 leading-tight">
                التزام هندسي، تسعير معلن، وضمان رسمي يحمي حقوقك
              </h2>
              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                وداعاً لمفاجآت الأسعار بعد العمل وتكرار نفس الأعطال. نحن نعمل بأسلوب منظم يضمن لك راحة البال من أول زيارة.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-5 rounded-2xl bg-white border border-zinc-200/90 shadow-xs space-y-2">
                  <div className="w-9 h-9 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center font-bold text-sm">
                    01
                  </div>
                  <h4 className="font-extrabold text-base text-navy-950">ضمان كتابي معتمد</h4>
                  <p className="text-xs text-zinc-600 leading-relaxed">
                    تسليم إيصال وضمان رسمي على كافة الإصلاحات وقطع الغيار المستخدمة.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-zinc-200/90 shadow-xs space-y-2">
                  <div className="w-9 h-9 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center font-bold text-sm">
                    02
                  </div>
                  <h4 className="font-extrabold text-base text-navy-950">تسعير مسبق بشفافية</h4>
                  <p className="text-xs text-zinc-600 leading-relaxed">
                    فحص العطل وعرض التكلفة بدقة قبل البدء، دون أي مبالغ مفاجئة.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-zinc-200/90 shadow-xs space-y-2">
                  <div className="w-9 h-9 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center font-bold text-sm">
                    03
                  </div>
                  <h4 className="font-extrabold text-base text-navy-950">إصلاح منزلي سريع</h4>
                  <p className="text-xs text-zinc-600 leading-relaxed">
                    إصلاح معظم الأعطال داخل المنزل فورياً دون الحاجة لنقل الجهاز.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-zinc-200/90 shadow-xs space-y-2">
                  <div className="w-9 h-9 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center font-bold text-sm">
                    04
                  </div>
                  <h4 className="font-extrabold text-base text-navy-950">سرعة استجابة 24/7</h4>
                  <p className="text-xs text-zinc-600 leading-relaxed">
                    جاهزية تامة للأعطال الطارئة في الزقازيق وكافة مراكز محافظة الشرقية.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. TESTIMONIALS */}
      <section className="py-20 bg-white">
        <div className="shell">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
            <span className="eyebrow">
              <StarFilledIcon className="h-4 w-4 text-amber-500" />
              آراء عملائنا
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-navy-950">
              ثقة أهالي الزقازيق ومحافظة الشرقية
            </h2>
            <p className="text-sm text-zinc-600">
              تجارب حقيقية لعملاء اعتمدوا على خدماتنا في صيانة الأجهزة والمنشآت.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, idx) => (
              <div key={idx} className="rounded-3xl border border-zinc-200 p-6 flex flex-col justify-between space-y-4 bg-zinc-50/50 hover:bg-white hover:shadow-lg transition-all">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex text-amber-400 gap-1">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <StarFilledIcon key={i} className="h-4 w-4" />
                      ))}
                    </div>
                    <QuoteIcon className="h-6 w-6 text-zinc-300" />
                  </div>
                  <p className="text-sm text-zinc-700 leading-relaxed">
                    "{t.text}"
                  </p>
                </div>

                <div className="pt-4 border-t border-zinc-200/80 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-extrabold text-navy-950">{t.name}</div>
                    <div className="text-zinc-500">{t.location}</div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-brand-50 text-brand-700 font-bold text-[11px]">
                    {t.service}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. BLOG / MAINTENANCE TIPS */}
      <section className="py-20 bg-zinc-50/60">
        <div className="shell">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="space-y-2">
              <span className="eyebrow">
                <SparklesIcon className="h-4 w-4" />
                مدونة الصيانة المنزلية
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-navy-950">
                نصائح وإرشادات هندسية للمنزل
              </h2>
            </div>
            <Link
              href="/blog"
              className="text-xs md:text-sm font-bold text-brand-600 hover:text-brand-700 flex items-center gap-1 shrink-0"
            >
              <span>تصفح جميع المقالات والنصائح</span>
              <ArrowLeftIcon className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {latestPosts.map((post) => (
              <article
                key={post.slug}
                className="rounded-3xl border border-zinc-200 bg-white overflow-hidden flex flex-col justify-between hover:shadow-lg transition-shadow group p-6 space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-zinc-500">
                    <span className="px-2.5 py-0.5 rounded-full bg-brand-50 text-brand-700 font-bold">
                      {post.category}
                    </span>
                    <span>{post.readingMinutes} دقائق قراءة</span>
                  </div>

                  <h3 className="text-lg font-extrabold text-navy-950 group-hover:text-brand-600 transition-colors line-clamp-2">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>

                  <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed line-clamp-3">
                    {post.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-zinc-100 flex items-center justify-between">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-600 group-hover:underline"
                  >
                    <span>قراءة الدليل كاملاً</span>
                    <ArrowLeftIcon className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ PREVIEW */}
      <section className="py-20 bg-white" id="faq">
        <div className="shell">
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="text-center space-y-3">
              <span className="eyebrow">
                <SparklesIcon className="h-4 w-4" />
                إجابات سريعة
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-navy-950">
                الأسئلة الأكثر تكراراً
              </h2>
              <p className="text-sm text-zinc-600">
                تعرف على سياسات الضمان، مواعيد العمل، وطريقة التسعير المعتمدة.
              </p>
            </div>

            <FaqAccordion faqs={homeFaqs} />

            <div className="text-center pt-2">
              <Link href="/faq" className="btn btn-outline-dark text-xs font-bold">
                <span>عرض جميع الأسئلة والأجوبة</span>
                <ArrowLeftIcon className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 8. BOOKING & CONTACT SECTION */}
      <section className="py-20 bg-zinc-50/70 border-t border-zinc-200" id="book">
        <div className="shell">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-6">
              <span className="eyebrow">
                <PhoneIcon className="h-4 w-4" />
                حجز موعد كشف
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-navy-950 leading-tight">
                جاهزون لخدمتك فوراً بالزقازيق والشرقية
              </h2>
              <p className="text-sm text-zinc-600 leading-relaxed">
                املأ نموذج الحجز أو اتصل مباشرة بخطوط الخدمة السريعة لنصلك في نفس اليوم.
              </p>

              <div className="rounded-3xl p-6 bg-navy-950 text-white space-y-4 shadow-xl">
                <div className="space-y-1">
                  <div className="text-xs text-zinc-400 font-bold">الخط المباشر والواتساب:</div>
                  <a
                    href={`tel:${site.phoneHref}`}
                    className="text-xl font-black text-white hover:text-brand-400 transition block"
                    dir="ltr"
                  >
                    {displayPhone}
                  </a>
                </div>

                <div className="space-y-1 pt-3 border-t border-navy-800">
                  <div className="text-xs text-zinc-400 font-bold">الخط البديل للحجز:</div>
                  <a
                    href={`tel:${site.phone2Href}`}
                    className="text-lg font-black text-white hover:text-brand-400 transition block"
                    dir="ltr"
                  >
                    {displayPhone2}
                  </a>
                </div>

                <div className="flex items-center gap-2 pt-3 border-t border-navy-800 text-xs text-zinc-400">
                  <MapPinIcon className="h-4 w-4 text-brand-400 shrink-0" />
                  <span>الزقازيق ومراكز محافظة الشرقية والقرى المجاورة</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
