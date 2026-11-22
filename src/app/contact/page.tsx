import { site, displayPhone, displayPhone2 } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, webpageSchema } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import {
  PhoneIcon,
  WhatsAppIcon,
  MapPinIcon,
  ClockIcon,
  ShieldCheckIcon,
} from "@/components/icons";
import { ContactForm } from "@/components/ContactForm";

export const metadata = pageMetadata({
  title: "تواصل معنا | حجز موعد صيانة وتكييف بالزقازيق والشرقية",
  description:
    "تواصل مع شركة المتحدة للصيانة للتبريد والتكييف وصيانة الأجهزة المنزلية بالزقازيق والشرقية: احجز زيارة فني، أو اتصل مباشرة على 01037102101 تحت إدارة م. محمد علي.",
  path: "/contact",
});

export default function ContactPage() {
  const breadcrumbs = breadcrumbSchema([{ label: "تواصل معنا", href: "/contact" }]);
  const pageSchema = webpageSchema({
    title: "تواصل معنا | شركة المتحدة للصيانة",
    description: "حجز موعد صيانة وتواصل مع شركة المتحدة بالزقازيق",
    path: "/contact",
  });

  return (
    <>
      <JsonLd data={breadcrumbs} />
      <JsonLd data={pageSchema} />

      {/* Header */}
      <section className="bg-gradient-to-b from-[#102B40] to-navy-950 text-white py-16 md:py-20 text-center">
        <div className="shell max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-[#13B8B0] text-xs font-bold">
            <PhoneIcon className="h-4 w-4" />
            <span>قنوات التواصل والحجز الفوري</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white">
            تواصل معنا واحجز موعدك الآن
          </h1>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            نسعد بخدمتكم في أي وقت. يمكنك الاتصال المباشر مع مسؤول الشركة، أو إرسال تفاصيل العطل عبر النموذج لتنسيق موعد الزيارة فوراً.
          </p>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="py-20 bg-[#F3F5F4]">
        <div className="shell">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Contact Details Cards */}
            <div className="lg:col-span-5 space-y-6 text-right">
              <div className="card-corporate p-6 md:p-8 space-y-6">
                <h2 className="text-xl font-black text-[#102B40] pb-2 border-b border-zinc-100">
                  قنوات التواصل المباشرة
                </h2>

                {/* Primary Phone */}
                <a
                  href={`tel:${site.phoneHref}`}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-50 border border-zinc-200/80 hover:border-[#087F9B] transition group"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#087F9B] text-white flex items-center justify-center shrink-0 shadow-sm">
                    <PhoneIcon className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#718096]">رقم الاتصال المباشر (1)</div>
                    <div className="text-xl font-black text-[#102B40] group-hover:text-[#087F9B] transition" dir="ltr">
                      {displayPhone}
                    </div>
                  </div>
                </a>

                {/* Secondary Phone */}
                <a
                  href={`tel:${site.phone2Href}`}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-50 border border-zinc-200/80 hover:border-[#087F9B] transition group"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#102B40] text-white flex items-center justify-center shrink-0 shadow-sm">
                    <PhoneIcon className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#718096]">رقم الاتصال والمتابعة (2)</div>
                    <div className="text-xl font-black text-[#102B40] group-hover:text-[#087F9B] transition" dir="ltr">
                      {displayPhone2}
                    </div>
                  </div>
                </a>

                {/* WhatsApp */}
                <a
                  href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
                    "السلام عليكم م. محمد علي، أحتاج فحص صيانة من موقع المتحدة."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200/80 hover:bg-emerald-50 transition group"
                >
                  <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                    <WhatsAppIcon className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-emerald-800">محادثة واتساب سريعة</div>
                    <div className="text-base font-black text-emerald-950 group-hover:text-emerald-700 transition">
                      إرسال رسالة مباشرة
                    </div>
                  </div>
                </a>

                {/* Work Scope */}
                <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200/80 space-y-3 text-xs text-[#263746]">
                  <div className="flex items-start gap-2.5">
                    <MapPinIcon className="h-4 w-4 text-[#087F9B] shrink-0 mt-0.5" />
                    <span><strong>نطاق العمل:</strong> {site.address.display} وكافة المراكز المجاورة.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <ClockIcon className="h-4 w-4 text-[#087F9B] shrink-0 mt-0.5" />
                    <span><strong>أوقات التواصل:</strong> استقبال طلبات الصيانة طوال أيام الأسبوع.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <ShieldCheckIcon className="h-4 w-4 text-[#087F9B] shrink-0 mt-0.5" />
                    <span><strong>إدارة فنية:</strong> تحت إشراف {site.engineer.name}.</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7">
              <div className="card-corporate p-6 md:p-8 space-y-5">
                <div className="text-right space-y-1">
                  <h2 className="text-xl font-black text-[#102B40]">
                    سجل بيانات طلب الصيانة
                  </h2>
                  <p className="text-xs text-[#718096]">
                    يرجى تزويدنا بالبيانات وسيقوم المسؤول بالاتصال بك لتحديد موعد الكشف.
                  </p>
                </div>

                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
