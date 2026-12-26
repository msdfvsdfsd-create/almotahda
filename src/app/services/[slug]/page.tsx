import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  services,
  serviceSlugs,
  getServiceBySlug,
  type Service,
} from "@/content/services";
import { serviceFaqs, generalFaqs } from "@/content/faqs";
import { getPostBySlug, posts } from "@/content/posts";
import { PostCard } from "@/components/PostCard";
import { site, displayPhone, whatsappLink } from "@/content/site";
import { publishedAreas } from "@/content/areas";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import {
  ServiceIcon,
  CheckIcon,
  PhoneIcon,
  WhatsAppIcon,
  ArrowLeftIcon,
  ClockIcon,
  ShieldCheckIcon,
  SparklesIcon,
  WrenchIcon,
  AwardIcon,
} from "@/components/icons";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ContactForm } from "@/components/ContactForm";
import { CtaBand } from "@/components/CtaBand";

export async function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return pageMetadata({
    title: service.seo.title,
    description: service.seo.description,
    path: `/services/${slug}`,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const breadcrumbs = breadcrumbSchema([
    { label: "خدماتنا", href: "/services" },
    { label: service.shortTitle, href: `/services/${service.slug}` },
  ]);
  const schema = serviceSchema(service);

  const policyFaq = {
    q: "التكلفة بتتحدد إمتى والفني بيوصل امتى؟",
    a: "الفني بيوصل في نفس اليوم داخل الزقازيق. والتكلفة بتتحدد وقت المعاينة وقبل بدء العمل، من غير رقم مسبق على التليفون.",
  };
  const faqs = [
    ...(serviceFaqs[service.slug] || generalFaqs.slice(0, 3)),
    policyFaq,
  ];

  // Every article written for this service is linked here, newest first, then
  // any curated extras from the service record that are not already listed.
  const servicePosts = posts
    .filter((post) => post.relatedService === service.slug)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  const curatedPosts = (service.relatedPosts ?? [])
    .map((slug) => getPostBySlug(slug))
    .filter((post): post is NonNullable<typeof post> => Boolean(post));
  // Rotate the sibling list so every service page points at a different set.
  const serviceIndex = services.findIndex((item) => item.slug === service.slug);
  const siblingServices = Array.from(
    { length: Math.min(4, services.length - 1) },
    (_, offset) => services[(serviceIndex + 1 + offset) % services.length],
  );
  const listedSlugs = new Set(servicePosts.map((post) => post.slug));
  // The Zagazig page for this service, when one exists.
  const zagazigCityPage: Record<string, { slug: string; title: string }> = {
    "washer-repair": { slug: "washer-repair-zagazig", title: "صيانة غسالات في الزقازيق" },
    "refrigerator-repair": { slug: "refrigerator-repair-zagazig", title: "صيانة ثلاجات في الزقازيق" },
    "ac-repair": { slug: "ac-repair-zagazig", title: "صيانة تكييفات في الزقازيق" },
  };
  const cityPage = zagazigCityPage[service.slug];
  const relatedPosts = [
    ...servicePosts,
    ...curatedPosts.filter((post) => !listedSlugs.has(post.slug)),
  ].slice(0, 6);

  return (
    <>
      <JsonLd data={breadcrumbs} />
      <JsonLd data={schema} />
      <JsonLd data={faqSchema(faqs)} />

      {/* Hero Header */}
      <section className="bg-gradient-to-b from-[#102B40] to-navy-950 text-white py-16 md:py-20 relative">
        <div className="shell">
          <div className="max-w-3xl space-y-5 text-right">
            {/* Breadcrumbs */}
            <div className="flex items-center gap-2 text-xs text-zinc-300">
              <Link prefetch={false} href="/" className="hover:text-white transition">
                الرئيسية
              </Link>
              <span>/</span>
              <Link prefetch={false} href="/services" className="hover:text-white transition">
                خدماتنا
              </Link>
              <span>/</span>
              <span className="text-[#13B8B0] font-bold">{service.shortTitle}</span>
            </div>

            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-[#13B8B0] text-xs font-bold">
              <ServiceIcon name={service.icon} className="h-4 w-4" />
              <span>{service.tagline}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
              {service.title} بالزقازيق والشرقية
            </h1>

            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              {service.summary}
            </p>
            <p className="text-xs sm:text-sm font-bold text-[#13B8B0]">
              الفني بيوصل في نفس اليوم داخل الزقازيق، والمعاينة والتكلفة بتتحدد قبل بدء العمل.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={`tel:${site.phoneHref}`}
                className="btn btn-turquoise text-xs sm:text-sm font-bold py-3 px-6"
              >
                <PhoneIcon className="h-4 w-4" />
                <span>اتصل فوراً ({displayPhone})</span>
              </a>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold py-3 px-6 inline-flex items-center gap-2"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>طلب عبر واتساب</span>
              </a>

              <a
                href="#book"
                className="btn btn-ghost-light text-xs sm:text-sm font-bold py-3 px-6"
              >
                <span>حجز موعد كشف</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main Details */}
      <CtaBand />

      <section className="py-20 bg-white">
        <div className="shell">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Content Area (Col 8) */}
            <div className="lg:col-span-8 space-y-12 text-right">
              {/* Service Featured Image */}
              <div className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden border border-zinc-200 bg-zinc-900 shadow-md">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              {/* Detailed Description */}
              <div className="space-y-4">
                <span className="eyebrow">عن الخدمة</span>
                <h2 className="text-2xl sm:text-3xl font-black text-[#102B40]">
                  تفاصيل تنفيذ خدمة {service.shortTitle}
                </h2>
                <div className="space-y-4 text-sm sm:text-base text-[#475569] leading-relaxed">
                  {service.description.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>

              {service.faultTable && (
                <div className="space-y-4">
                  <h3 className="text-lg sm:text-xl font-black text-[#102B40]">
                    جدول سريع: العَرَض وسببه المحتمل
                  </h3>
                  <div className="overflow-x-auto rounded-2xl border border-zinc-200">
                    <table className="w-full text-right text-xs sm:text-sm border-collapse">
                      <thead className="bg-[#F3F5F4] text-[#102B40]">
                        <tr>
                          {service.faultTable.head.map((h, i) => (
                            <th
                              key={i}
                              className="px-3 sm:px-4 py-3 font-black border-b border-zinc-200"
                            >
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {service.faultTable.rows.map((row, ri) => (
                          <tr key={ri} className="border-b border-zinc-100 last:border-0 align-top">
                            {row.map((cell, ci) => (
                              <td
                                key={ci}
                                className="px-3 sm:px-4 py-3 text-[#263746] leading-relaxed"
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Features List */}
              <div className="p-6 sm:p-8 rounded-3xl bg-[#F3F5F4] border border-zinc-200/90 space-y-4">
                <h3 className="text-lg font-black text-[#102B40] flex items-center gap-2">
                  <ShieldCheckIcon className="h-5 w-5 text-[#087F9B]" />
                  <span>أبرز مواصفات وجودة الخدمة</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {service.features.map((feat, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs sm:text-sm text-[#263746]">
                      <CheckIcon className="h-4 w-4 text-[#087F9B] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Execution Process Steps */}
              <div className="space-y-6">
                <span className="eyebrow">
                  <ClockIcon className="h-4 w-4" />
                  مراحل العمل
                </span>
                <h3 className="text-2xl font-black text-[#102B40]">
                  كيف ننفذ هذه الخدمة من المعاينة حتى التسليم؟
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.process.map((step, idx) => (
                    <div
                      key={idx}
                      className="p-5 rounded-2xl border border-zinc-200/90 bg-[#F3F5F4] space-y-2 relative"
                    >
                      <div className="flex items-center justify-between">
                        <span className="h-8 w-8 rounded-xl bg-teal-100 text-[#087F9B] font-black text-sm flex items-center justify-center">
                          0{idx + 1}
                        </span>
                        <h4 className="font-bold text-sm text-[#102B40]">{step.title}</h4>
                      </div>
                      <p className="text-xs text-[#475569] leading-relaxed">
                        {step.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* FAQs */}
              <div className="space-y-6 pt-4 border-t border-zinc-100">
                <span className="eyebrow">
                  <SparklesIcon className="h-4 w-4" />
                  أسئلة متكررة
                </span>
                <h3 className="text-2xl font-black text-[#102B40]">
                  استفسارات شائعة حول {service.shortTitle}
                </h3>
                <FaqAccordion faqs={faqs} />
              </div>
            </div>

            {/* Right Sidebar (Col 4) */}
            <div className="lg:col-span-4 space-y-6">
              {/* Engineer Contact Box */}
              <div className="p-6 rounded-3xl bg-[#102B40] text-white space-y-5 text-right shadow-md">
                <div className="flex items-center gap-3.5 border-b border-white/10 pb-4">
                  <div className="relative h-14 w-14 rounded-full overflow-hidden border-2 border-[#13B8B0] bg-navy-950 shrink-0">
                    <Image
                      src="/images/eng-mohamed-ali-circle.png"
                      alt={site.engineer.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-black text-base text-white">{site.engineer.name}</h4>
                    <p className="text-xs text-[#13B8B0] font-bold">{site.engineer.title}</p>
                  </div>
                </div>

                <p className="text-xs text-zinc-300 leading-relaxed">
                  تواصل مباشر مع المسؤول لحجز موعد الكشف والاستفسار الفني عن أعمال {service.shortTitle}.
                </p>

                <div className="space-y-2.5">
                  <a
                    href={`tel:${site.phoneHref}`}
                    className="btn btn-turquoise w-full text-xs font-bold py-2.5 justify-center gap-2"
                    dir="ltr"
                  >
                    <PhoneIcon className="h-4 w-4" />
                    <span>{displayPhone}</span>
                  </a>

                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn bg-emerald-600 hover:bg-emerald-500 text-white w-full text-xs font-bold py-2.5 justify-center gap-2"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>واتساب سريع</span>
                  </a>
                </div>
              </div>

              {/* Service Booking Card */}
              <div id="book" className="p-6 rounded-3xl bg-[#F3F5F4] border border-zinc-200 text-right space-y-4">
                <h3 className="font-black text-base text-[#102B40]">
                  حجز فحص {service.shortTitle}
                </h3>
                <p className="text-xs text-[#475569]">
                  املأ النموذج وسنتواصل معك فوراً لتأكيد الزيارة الفنية.
                </p>
                <ContactForm defaultService={service.slug} />
              </div>

              {/* All Services List */}
              <div className="p-6 rounded-3xl bg-white border border-zinc-200 text-right space-y-3">
                <h4 className="font-black text-sm text-[#102B40]">
                  خدمات وتخصصات أخرى
                </h4>
                <ul className="space-y-2 text-xs">
                  {services
                    .filter((s) => s.slug !== service.slug)
                    .map((s) => (
                      <li key={s.slug}>
                        <Link prefetch={false}
                          href={`/services/${s.slug}`}
                          className="flex items-center justify-between p-2 rounded-xl text-[#263746] hover:bg-[#F3F5F4] hover:text-[#087F9B] transition-colors"
                        >
                          <span className="font-bold">{s.title}</span>
                          <span className="text-[#087F9B]">←</span>
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-4 sm:pb-6">
        <div className="shell">
          <h2 className="text-xl font-black text-[#102B40] sm:text-2xl">
            {service.shortTitle} في مناطق الخدمة
          </h2>
          <p className="mt-3 text-sm leading-7 text-[#475569]">
            بنشتغل من الزقازيق وبنغطي مراكز الشرقية بالتنسيق المسبق للمواعيد.
            اختار منطقتك تشوف الخدمات المتاحة فيها وخطوات الزيارة:
          </p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {publishedAreas.map((area) => (
              <li key={area.slug}>
                <Link
                  prefetch={false}
                  href={`/areas/${area.slug}`}
                  className="flex items-center justify-between gap-2 rounded-xl border border-zinc-200 bg-white p-3 text-xs font-bold text-[#263746] transition-colors hover:border-[#087F9B] hover:text-[#087F9B]"
                >
                  <span>
                    {service.shortTitle} في {area.name}
                  </span>
                  <span aria-hidden="true">←</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pb-4 sm:pb-6">
        <div className="shell">
          <h2 className="text-xl font-black text-[#102B40] sm:text-2xl">
            خدمات تانية بنقدمها
          </h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {siblingServices.map((sibling) => (
              <li key={sibling.slug}>
                <Link
                  prefetch={false}
                  href={`/services/${sibling.slug}`}
                  className="flex h-full items-center justify-between gap-2 rounded-xl border border-zinc-200 bg-white p-3 text-xs font-bold text-[#263746] transition-colors hover:border-[#087F9B] hover:text-[#087F9B]"
                >
                  <span>{sibling.title}</span>
                  <span aria-hidden="true">←</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {cityPage && (
        <section className="pb-4 sm:pb-6">
          <div className="shell">
            <div className="rounded-2xl border border-[#087F9B]/25 bg-[#087F9B]/5 p-5">
              <h2 className="text-lg font-black text-[#102B40]">
                {cityPage.title}
              </h2>
              <p className="mt-2 text-sm leading-7 text-[#475569]">
                صفحة مخصصة للخدمة دي في مدينة الزقازيق: الأعطال الشائعة، وجدول
                العَرَض والسبب، وإيه اللي يتفحص قبل الزيارة.
              </p>
              <Link
                prefetch={false}
                href={`/services/${cityPage.slug}`}
                className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#087F9B] px-4 py-2 text-sm font-bold text-white"
              >
                افتح صفحة الزقازيق
                <span aria-hidden="true">←</span>
              </Link>
            </div>
          </div>
        </section>
      )}

      {[
        "washer-repair",
        "refrigerator-repair",
        "dishwasher-repair",
        "oven-repair",
        "dryer-repair",
      ].includes(service.slug) && (
        <section className="pb-4 sm:pb-6">
          <div className="shell">
            <div className="rounded-2xl border border-zinc-200 bg-white p-5">
              <h2 className="text-lg font-black text-[#102B40]">
                قطع غيار الأجهزة المنزلية
              </h2>
              <p className="mt-2 text-sm leading-7 text-[#475569]">
                القطعة بتتحدد بالماركة والموديل قبل الزيارة، وبنوفر قطع
                غيار متوافقة للأجهزة المنزلية في الزقازيق والشرقية.
              </p>
              <Link
                prefetch={false}
                href="/spare-parts"
                className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#087F9B] px-4 py-2 text-sm font-bold text-white"
              >
                قطع الغيار المتاحة
                <span aria-hidden="true">←</span>
              </Link>
            </div>
          </div>
        </section>
      )}

      {relatedPosts.length > 0 && (
        <section className="pb-16 sm:pb-20">
          <div className="shell">
            <h2 className="text-xl font-black text-[#102B40] sm:text-2xl">
              مقالات عن الخدمة دي
            </h2>
            <p className="mt-2 text-sm leading-7 text-[#475569]">
              كل مقال هنا بيتكلم عن {service.shortTitle} بالتفصيل، وبيوصل لنفس الخدمة
              وإزاي بتتنفذ في الزقازيق.
            </p>
            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedPosts.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
