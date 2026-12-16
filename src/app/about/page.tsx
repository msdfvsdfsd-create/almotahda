import Image from "next/image";
import Link from "next/link";
import { site, displayPhone } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, webpageSchema } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import {
  ShieldCheckIcon,
  AwardIcon,
  UsersIcon,
  ClockIcon,
  MapPinIcon,
  CheckIcon,
  PhoneIcon,
  WhatsAppIcon,
  ArrowLeftIcon,
  WrenchIcon,
  SnowflakeIcon,
} from "@/components/icons";

export const metadata = pageMetadata({
  title: "المتحدة للأجهزة الكهربائية | من نحن",
  absolute: true,
  description:
    "المتحدة للأجهزة الكهربائية (المتحدة للصيانة) في الزقازيق والشرقية: من هي الشركة، تخصصاتها في التكييف والأجهزة المنزلية، وإشراف م. محمد علي على كل عمل.",
  path: "/about",
});

export default function AboutPage() {
  const breadcrumbs = breadcrumbSchema([{ label: "من نحن", href: "/about" }]);
  const pageSchema = webpageSchema({
    title: "المتحدة للأجهزة الكهربائية | من نحن",
    description:
      "تعرف على المتحدة للأجهزة الكهربائية (المتحدة للصيانة) في الزقازيق: تخصصات الشركة في التكييف والأجهزة المنزلية وإشراف م. محمد علي.",
    path: "/about",
  });

  return (
    <>
      <JsonLd data={breadcrumbs} />
      <JsonLd data={pageSchema} />

      {/* Hero Header */}
      <section className="bg-gradient-to-b from-[#102B40] to-navy-950 text-white py-16 md:py-20 relative overflow-hidden">
        <div className="shell relative z-10 text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-[#13B8B0] text-xs font-bold">
            <AwardIcon className="h-4 w-4" />
            <span>عن شركة المتحدة للصيانة</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white">
            المتحدة للأجهزة الكهربائية
          </h1>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            المتحدة للصيانة في الزقازيق: حلول متكاملة في التبريد والتكييف وصيانة الأجهزة المنزلية، مع فريق متخصص يقدم خدمات التركيب والإصلاح والصيانة باهتمام بالجودة وراحة العميل.
          </p>
        </div>
      </section>

      {/* Main Story & Engineer Spotlight */}
      <section className="py-20 bg-white">
        <div className="shell">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Engineer Real Portrait */}
            <div className="lg:col-span-5 text-center">
              <div className="relative mx-auto max-w-sm rounded-3xl p-4 bg-[#F3F5F4] border border-zinc-200/90 shadow-lg space-y-4">
                <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-navy-950 border border-zinc-200">
                  <Image
                    src="/images/eng-mohamed-ali.png"
                    alt="م. محمد علي - صاحب ومسؤول شركة المتحدة للصيانة"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
                <div className="p-4 bg-white rounded-xl border border-zinc-200 text-center space-y-1">
                  <div className="text-lg font-black text-[#102B40]">
                    {site.engineer.name}
                  </div>
                  <div className="text-xs text-[#087F9B] font-bold">
                    صاحب ومسؤول {site.name}
                  </div>
                  <div className="text-xs text-[#475569]">
                    التبريد والتكييف وصيانة الأجهزة المنزلية
                  </div>
                </div>
              </div>
            </div>

            {/* Story & Philosophy */}
            <div className="lg:col-span-7 space-y-6 text-right">
              <span className="eyebrow">
                <UsersIcon className="h-4 w-4" />
                هوية ورؤية الشركة
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#102B40] leading-tight">
                التزام هندسي بالجودة واهتمام مباشر براحة العميل
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-[#475569] leading-relaxed">
                <p>
                  تأسست <strong className="text-[#102B40]">المتحدة للأجهزة الكهربائية</strong> (المتحدة للصيانة، Al Motahda Maintenance) في الزقازيق لتقديم خدمات صيانة متخصصة وموثوقة تعتمد على الأسس الفنية السليمة.
                </p>
                <p>
                  تحت إدارة وإشراف <strong className="text-[#102B40]">{site.engineer.name}</strong>، نركز على تنفيذ أعمال التبريد والتكييف وصيانة الأجهزة المنزلية بأسلوب دقيق يبدأ من الفحص الصحيح لتحديد سبب المشكلة الفعلي، والتنفيذ باستخدام الخامات المعتمدة وقطع الغيار المطابقة.
                </p>
                <p>
                  فلسفتنا تقوم على أن العلاقة مع العميل تبنى على الوضوح والراحة؛ فنحن نحرص على تقديم الاستشارة الفنية الصادقة وشرح حالة الجهاز قبل البدء في أي عمل، لضمان استقرار الأداء وسلامة المنشأة.
                </p>
              </div>

              {/* Core Pillars Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-[#F3F5F4] border border-zinc-200/90 text-right space-y-1">
                  <div className="text-xs font-bold text-[#087F9B] flex items-center gap-1.5">
                    <CheckIcon className="h-4 w-4 text-[#087F9B]" />
                    <span>تخصص التبريد والتكييف</span>
                  </div>
                  <p className="text-xs text-[#263746]">
                    تأسيس مسارات، كبس النيتروجين، عزل مواسير النحاس، وشحن الفريون.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#F3F5F4] border border-zinc-200/90 text-right space-y-1">
                  <div className="text-xs font-bold text-[#087F9B] flex items-center gap-1.5">
                    <CheckIcon className="h-4 w-4 text-[#087F9B]" />
                    <span>صيانة الأجهزة المنزلية</span>
                  </div>
                  <p className="text-xs text-[#263746]">
                    إصلاح الثلاجات والديب فريزر والغسالات الأوتوماتيك والأفران.
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={`tel:${site.phoneHref}`}
                  className="btn btn-primary text-sm py-3 px-6 font-bold"
                >
                  <PhoneIcon className="h-4 w-4" />
                  <span>تواصل معنا: {displayPhone}</span>
                </a>
                <Link prefetch={false}
                  href="/services"
                  className="btn btn-outline-dark text-sm py-3 px-5 font-bold"
                >
                  <span>استعراض كافة الخدمات</span>
                  <ArrowLeftIcon className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Scope of Service & Location */}
      <section className="py-16 bg-[#F3F5F4] border-t border-zinc-200">
        <div className="shell text-center max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-zinc-200 text-[#087F9B] text-xs font-bold">
            <MapPinIcon className="h-3.5 w-3.5" />
            <span>نطاق التغطية الجغرافية</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-[#102B40]">
            نخدم الزقازيق وكافة مراكز محافظة الشرقية
          </h2>
          <p className="text-sm text-[#475569] leading-relaxed">
            يتحرك فريق العمل لتنفيذ أعمال التركيبات والتجهيزات وفحص الأعطال المنزلية في الزقازيق، القنايات، بلبيس، منيا القمح، ديرب نجم، أبو حماد، وكافة القرى المجاورة.
          </p>
          <div className="pt-2 flex justify-center">
            <a
              href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
                "السلام عليكم م. محمد علي، أحتاج استفسار وحجز خدمة صيانة."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn bg-emerald-600 hover:bg-emerald-500 text-white text-sm py-3 px-6 font-bold inline-flex items-center gap-2 shadow-sm"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>محادثة واتساب مباشرة مع المسؤول</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
