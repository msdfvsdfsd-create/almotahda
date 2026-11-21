import Link from "next/link";
import { generalFaqs, serviceFaqs, type Faq } from "@/content/faqs";
import { services } from "@/content/services";
import { site, displayPhone } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, webpageSchema } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import {
  SparklesIcon,
  PhoneIcon,
  WhatsAppIcon,
  ArrowLeftIcon,
} from "@/components/icons";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata = pageMetadata({
  title: "الأسئلة الشائعة حول خدمات الصيانة والضمان | المتحدة",
  description:
    "إجابات على كافة الأسئلة الشائعة حول خدمات الصيانة بالزقازيق والشرقية: مناطق التغطية، الأسعار، الضمان المكتوب، وسرعة الاستجابة للأعطال الطارئة.",
  path: "/faq",
});

export default function FaqPage() {
  const allFaqs: Faq[] = [
    ...generalFaqs,
    ...(serviceFaqs.plumbing || []),
    ...(serviceFaqs.electrical || []),
    ...(serviceFaqs["ac-maintenance"] || []),
    ...(serviceFaqs["appliance-repair"] || []),
  ];

  const breadcrumbs = breadcrumbSchema([{ label: "الأسئلة الشائعة", href: "/faq" }]);
  const faqStructuredData = faqSchema(allFaqs);
  const pageSchema = webpageSchema({
    title: "الأسئلة الشائعة | شركة المتحدة",
    description: "أسئلة وأجوبة شائعة حول خدمات الصيانة",
    path: "/faq",
  });

  return (
    <>
      <JsonLd data={breadcrumbs} />
      <JsonLd data={faqStructuredData} />
      <JsonLd data={pageSchema} />

      {/* Header */}
      <section className="bg-gradient-to-b from-navy-950 to-navy-900 text-white py-16 md:py-20 text-center">
        <div className="shell max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-500/15 border border-brand-500/30 text-brand-300 text-xs font-bold">
            <SparklesIcon className="h-4 w-4 text-brand-400" />
            <span>كل ما تحتاج معرفته</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white">
            الأسئلة الشائعة والأجوبة
          </h1>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            جمعنا لك إجابات وافية عن أكثر التساؤلات شيوعاً حول خدماتنا، سياسة الضمان،
            طريقة التسعير، ومناطق التغطية بالشرقية.
          </p>
        </div>
      </section>

      {/* Main FAQ Sections */}
      <section className="py-20 bg-zinc-50/70">
        <div className="shell max-w-4xl space-y-14">
          {/* General Questions */}
          <div className="space-y-6">
            <div className="space-y-1">
              <span className="eyebrow">عام</span>
              <h2 className="text-2xl font-extrabold text-navy-950">
                أسئلة عامة عن خدماتنا وسياسات العمل
              </h2>
            </div>
            <FaqAccordion faqs={generalFaqs} defaultOpenIndex={0} />
          </div>

          {/* Service-Specific FAQs */}
          {Object.entries(serviceFaqs).map(([slug, faqs]) => {
            const service = services.find((s) => s.slug === slug);
            const title = service ? service.shortTitle : slug;

            return (
              <div key={slug} className="space-y-6">
                <div className="space-y-1">
                  <span className="eyebrow">{title}</span>
                  <h2 className="text-2xl font-extrabold text-navy-950">
                    أسئلة شائعة حول {service?.title || title}
                  </h2>
                </div>
                <FaqAccordion faqs={faqs} defaultOpenIndex={null} />
              </div>
            );
          })}

          {/* Bottom Help Box */}
          <div className="card p-8 bg-navy-950 text-white text-center space-y-4">
            <h3 className="text-2xl font-black text-white">
              لم تجد إجابة لسؤالك؟
            </h3>
            <p className="text-sm text-zinc-300 max-w-md mx-auto">
              فريق الدعم الفني وخدمة العملاء جاهز للإجابة على جميع استفساراتك هاتفياً أو عبر الواتساب على مدار الساعة.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <a
                href={`tel:${site.phoneHref}`}
                className="btn btn-primary text-xs font-bold py-3 px-6"
              >
                <PhoneIcon className="h-4 w-4" />
                <span>اتصل بنا ({displayPhone})</span>
              </a>
              <a
                href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
                  "السلام عليكم، لدي استفسار بخصوص خدمات الصيانة."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-3 px-6 inline-flex items-center gap-2"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>اسألنا على الواتساب</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
