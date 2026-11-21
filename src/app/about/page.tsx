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
} from "@/components/icons";

export const metadata = pageMetadata({
  title: "من نحن | شركة المتحدة للصيانة والخدمات الفنية بالشرقية",
  description:
    "تعرف على شركة المتحدة للصيانة والخدمات الفنية بالزقازيق – الشرقية: رؤيتنا، قيم العمل، خبرتنا لأكثر من 10 سنوات، وتغطيتنا لكافة مراكز المحافظة.",
  path: "/about",
});

export default function AboutPage() {
  const breadcrumbs = breadcrumbSchema([{ label: "من نحن", href: "/about" }]);
  const pageSchema = webpageSchema({
    title: "من نحن | شركة المتحدة للصيانة",
    description: "تعرف على شركة المتحدة للصيانة والخدمات الفنية بالزقازيق",
    path: "/about",
  });

  return (
    <>
      <JsonLd data={breadcrumbs} />
      <JsonLd data={pageSchema} />

      {/* Hero Header */}
      <section className="bg-gradient-to-b from-navy-950 to-navy-900 text-white py-16 md:py-20 relative overflow-hidden">
        <div className="shell relative z-10 text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-500/15 border border-brand-500/30 text-brand-300 text-xs font-bold">
            <AwardIcon className="h-4 w-4 text-brand-400" />
            <span>عن شركة المتحدة للصيانة</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white">
            شريكك الموثوق لجميع خدمات الصيانة بالشرقية
          </h1>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            نسعى لتقديم مفهوم متطور لخدمات الصيانة والتشطيبات المنزلية والتجارية، يجمع بين الدقة
            الفنية والالتزام بالمواعيد مع الضمان المكتوب وحماية حقوق العميل.
          </p>
        </div>
      </section>

      {/* Main Story & Values */}
      <section className="py-20 bg-white">
        <div className="shell">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="eyebrow">
                <UsersIcon className="h-4 w-4" />
                قصتنا ورؤيتنا
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-950 leading-tight">
                بدأنا لنضع حداً لمشاكل الصيانة العشوائية والتكاليف المفتوحة
              </h2>
              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                تأسست شركة المتحدة للصيانة والخدمات الفنية بالزقازيق لتكون البديل الاحترافي المنظم
                عن العمل الفردي غير المضمون. لاحظنا معاناة أصحاب المنازل والمنشآت من صعوبة إيجاد
                فنيين ملتزمين، والمفاجآت في الأسعار بعد انتهاء العمل، وغياب أي ضمان حقيقي عند تكرار
                نفس العطل.
              </p>
              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                لذلك، اعتمدنا نموذج عمل متكامل: فريق فني متعدد التخصصات (سباكة، كهرباء، تكييف،
                دهانات، وأجهزة منزلية)، تشخيص دقيق بأحدث المعدات، تسعير معلن ومكتوب قبل التنفيذ،
                وسند ضمان رسمي بعد كل زيارة.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-navy-50 border border-navy-100">
                  <div className="text-2xl font-black text-brand-600">10+ سنوات</div>
                  <div className="text-xs font-bold text-navy-900 mt-1">خبرة فنية بالسوق</div>
                </div>
                <div className="p-4 rounded-xl bg-navy-50 border border-navy-100">
                  <div className="text-2xl font-black text-brand-600">100%</div>
                  <div className="text-xs font-bold text-navy-900 mt-1">ضمان كتابي معتمد</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden shadow-xl border border-navy-100">
                <Image
                  src="/images/brand-signage.png"
                  alt="شعار وهوية شركة المتحدة للصيانة"
                  width={800}
                  height={600}
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-zinc-50">
        <div className="shell">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
            <span className="eyebrow">قيمنا الأساسية</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-950">
              المبادئ التي توجه كل خطوة في عملنا
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="card p-6 space-y-3 bg-white">
              <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center">
                <ShieldCheckIcon className="h-6 w-6" />
              </div>
              <h3 className="font-extrabold text-lg text-navy-950">الأمانة والشفافية</h3>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                لا تكاليف خفية، ولا قطع غيار مستبدلة دون داعٍ. نشرح للعميل تفاصيل المشكلة بدقة
                والخيارات المتاحة قبل بدء العمل.
              </p>
            </div>

            <div className="card p-6 space-y-3 bg-white">
              <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center">
                <AwardIcon className="h-6 w-6" />
              </div>
              <h3 className="font-extrabold text-lg text-navy-950">الجودة والمسؤولية</h3>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                نستخدم أدوات قياس واختبار حديثة وقطع غيار أصلية ومعتمدة، ونتحمل المسؤولية الكاملة
                عبر ضمان كتابي ملزم.
              </p>
            </div>

            <div className="card p-6 space-y-3 bg-white">
              <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center">
                <ClockIcon className="h-6 w-6" />
              </div>
              <h3 className="font-extrabold text-lg text-navy-950">احترام الوقت والمواعيد</h3>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                نلتزم بالمواعيد المحددة بدقة، ونوفر خدمة طوارئ مستمرة على مدار الساعة للاستجابة
                لأي عطل مفاجئ يهدد سلامة المنزل.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Coverage & Location */}
      <section className="py-20 bg-white">
        <div className="shell">
          <div className="card p-8 md:p-12 bg-navy-950 text-white">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <div className="inline-flex items-center gap-2 text-brand-400 text-xs font-bold">
                  <MapPinIcon className="h-4 w-4" />
                  <span>نطاق التغطية الجغرافية</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                  نخدم مدينة الزقازيق وجميع مراكز وقرى محافظة الشرقية
                </h2>
                <p className="text-sm text-zinc-300 leading-relaxed max-w-2xl">
                  فرقنا الفنية المتنقلة مجهزة بكافة المعدات للوصول إليك في أسرع وقت. نغطي الزقازيق،
                  القنايات، منيا القمح، بلبيس، العاشر من رمضان، ديرب نجم، أبو حماد، فاقوس، ههيا،
                  وأبو كبير، والمناطق المجاورة.
                </p>
              </div>

              <div className="lg:col-span-4 flex flex-col gap-3">
                <a
                  href={`tel:${site.phoneHref}`}
                  className="btn btn-primary text-sm font-bold py-3 text-center"
                >
                  <PhoneIcon className="h-4 w-4" />
                  <span>اتصل الآن ({displayPhone})</span>
                </a>
                <a
                  href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
                    "السلام عليكم، هل تغطون منطقتي لخدمة صيانة؟"
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold py-3 text-center inline-flex items-center justify-center gap-2"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  <span>استفسر عبر الواتساب</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
