import Link from "next/link";
import { services } from "@/content/services";
import { site, displayPhone } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, webpageSchema } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import {
  WrenchIcon,
  CheckIcon,
  ArrowLeftIcon,
  WhatsAppIcon,
  PhoneIcon,
  ServiceIcon,
  ShieldCheckIcon,
} from "@/components/icons";

export const metadata = pageMetadata({
  title: "خدمات الصيانة والتشطيبات | المتحدة للصيانة بالزقازيق",
  description:
    "استعرض خدمات الصيانة المعتمدة بالزقازيق والشرقية: أعمال السباكة، الكهرباء، التكييف، الدهانات، وصيانة الأجهزة المنزلية، والصيانة الشاملة بضمان معتمد.",
  path: "/services",
});

export default function ServicesPage() {
  const breadcrumbs = breadcrumbSchema([{ label: "الخدمات", href: "/services" }]);
  const pageSchema = webpageSchema({
    title: "خدمات الصيانة والتشطيبات | شركة المتحدة",
    description: "جميع خدمات الصيانة والتشطيبات بالزقازيق والشرقية",
    path: "/services",
  });

  return (
    <>
      <JsonLd data={breadcrumbs} />
      <JsonLd data={pageSchema} />

      {/* Header */}
      <section className="bg-gradient-to-b from-navy-950 to-navy-900 text-white py-16 md:py-20 text-center relative">
        <div className="shell max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-500/15 border border-brand-500/30 text-brand-300 text-xs font-bold">
            <WrenchIcon className="h-4 w-4 text-brand-400" />
            <span>حلول صيانة شاملة ومتخصصة</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white">
            خدمات الصيانة الفنية المعتمدة بالشرقية
          </h1>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            نقدم حلولاً هندسية وفنية دقيقة لجميع مشكلات السباكة، الكهرباء، أنظمة التكييف، الأجهزة
            المنزلية، والدهانات، مع تسعير واضح وضمان كتابي موثق.
          </p>
        </div>
      </section>

      {/* Services List Grid */}
      <section className="py-20 bg-zinc-50/70">
        <div className="shell space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div
                key={service.slug}
                className="card p-7 flex flex-col justify-between hover:shadow-xl hover:border-brand-300 transition-all duration-300 bg-white group"
              >
                <div className="space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center group-hover:bg-brand-500 group-hover:text-white transition-colors duration-300">
                    <ServiceIcon name={service.icon} className="h-8 w-8" />
                  </div>

                  <div>
                    <h2 className="text-2xl font-extrabold text-navy-950 group-hover:text-brand-600 transition-colors">
                      {service.title}
                    </h2>
                    <p className="text-xs font-bold text-brand-600 mt-1">
                      {service.tagline}
                    </p>
                  </div>

                  <p className="text-sm text-zinc-600 leading-relaxed">
                    {service.summary}
                  </p>

                  <div className="pt-3 border-t border-zinc-100">
                    <h3 className="text-xs font-bold text-navy-900 mb-2">أبرز المميزات:</h3>
                    <ul className="space-y-1.5 text-xs text-zinc-600">
                      {service.features.map((f, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <CheckIcon className="h-3.5 w-3.5 text-brand-500 shrink-0" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-zinc-100 space-y-3">
                  <Link
                    href={`/services/${service.slug}`}
                    className="btn btn-outline-dark w-full text-xs font-bold py-2.5 flex items-center justify-center gap-1.5"
                  >
                    <span>تفاصيل الخدمة وخطوات العمل</span>
                    <ArrowLeftIcon className="h-3.5 w-3.5" />
                  </Link>

                  <a
                    href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
                      `السلام عليكم، أود حجز خدمة: ${service.shortTitle}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn bg-emerald-600 hover:bg-emerald-700 text-white w-full text-xs font-bold py-2.5 flex items-center justify-center gap-2"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>طلب الخدمة عبر الواتساب</span>
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Banner */}
          <div className="card p-8 bg-navy-950 text-white text-center md:text-right flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center justify-center md:justify-start gap-2 text-brand-400 font-bold text-xs">
                <ShieldCheckIcon className="h-4 w-4" />
                <span>ضمان معتمد واستجابة 24 ساعة</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black">
                هل تحتاج إلى صيانة خاصة أو عقد سنوي لمنشأتك؟
              </h2>
              <p className="text-xs sm:text-sm text-zinc-400 max-w-xl">
                نوفر عقود صيانة دورية مخصصة للمنازل والشركات والمصانع الصغيرة بالشرقية بأسعار خاصة وزيارات دورية مجدولة.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={`tel:${site.phoneHref}`}
                className="btn btn-primary text-xs font-bold py-3 px-5"
              >
                <PhoneIcon className="h-4 w-4" />
                <span>اتصل بنا ({displayPhone})</span>
              </a>
              <Link
                href="/contact"
                className="btn btn-ghost-light text-xs font-bold py-3 px-5"
              >
                <span>احجز موعد</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
