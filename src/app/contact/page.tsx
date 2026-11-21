import { site, displayPhone, displayPhone2 } from "@/content/site";
import { services } from "@/content/services";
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
  title: "اتصل بنا | حجز موعد صيانة بالزقازيق والشرقية",
  description:
    "تواصل مع شركة المتحدة للصيانة والخدمات الفنية بالزقازيق والشرقية: احجز زيارة فني، أو اتصل بخط الطوارئ 01037102101 على مدار 24 ساعة.",
  path: "/contact",
});

export default function ContactPage() {
  const breadcrumbs = breadcrumbSchema([{ label: "اتصل بنا", href: "/contact" }]);
  const pageSchema = webpageSchema({
    title: "اتصل بنا | شركة المتحدة للصيانة",
    description: "حجز موعد صيانة وتواصل مع شركة المتحدة بالزقازيق",
    path: "/contact",
  });

  return (
    <>
      <JsonLd data={breadcrumbs} />
      <JsonLd data={pageSchema} />

      {/* Header */}
      <section className="bg-gradient-to-b from-navy-950 to-navy-900 text-white py-16 md:py-20 text-center">
        <div className="shell max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-500/15 border border-brand-500/30 text-brand-300 text-xs font-bold">
            <PhoneIcon className="h-4 w-4 text-brand-400" />
            <span>خدمة العملاء على مدار 24 ساعة</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white">
            تواصل معنا واحجز موعدك الآن
          </h1>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            نسعد بخدمتكم في أي وقت. يمكنك الاتصال المباشر على رقم الطوارئ، أو إرسال تفاصيل
            العطل عبر النموذج ليتم التواصل معك فوراً.
          </p>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="py-20 bg-zinc-50/70">
        <div className="shell">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Contact Details Cards */}
            <div className="lg:col-span-5 space-y-6">
              <div className="card p-6 md:p-8 bg-white space-y-6 border-navy-100">
                <h2 className="text-xl font-extrabold text-navy-950 pb-2 border-b border-zinc-100">
                  قنوات التواصل المباشرة
                </h2>

                {/* Phone 1 */}
                <a
                  href={`tel:${site.phoneHref}`}
                  className="flex items-start gap-4 p-4 rounded-xl bg-navy-50 hover:bg-navy-100/70 transition group"
                  dir="ltr"
                >
                  <div className="w-12 h-12 rounded-xl bg-brand-500 text-white flex items-center justify-center shrink-0 shadow-md">
                    <PhoneIcon className="h-6 w-6" />
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-bold text-navy-600">الخط الأساسي والواتساب (طوارئ 24/7)</div>
                    <div className="text-xl font-black text-navy-950 group-hover:text-brand-600 transition">
                      {displayPhone}
                    </div>
                  </div>
                </a>

                {/* Phone 2 */}
                <a
                  href={`tel:${site.phone2Href}`}
                  className="flex items-start gap-4 p-4 rounded-xl bg-navy-50 hover:bg-navy-100/70 transition group"
                  dir="ltr"
                >
                  <div className="w-12 h-12 rounded-xl bg-navy-800 text-white flex items-center justify-center shrink-0 shadow-md">
                    <PhoneIcon className="h-6 w-6 text-brand-400" />
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-bold text-navy-600">الخط البديل للحجز والاستفسار</div>
                    <div className="text-xl font-black text-navy-950 group-hover:text-brand-600 transition">
                      {displayPhone2}
                    </div>
                  </div>
                </a>

                {/* WhatsApp */}
                <a
                  href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
                    "السلام عليكم، أحتاج فني صيانة بالشرقية."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 p-4 rounded-xl bg-emerald-50 hover:bg-emerald-100/70 transition group"
                >
                  <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-md">
                    <WhatsAppIcon className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-emerald-800">محادثة واتساب سريعة</div>
                    <div className="text-base font-black text-navy-950 group-hover:text-emerald-700 transition" dir="ltr">
                      {displayPhone}
                    </div>
                    <p className="text-xs text-emerald-700 mt-0.5">
                      أرسل وصف العطل أو صورة لتحديد التكلفة
                    </p>
                  </div>
                </a>

                {/* Address */}
                <div className="flex items-start gap-4 p-4 rounded-xl bg-zinc-50 border border-zinc-100">
                  <div className="w-12 h-12 rounded-xl bg-navy-800 text-white flex items-center justify-center shrink-0">
                    <MapPinIcon className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-navy-600">المقر ونطاق العمل</div>
                    <div className="text-sm font-extrabold text-navy-950 mt-0.5">
                      الزقازيق – محافظة الشرقية – مصر
                    </div>
                    <p className="text-xs text-zinc-500 mt-0.5 leading-relaxed">
                      خدمة متنقلة تصلك أينما كنت في الزقازيق، العاشر من رمضان، بلبيس، فاقوس، وكافة المراكز.
                    </p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-4 p-4 rounded-xl bg-zinc-50 border border-zinc-100">
                  <div className="w-12 h-12 rounded-xl bg-navy-800 text-white flex items-center justify-center shrink-0">
                    <ClockIcon className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-navy-600">أوقات العمل والاستجابة</div>
                    <div className="text-sm font-extrabold text-navy-950 mt-0.5">
                      24 ساعة / 7 أيام في الأسبوع
                    </div>
                    <p className="text-xs text-zinc-500 mt-0.5">
                      استجابة فورية للأعطال الطارئة في نفس اليوم
                    </p>
                  </div>
                </div>
              </div>

              {/* Trust Box */}
              <div className="card p-6 bg-navy-950 text-white space-y-3">
                <div className="flex items-center gap-2 text-brand-400 font-bold text-xs">
                  <ShieldCheckIcon className="h-4 w-4" />
                  <span>تأكيد وضمان الجودة</span>
                </div>
                <h3 className="font-extrabold text-base">ضمان كتابي رسمي</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  يحصل كل عميل بعد انتهاء أعمال الصيانة على إيصال وضمان كتابي يحدد فترة الضمان
                  والأعمال المنفذة لحفظ كامل حقوقك.
                </p>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
