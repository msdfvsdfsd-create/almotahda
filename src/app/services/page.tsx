import Link from "next/link";
import Image from "next/image";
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
  SnowflakeIcon,
} from "@/components/icons";

export const metadata = pageMetadata({
  title: "خدمات التبريد والتكييف وصيانة الأجهزة | المتحدة للصيانة",
  description:
    "استعرض خدمات التبريد والتكييف وصيانة الأجهزة المنزلية بالزقازيق والشرقية: تركيب وتأسيس التكييف، تمديدات مواسير النحاس، إصلاح التكييف، وصيانة الثلاجات والغسالات والأفران.",
  path: "/services",
});

export default function ServicesPage() {
  const breadcrumbs = breadcrumbSchema([{ label: "خدماتنا", href: "/services" }]);
  const pageSchema = webpageSchema({
    title: "خدمات التبريد والتكييف وصيانة الأجهزة | شركة المتحدة",
    description: "جميع خدمات التبريد والتكييف وصيانة الأجهزة المنزلية بالزقازيق والشرقية",
    path: "/services",
  });

  return (
    <>
      <JsonLd data={breadcrumbs} />
      <JsonLd data={pageSchema} />

      {/* Header */}
      <section className="bg-gradient-to-b from-[#102B40] to-navy-950 text-white py-16 md:py-20 text-center relative">
        <div className="shell max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-[#13B8B0] text-xs font-bold">
            <SnowflakeIcon className="h-4 w-4" />
            <span>خدمات هندسية متخصصة</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white">
            خدمات التكييف والأجهزة المنزلية بالشرقية
          </h1>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            نقدم حلولاً فنية دقيقة لتركيب وتأسيس وصيانة أجهزة التكييف، تجهيز شبكات مواسير النحاس، وصيانة الثلاجات، الغسالات الأوتوماتيك والفوق أوتوماتيك، غسالات الأطباق، المجففات، والأفران تحت إدارة م. محمد علي.
          </p>
        </div>
      </section>

      {/* Services List Grid */}
      <section className="py-20 bg-[#F3F5F4]">
        <div className="shell space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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

                  <div className="p-6 space-y-4 text-right">
                    <div>
                      <span className="text-[11px] font-extrabold text-[#087F9B] block">
                        {service.shortTitle}
                      </span>
                      <h2 className="text-xl font-black text-[#102B40] mt-1 group-hover:text-[#087F9B] transition-colors">
                        {service.title}
                      </h2>
                      <p className="text-xs text-[#087F9B] font-bold mt-1">
                        {service.tagline}
                      </p>
                    </div>

                    <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                      {service.summary}
                    </p>

                    <div className="pt-3 border-t border-zinc-100">
                      <h3 className="text-xs font-bold text-[#102B40] mb-2">أبرز ما تشمله الخدمة:</h3>
                      <ul className="space-y-1.5 text-xs text-[#263746]">
                        {service.features.slice(0, 4).map((f, i) => (
                          <li key={i} className="flex items-center gap-2">
                            <CheckIcon className="h-3.5 w-3.5 text-[#087F9B] shrink-0" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0 space-y-2.5">
                  <Link prefetch={false}
                    href={`/services/${service.slug}`}
                    className="btn btn-outline-dark w-full py-2.5 text-xs font-bold justify-between group-hover:bg-[#087F9B] group-hover:border-[#087F9B] group-hover:text-white transition-all"
                  >
                    <span>تفاصيل الخدمة وطريقة العمل</span>
                    <ArrowLeftIcon className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Consultation CTA */}
          <div className="rounded-3xl bg-[#102B40] text-white p-8 sm:p-10 text-center space-y-4 max-w-3xl mx-auto shadow-md">
            <h3 className="text-xl sm:text-2xl font-black">
              هل تحتاج استشارة فنية أو فحص لجهازك؟
            </h3>
            <p className="text-xs sm:text-sm text-zinc-300 max-w-lg mx-auto leading-relaxed">
              تواصل مباشرة مع <strong className="text-white">{site.engineer.name}</strong> للحصول على تشخيص مبدئي وتحديد موعد زيارة الفحص الفني.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <a
                href={`tel:${site.phoneHref}`}
                className="btn btn-turquoise text-xs sm:text-sm py-3 px-6 font-bold"
              >
                <PhoneIcon className="h-4 w-4" />
                <span>اتصل الآن: {displayPhone}</span>
              </a>
              <a
                href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
                  "السلام عليكم م. محمد علي، أحتاج استفسار عن خدمات التكييف والأجهزة."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm py-3 px-6 font-bold"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>محادثة واتساب مباشرة</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
