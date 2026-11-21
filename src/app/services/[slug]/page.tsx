import { notFound } from "next/navigation";
import Link from "next/link";
import {
  services,
  serviceSlugs,
  getServiceBySlug,
  type Service,
} from "@/content/services";
import { serviceFaqs, generalFaqs } from "@/content/faqs";
import { getPostBySlug } from "@/content/posts";
import { site, displayPhone } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, serviceSchema } from "@/lib/schema";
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
} from "@/components/icons";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ContactForm } from "@/components/ContactForm";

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
    title: `${service.title} بالزقازيق والشرقية | ${site.shortName}`,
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
    { label: "الخدمات", href: "/services" },
    { label: service.shortTitle, href: `/services/${service.slug}` },
  ]);
  const schema = serviceSchema(service);

  const faqs = serviceFaqs[service.slug] || generalFaqs.slice(0, 3);
  const relatedPosts = service.relatedPosts
    .map((postSlug) => getPostBySlug(postSlug))
    .filter(Boolean);

  return (
    <>
      <JsonLd data={breadcrumbs} />
      <JsonLd data={schema} />

      {/* Hero */}
      <section className="bg-gradient-to-b from-navy-950 via-navy-900 to-navy-950 text-white py-16 md:py-20 relative">
        <div className="shell">
          <div className="max-w-3xl space-y-5">
            {/* Breadcrumb pills */}
            <div className="flex items-center gap-2 text-xs text-zinc-400">
              <Link href="/" className="hover:text-white transition">
                الرئيسية
              </Link>
              <span>/</span>
              <Link href="/services" className="hover:text-white transition">
                الخدمات
              </Link>
              <span>/</span>
              <span className="text-brand-400 font-bold">{service.shortTitle}</span>
            </div>

            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-brand-500/15 border border-brand-500/30 text-brand-300 text-xs font-bold">
              <ServiceIcon name={service.icon} className="h-4 w-4 text-brand-400" />
              <span>{service.tagline}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
              {service.title} بالزقازيق والشرقية
            </h1>

            <p className="text-sm sm:text-lg text-zinc-300 leading-relaxed">
              {service.summary}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={`tel:${site.phoneHref}`}
                className="btn btn-primary text-xs sm:text-sm font-bold py-3 px-6"
              >
                <PhoneIcon className="h-4 w-4" />
                <span>اتصل فوراً ({displayPhone})</span>
              </a>

              <a
                href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
                  `السلام عليكم، أود حجز فني لخدمة: ${service.title}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold py-3 px-6 inline-flex items-center gap-2"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>طلب سريع واتساب</span>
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
      <section className="py-20 bg-white">
        <div className="shell">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Content Area (Col 8) */}
            <div className="lg:col-span-8 space-y-12">
              {/* Detailed Description */}
              <div className="space-y-4">
                <span className="eyebrow">عن الخدمة</span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-950">
                  تفاصيل تنفيذ خدمة {service.shortTitle}
                </h2>
                <div className="space-y-4 text-sm sm:text-base text-zinc-600 leading-relaxed">
                  {service.description.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>

              {/* Features List */}
              <div className="card p-6 sm:p-8 bg-zinc-50 border-navy-100 space-y-4">
                <h3 className="text-lg font-extrabold text-navy-950 flex items-center gap-2">
                  <ShieldCheckIcon className="h-5 w-5 text-brand-600" />
                  <span>مميزات وضمانات الخدمة</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {service.features.map((feat, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-700">
                      <CheckIcon className="h-4 w-4 text-brand-600 shrink-0 mt-0.5" />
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
                <h3 className="text-2xl font-extrabold text-navy-950">
                  كيف ننفذ هذه الخدمة من البداية حتى التسليم؟
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.process.map((step, idx) => (
                    <div
                      key={idx}
                      className="card p-5 space-y-2 border-navy-100 hover:border-brand-300 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-8 h-8 rounded-lg bg-brand-50 text-brand-600 font-extrabold flex items-center justify-center text-sm">
                          {idx + 1}
                        </span>
                        <h4 className="font-extrabold text-base text-navy-950">
                          {step.title}
                        </h4>
                      </div>
                      <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed pr-11">
                        {step.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* FAQs for this service */}
              {faqs.length > 0 && (
                <div className="space-y-6 pt-4">
                  <span className="eyebrow">
                    <SparklesIcon className="h-4 w-4" />
                    أسئلة شائعة
                  </span>
                  <h3 className="text-2xl font-extrabold text-navy-950">
                    أسئلة متكررة حول {service.shortTitle}
                  </h3>
                  <FaqAccordion faqs={faqs} />
                </div>
              )}

              {/* Related Blog Posts */}
              {relatedPosts.length > 0 && (
                <div className="space-y-6 pt-4">
                  <h3 className="text-xl font-extrabold text-navy-950">
                    مقالات وإرشادات مفيدة ذات صلة
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {relatedPosts.map((post) => (
                      <Link
                        key={post!.slug}
                        href={`/blog/${post!.slug}`}
                        className="card p-5 hover:border-brand-400 hover:shadow-md transition-all group block"
                      >
                        <div className="text-xs font-bold text-brand-600 mb-1">
                          {post!.category} • {post!.readingMinutes} دقائق
                        </div>
                        <h4 className="font-extrabold text-navy-950 group-hover:text-brand-600 transition-colors text-sm mb-2 line-clamp-2">
                          {post!.title}
                        </h4>
                        <p className="text-xs text-zinc-500 line-clamp-2">
                          {post!.description}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Sidebar: Contact & Other Services */}
            <div className="lg:col-span-4 space-y-6" id="book">
              {/* Booking form */}
              <ContactForm defaultService={service.slug} />

              {/* Emergency Call Box */}
              <div className="card p-6 bg-navy-950 text-white space-y-3">
                <div className="text-xs font-bold text-brand-400 flex items-center gap-1.5">
                  <ClockIcon className="h-4 w-4" />
                  <span>طوارئ 24/7 في الزقازيق</span>
                </div>
                <h4 className="font-extrabold text-base">هل العطل طارئ؟</h4>
                <p className="text-xs text-zinc-300 leading-relaxed">
                  فريقنا متاح على مدار الساعة للحالات الطارئة مثل تسربات المياه وانقطاع الكهرباء
                  المفاجئ.
                </p>
                <a
                  href={`tel:${site.phoneHref}`}
                  className="btn btn-primary w-full text-xs font-bold py-2.5"
                >
                  <PhoneIcon className="h-4 w-4" />
                  <span>اتصل الآن ({displayPhone})</span>
                </a>
              </div>

              {/* Other Services Navigation */}
              <div className="card p-6 space-y-3">
                <h4 className="font-extrabold text-sm text-navy-950 pb-2 border-b border-zinc-100">
                  خدمات فنية أخرى:
                </h4>
                <ul className="space-y-2 text-xs">
                  {services
                    .filter((s) => s.slug !== service.slug)
                    .map((other) => (
                      <li key={other.slug}>
                        <Link
                          href={`/services/${other.slug}`}
                          className="flex items-center justify-between p-2 rounded-lg hover:bg-zinc-50 font-bold text-zinc-700 hover:text-brand-600 transition"
                        >
                          <span>{other.shortTitle}</span>
                          <span className="text-zinc-400">←</span>
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
