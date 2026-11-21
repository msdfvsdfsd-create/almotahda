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
  UsersIcon,
} from "@/components/icons";
import { Reveal } from "@/components/Reveal";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ContactForm } from "@/components/ContactForm";

export default function HomePage() {
  const latestPosts = sortedPosts.slice(0, 3);
  const homeFaqs = generalFaqs.slice(0, 5);

  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-navy-950 via-navy-900 to-navy-950 text-white pt-14 pb-20 lg:pt-20 lg:pb-28">
        {/* Background decorative pattern */}
        <div className="absolute inset-0 brand-pattern opacity-40 pointer-events-none" />
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-brand-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-navy-600/30 rounded-full blur-3xl pointer-events-none" />

        <div className="shell relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Right column: Content (in RTL right comes first) */}
            <div className="lg:col-span-7 space-y-6 text-right">
              <Reveal>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-500/15 border border-brand-500/30 text-brand-300 text-xs md:text-sm font-bold">
                  <SparklesIcon className="h-4 w-4 text-brand-400" />
                  <span>حلول صيانة منزلية وتجارية متكاملة بالشرقية</span>
                </div>
              </Reveal>

              <Reveal delay={100}>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight text-white tracking-tight">
                  خدمات صيانة احترافية <br className="hidden sm:inline" />
                  <span className="text-transparent bg-clip-text bg-gradient-to-l from-brand-400 via-brand-500 to-amber-300">
                    بأعلى جودة وضمان حقيقي
                  </span>
                </h1>
              </Reveal>

              <Reveal delay={200}>
                <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-2xl">
                  فريق فني متخصص بالزقازيق وكافة مراكز محافظة الشرقية. نوفر أعمال السباكة،
                  الكهرباء، التكييف، الدهانات، وصيانة الأجهزة المنزلية، بزيارات سريعة في نفس
                  اليوم وضمان مكتوب على كل إصلاح.
                </p>
              </Reveal>

              {/* Action Buttons */}
              <Reveal delay={300}>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={`tel:${site.phoneHref}`}
                    className="btn btn-primary text-sm sm:text-base py-3.5 px-6 font-bold shadow-lg shadow-brand-500/25"
                  >
                    <PhoneIcon className="h-5 w-5" />
                    <span>اتصل الآن ({displayPhone})</span>
                  </a>

                  <a
                    href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
                      "السلام عليكم، أحتاج فني صيانة بالزقازيق."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn bg-emerald-600 hover:bg-emerald-700 text-white text-sm sm:text-base py-3.5 px-6 font-bold shadow-md inline-flex items-center gap-2"
                  >
                    <WhatsAppIcon className="h-5 w-5 text-emerald-300" />
                    <span>تواصل واتساب</span>
                  </a>

                  <a
                    href="#book"
                    className="btn btn-ghost-light text-sm sm:text-base py-3.5 px-6 font-bold"
                  >
                    <span>احجز موعد كشف</span>
                    <ArrowLeftIcon className="h-4 w-4" />
                  </a>
                </div>
              </Reveal>

              {/* Trust badges */}
              <Reveal delay={400}>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-4 border-t border-navy-800/80">
                  <div className="flex items-center gap-2 text-xs text-zinc-300">
                    <ShieldCheckIcon className="h-4 w-4 text-brand-400 shrink-0" />
                    <span>ضمان كتابي معتمد</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-zinc-300">
                    <ClockIcon className="h-4 w-4 text-brand-400 shrink-0" />
                    <span>استجابة فورية 24/7</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-zinc-300 col-span-2 sm:col-span-1">
                    <MapPinIcon className="h-4 w-4 text-brand-400 shrink-0" />
                    <span>تغطية شاملة للشرقية</span>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Left column: Visual card */}
            <div className="lg:col-span-5">
              <Reveal delay={200}>
                <div className="relative mx-auto max-w-md lg:max-w-none">
                  <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-navy-900/90 backdrop-blur p-2">
                    <div className="relative h-64 sm:h-72 w-full rounded-xl overflow-hidden">
                      <Image
                        src="/images/brand-signage.png"
                        alt="المتحدة للصيانة والخدمات الفنية بالزقازيق"
                        fill
                        className="object-cover"
                        priority
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
                      <div className="absolute bottom-3 right-3 left-3 text-white">
                        <span className="text-xs font-bold px-2.5 py-1 rounded bg-brand-600 text-white inline-block mb-1">
                          الزقازيق – الشرقية
                        </span>
                        <p className="text-sm font-extrabold">المتحدة للصيانة والخدمات الفنية</p>
                      </div>
                    </div>

                    {/* Quick highlights */}
                    <div className="p-4 grid grid-cols-2 gap-3 text-xs">
                      <div className="bg-navy-950/60 p-3 rounded-xl border border-navy-800">
                        <div className="text-brand-400 font-extrabold text-lg">24 ساعة</div>
                        <div className="text-zinc-400 font-medium">خدمة طوارئ مستمرة</div>
                      </div>
                      <div className="bg-navy-950/60 p-3 rounded-xl border border-navy-800">
                        <div className="text-brand-400 font-extrabold text-lg">10+ سنوات</div>
                        <div className="text-zinc-400 font-medium">خبرة فنية بالسوق</div>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STATS & GUARANTEES STRIP */}
      <section className="bg-navy-900 text-white py-8 border-y border-navy-800">
        <div className="shell">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="space-y-1">
              <div className="text-2xl sm:text-3xl font-black text-brand-400">100%</div>
              <div className="text-xs sm:text-sm font-medium text-zinc-300">ضمان كتابي على الإصلاح</div>
            </div>
            <div className="space-y-1">
              <div className="text-2xl sm:text-3xl font-black text-brand-400">24/7</div>
              <div className="text-xs sm:text-sm font-medium text-zinc-300">جاهزية للأعطال الطارئة</div>
            </div>
            <div className="space-y-1">
              <div className="text-2xl sm:text-3xl font-black text-brand-400">نفس اليوم</div>
              <div className="text-xs sm:text-sm font-medium text-zinc-300">سرعة وصول الفني للعميل</div>
            </div>
            <div className="space-y-1">
              <div className="text-2xl sm:text-3xl font-black text-brand-400">شفافية</div>
              <div className="text-xs sm:text-sm font-medium text-zinc-300">أسعار محددة قبل البدء</div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SERVICES SECTION */}
      <section className="py-20 bg-zinc-50/70" id="services">
        <div className="shell">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
            <span className="eyebrow">
              <WrenchIcon className="h-4 w-4" />
              خدماتنا التخصصية
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-navy-950">
              جميع خدمات الصيانة والتشطيب في مكان واحد
            </h2>
            <p className="text-sm sm:text-base text-zinc-600">
              نوفر كوادر فنية مدربة على أعلى مستوى لمعالجة كافة الأعطال المنزلية والشركات بالزقازيق والشرقية.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, idx) => (
              <Reveal key={service.slug} delay={idx * 80}>
                <div className="card p-6 h-full flex flex-col justify-between hover:shadow-xl hover:border-brand-300 transition-all duration-300 group">
                  <div className="space-y-4">
                    <div className="w-13 h-13 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center group-hover:bg-brand-500 group-hover:text-white transition-colors duration-300">
                      <ServiceIcon name={service.icon} className="h-7 w-7" />
                    </div>
                    <div>
                      <h3 className="text-xl font-extrabold text-navy-950 group-hover:text-brand-600 transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-xs font-semibold text-brand-600 mt-1">
                        {service.tagline}
                      </p>
                    </div>
                    <p className="text-sm text-zinc-600 leading-relaxed">
                      {service.summary}
                    </p>
                    <ul className="space-y-1.5 pt-2 border-t border-zinc-100 text-xs text-zinc-600">
                      {service.features.slice(0, 3).map((f, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <CheckIcon className="h-3.5 w-3.5 text-brand-500 shrink-0" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-6 mt-4 border-t border-zinc-100 flex items-center justify-between">
                    <Link
                      href={`/services/${service.slug}`}
                      className="text-xs font-bold text-navy-900 group-hover:text-brand-600 flex items-center gap-1 transition-colors"
                    >
                      <span>تفاصيل الخدمة والأسعار</span>
                      <ArrowLeftIcon className="h-3.5 w-3.5" />
                    </Link>
                    <a
                      href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
                        `مرحبًا، أرغب بحجز خدمة: ${service.shortTitle}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1.5 rounded-lg hover:bg-emerald-100 transition-colors"
                    >
                      <WhatsAppIcon className="h-3.5 w-3.5 text-emerald-600" />
                      <span>طلب الخدمة</span>
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/services" className="btn btn-outline-dark text-sm font-bold">
              <span>استعرض كافة التفاصيل والضمانات للخدمات</span>
              <ArrowLeftIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3.5 APPLIANCES SPOTLIGHT: ENGINEER MOHAMED ALI HASSAN */}
      <section className="py-16 bg-navy-950 text-white relative overflow-hidden border-y border-navy-800">
        <div className="absolute inset-0 brand-pattern opacity-30 pointer-events-none" />
        <div className="shell relative z-10">
          <div className="card p-8 md:p-12 bg-navy-900/90 border border-brand-500/30 rounded-3xl shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-500/20 text-brand-300 border border-brand-500/40 text-xs font-bold">
                  <WrenchIcon className="h-4 w-4 text-brand-400" />
                  <span>إشراف هندسي معتمد</span>
                </div>

                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white leading-tight">
                  {site.engineer.name}
                  <span className="block text-brand-400 text-lg sm:text-xl font-bold mt-1">
                    {site.engineer.title}
                  </span>
                </h2>

                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-2xl">
                  هل لديك عطل في أحد الأجهزة المنزلية؟ نوفر خدمات تشخيص وصيانة متقدمة في منزلك
                  مع فحص شامل للأعطال وتحديد سبب المشكلة بدقة واهتمام تام بجودة الإصلاح.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs sm:text-sm text-zinc-200">
                  <div className="flex items-center gap-2">
                    <CheckIcon className="h-4 w-4 text-brand-400 shrink-0" />
                    <span>الغسالات الأوتوماتيك والعادية</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckIcon className="h-4 w-4 text-brand-400 shrink-0" />
                    <span>الثلاجات والديب فريزر ومشاكل التبريد</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckIcon className="h-4 w-4 text-brand-400 shrink-0" />
                    <span>غسالات الأطباق بمختلف ماركاتها</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckIcon className="h-4 w-4 text-brand-400 shrink-0" />
                    <span>المجففات والأجهزة المنزلية الأخرى</span>
                  </div>
                  <div className="flex items-center gap-2 col-span-1 sm:col-span-2 text-brand-300 font-semibold">
                    <MapPinIcon className="h-4 w-4 text-brand-400 shrink-0" />
                    <span>خدمة سريعة بمراكز الشرقية وداخل الزقازيق والقرى المجاورة</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col gap-3.5 bg-navy-950 p-6 rounded-2xl border border-navy-800">
                <div className="text-xs font-bold text-zinc-400 text-center pb-1 border-b border-navy-800">
                  للحجز والاستفسار المباشر:
                </div>

                <a
                  href={`tel:${site.phoneHref}`}
                  className="btn btn-primary text-sm font-bold py-3 text-center flex items-center justify-center gap-2"
                  dir="ltr"
                >
                  <PhoneIcon className="h-4 w-4" />
                  <span>{displayPhone}</span>
                </a>

                <a
                  href={`tel:${site.phone2Href}`}
                  className="btn btn-dark bg-navy-800 hover:bg-navy-700 text-white text-sm font-bold py-3 text-center flex items-center justify-center gap-2 border border-navy-700"
                  dir="ltr"
                >
                  <PhoneIcon className="h-4 w-4 text-brand-400" />
                  <span>{displayPhone2}</span>
                </a>

                <a
                  href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
                    "السلام عليكم م. محمد علي حسن، أحتاج حجز صيانة لجهاز منزلي."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-2.5 text-center flex items-center justify-center gap-2"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>محادثة واتساب سريعة</span>
                </a>

                <p className="text-[11px] text-zinc-400 text-center pt-1 italic">
                  "اتصل بنا، ونسعد بخدمتكم في الزقازيق والشرقية 🌹"
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US */}
      <section className="py-20 bg-white">
        <div className="shell">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <span className="eyebrow">
                <AwardIcon className="h-4 w-4" />
                لماذا المتحدة؟
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-navy-950 leading-tight">
                أسباب تجعلنا خيارك الأول للصيانة بالزقازيق والشرقية
              </h2>
              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                نحن لسنا مجرد وسيط، بل فريق فني معتمد يمتلك أدوات الكشف المتطورة وقطع الغيار
                الموثوقة، مع التزام تام برضا العميل وضمان حقوقه.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center shrink-0 font-bold">
                    01
                  </div>
                  <div>
                    <h3 className="font-extrabold text-navy-950 text-base">
                      ضمان مكتوب ومعتمد على كل إصلاح
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-600 mt-1">
                      نسلم العميل سند ضمان رسمي يحدد تفاصيل العمل. إذا تكرر نفس العطل خلال فترة الضمان نتكفل بإصلاحه مجاناً.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center shrink-0 font-bold">
                    02
                  </div>
                  <div>
                    <h3 className="font-extrabold text-navy-950 text-base">
                      تسعير شفاف ومعلن قبل بدء العمل
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-600 mt-1">
                      نقوم بالمعاينة وتحديد تكلفة الزيارة والإصلاح بوضوح تام، ولا نبدأ بأي خطوة إلا بعد موافقتك.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center shrink-0 font-bold">
                    03
                  </div>
                  <div>
                    <h3 className="font-extrabold text-navy-950 text-base">
                      فنيون محترفون وأدوات كشف حديثة
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-600 mt-1">
                      نعتمد على أجهزة كشف تسربات وأعطال متقدمة تقلل من التكسير العشوائي وتوفر تكاليف الإصلاح غير الضرورية.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center shrink-0 font-bold">
                    04
                  </div>
                  <div>
                    <h3 className="font-extrabold text-navy-950 text-base">
                      التزام بالمواعيد وسرعة استجابة
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-600 mt-1">
                      نقدر وقتك، ونحرص على الوصول في الموعد المحدد مع أولوية قصوى للحالات الطارئة طوال الـ 24 ساعة.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="relative h-64 rounded-2xl overflow-hidden shadow-lg border border-navy-100">
                    <Image
                      src="/images/work-1.jpeg"
                      alt="فني صيانة سباكة وتمديدات"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="card p-5 bg-navy-950 text-white border-navy-900">
                    <div className="text-brand-400 font-extrabold text-2xl mb-1">10+ سنوات</div>
                    <p className="text-xs text-zinc-300">
                      خبرة تراكمية في تنفيذ وصيانة مئات المشاريع السكنية والتجارية بالشرقية.
                    </p>
                  </div>
                </div>

                <div className="space-y-4 sm:pt-8">
                  <div className="card p-5 bg-brand-500 text-white shadow-lg">
                    <div className="font-extrabold text-xl mb-1">خدمة طوارئ 24/7</div>
                    <p className="text-xs text-brand-100">
                      فريق متنقل جاهز للتدخل الفوري عند انقطاع الكهرباء أو تسربات المياه الخطيرة.
                    </p>
                  </div>
                  <div className="relative h-64 rounded-2xl overflow-hidden shadow-lg border border-navy-100">
                    <Image
                      src="/images/work-2.jpeg"
                      alt="صيانة تكييف وأجهزة كهربائية"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. PROCESS: HOW IT WORKS */}
      <section className="py-20 bg-navy-950 text-white relative overflow-hidden">
        <div className="shell relative z-10">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
            <span className="eyebrow bg-navy-900 text-brand-400 border-navy-800">
              <ClockIcon className="h-4 w-4" />
              كيف نعمل؟
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white">
              خطوات سهلة لحل مشكلتك في أسرع وقت
            </h2>
            <p className="text-sm sm:text-base text-zinc-400">
              من لحظة تواصلك معنا وحتى تسليمك الضمان النهائي، نضمن لك تجربة مريحة واحترافية.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-navy-900/80 border border-navy-800 rounded-2xl p-6 text-center space-y-4 relative">
              <div className="w-12 h-12 rounded-full bg-brand-500 text-white font-black text-xl flex items-center justify-center mx-auto shadow-md">
                1
              </div>
              <h3 className="font-extrabold text-lg text-white">تواصل معنا</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                اتصل بنا هاتفياً أو عبر الواتساب لتحديد نوع العطل وموقعك بالشرقية.
              </p>
            </div>

            <div className="bg-navy-900/80 border border-navy-800 rounded-2xl p-6 text-center space-y-4 relative">
              <div className="w-12 h-12 rounded-full bg-brand-500 text-white font-black text-xl flex items-center justify-center mx-auto shadow-md">
                2
              </div>
              <h3 className="font-extrabold text-lg text-white">المعاينة والتسعير</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                يصل الفني لفحص المشكلة بالأدوات المتخصصة وشرح خطة العمل وتكلفتها قبل البدء.
              </p>
            </div>

            <div className="bg-navy-900/80 border border-navy-800 rounded-2xl p-6 text-center space-y-4 relative">
              <div className="w-12 h-12 rounded-full bg-brand-500 text-white font-black text-xl flex items-center justify-center mx-auto shadow-md">
                3
              </div>
              <h3 className="font-extrabold text-lg text-white">التنفيذ المتقن</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                إصلاح العطل بقطع غيار معتمدة ونظافة تامة للمكان بعد انتهاء الأعمال.
              </p>
            </div>

            <div className="bg-navy-900/80 border border-navy-800 rounded-2xl p-6 text-center space-y-4 relative">
              <div className="w-12 h-12 rounded-full bg-brand-500 text-white font-black text-xl flex items-center justify-center mx-auto shadow-md">
                4
              </div>
              <h3 className="font-extrabold text-lg text-white">الضمان والمتابعة</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                استلام سند الضمان المكتوب مع متابعة دورية للتأكد من رضاك الكامل.
              </p>
            </div>
          </div>

          <div className="mt-12 text-center">
            <a
              href={`tel:${site.phoneHref}`}
              className="btn btn-primary text-sm font-bold py-3 px-8"
            >
              <PhoneIcon className="h-4 w-4" />
              <span>اطلب الخدمة الآن: {displayPhone}</span>
            </a>
          </div>
        </div>
      </section>

      {/* 6. TESTIMONIALS */}
      <section className="py-20 bg-zinc-50/70">
        <div className="shell">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
            <span className="eyebrow">
              <StarFilledIcon className="h-4 w-4 text-amber-500" />
              آراء عملائنا
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-950">
              ماذا يقول عملاؤنا في محافظة الشرقية؟
            </h2>
            <p className="text-sm text-zinc-600">
              ثقة عملائنا هي رأس مالنا الحقيقي. نفخر بخدمة آلاف العائلات والشركات.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, idx) => (
              <div key={idx} className="card p-6 flex flex-col justify-between space-y-4 bg-white">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex text-amber-400 gap-1">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <StarFilledIcon key={i} className="h-4 w-4" />
                      ))}
                    </div>
                    <QuoteIcon className="h-6 w-6 text-zinc-300" />
                  </div>
                  <p className="text-sm text-zinc-600 leading-relaxed italic">
                    "{t.text}"
                  </p>
                </div>

                <div className="pt-4 border-t border-zinc-100 flex items-center justify-between text-xs">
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

      {/* 7. LATEST TIPS & BLOG */}
      <section className="py-20 bg-white">
        <div className="shell">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="space-y-2">
              <span className="eyebrow">
                <SparklesIcon className="h-4 w-4" />
                مدونة الصيانة المنزلية
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-950">
                نصائح وإرشادات للحفاظ على منزلك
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
                className="card overflow-hidden flex flex-col justify-between hover:shadow-lg transition-shadow group"
              >
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between text-xs text-zinc-500">
                    <span className="px-2.5 py-0.5 rounded-full bg-navy-50 text-navy-800 font-bold">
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

                <div className="p-6 pt-0">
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

      {/* 8. FAQ PREVIEW */}
      <section className="py-20 bg-zinc-50/70" id="faq">
        <div className="shell">
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="text-center space-y-3">
              <span className="eyebrow">
                <SparklesIcon className="h-4 w-4" />
                إجابات سريعة
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-950">
                الأسئلة الأكثر شيوعاً
              </h2>
              <p className="text-sm text-zinc-600">
                تعرف على سياسات العمل والضمان والأسعار وتغطية خدماتنا بالشرقية.
              </p>
            </div>

            <FaqAccordion faqs={homeFaqs} />

            <div className="text-center pt-4">
              <Link href="/faq" className="btn btn-outline-dark text-xs font-bold">
                <span>المزيد من الأسئلة والأجوبة التفصيلية</span>
                <ArrowLeftIcon className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 9. BOOKING & CONTACT FORM SECTION */}
      <section className="py-20 bg-white" id="book">
        <div className="shell">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-6">
              <span className="eyebrow">
                <PhoneIcon className="h-4 w-4" />
                تواصل سريع
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-navy-950 leading-tight">
                جاهزون لخدمتك في أي وقت بالزقازيق والشرقية
              </h2>
              <p className="text-sm text-zinc-600 leading-relaxed">
                سواء كان لديك عطل طارئ يحتاج تدخلاً عاجلاً، أو ترغب في حجز زيارة صيانة دورية
                لمنزلك أو شركتك، يمكنك الاتصال بنا مباشرة أو إرسال طلب عبر النموذج.
              </p>

              <div className="card p-6 bg-navy-950 text-white space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-brand-500/20 text-brand-400 flex items-center justify-center shrink-0">
                    <PhoneIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs text-zinc-400">خط الطوارئ والاستفسارات المباشر:</div>
                    <a
                      href={`tel:${site.phoneHref}`}
                      className="text-lg font-black text-white hover:text-brand-400 transition"
                      dir="ltr"
                    >
                      {displayPhone}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-2 border-t border-navy-800">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                    <WhatsAppIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs text-zinc-400">واتساب خدمة العملاء:</div>
                    <a
                      href={`https://wa.me/${site.whatsapp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base font-bold text-white hover:text-emerald-400 transition"
                      dir="ltr"
                    >
                      {displayPhone}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-navy-800 text-xs text-zinc-400">
                  <MapPinIcon className="h-4 w-4 text-brand-400 shrink-0" />
                  <span>الزقازيق – محافظة الشرقية – خدمة متنقلة لكافة المراكز</span>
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
