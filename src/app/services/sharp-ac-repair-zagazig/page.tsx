import type { Metadata } from "next";
import Link from "next/link";
import { extraServices } from "@/content/services-extra";
import { site, displayPhone, whatsappLink } from "@/content/site";

const service = extraServices.find((s) => s.slug === "sharp-ac-repair-zagazig")!;

export const metadata: Metadata = {
  title: service.seo.title,
  description: service.seo.description,
  alternates: { canonical: "/services/sharp-ac-repair-zagazig" },
  openGraph: {
    title: service.seo.title,
    description: service.seo.description,
    url: "/services/sharp-ac-repair-zagazig",
    type: "article",
  },
};

const faqs = [
  {
    q: "صيانة تكييف شارب في الزقازيق بتتكلف كام؟",
    a: "التكلفة بتتحدد بعد الفحص، لأن العَرَض الواحد ممكن يكون سببه حاجة بسيطة زي فلتر مسدود أو حاجة أكبر زي تسريب شحنة. بنقيس في البيت، وبعدها بنقولك المطلوب والتكلفة قبل بدء أي شغل.",
  },
  {
    q: "الزيارة بتغطي الشرقية كلها؟",
    a: "مقرنا في الزقازيق والزيارة بتتنسّق في المدينة على مدار الأسبوع من 8 الصبح لـ10 بالليل. الخروج لأي مركز تاني في الشرقية بيتفق عليه مسبقًا حسب المواعيد.",
  },
  {
    q: "هل بشحن الفريون على طول لو التبريد ضعيف؟",
    a: "لأ. الشحن آخر احتمال مش أوله. بنبدأ بتنضيف الفلتر والكويل وفحص تهوية الوحدة الخارجية وقياس الضغط والأمبير، ولو الأرقام قالت إن فيه نقص شحنة بسبب تسريب بنعالجه الأول.",
  },
  {
    q: "بتفكوا الجهاز من مكانه؟",
    a: "الفك بيبقى لآخر خطوة ولو الحالة محتاجاه. أغلب أعطال ضعف التبريد وتنقيط المياه بتتحل من غير فك الوحدة.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "صيانة تكييف شارب في الزقازيق",
      serviceType: "صيانة تكييف شارب",
      areaServed: { "@type": "City", name: "الزقازيق" },
      provider: {
        "@type": "LocalBusiness",
        name: site.name,
        telephone: displayPhone,
        url: site.url,
      },
      description: service.seo.description,
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function SharpAcZagazigPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="shell py-10 md:py-14">
        <nav className="mb-4 text-xs font-semibold text-navy-500" aria-label="مسار التنقل">
          <Link href="/services" className="hover:text-brand-600">
            خدماتنا
          </Link>
          <span className="mx-2">/</span>
          <span className="text-navy-800">صيانة تكييف شارب</span>
        </nav>

        <h1 className="text-3xl font-extrabold leading-snug text-navy-800 md:text-4xl">
          {service.title}
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-8 text-navy-600">{service.summary}</p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={whatsappLink}
            className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-brand-700"
          >
            احجز زيارة على واتساب
          </a>
          <a
            href={`tel:${displayPhone}`}
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 px-5 py-3 text-sm font-bold text-navy-800 transition-colors hover:border-brand-300 hover:text-brand-600"
          >
            اتصل: {displayPhone}
          </a>
        </div>
      </section>

      <section className="shell pb-10">
        <div className="max-w-3xl space-y-5">
          {service.description.map((paragraph, i) => (
            <p key={i} className="text-[15px] leading-8 text-[#263746]">
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      <section className="shell pb-10">
        <h2 className="text-2xl font-extrabold text-navy-800">اللي بنعمله في الزيارة</h2>
        <ul className="mt-4 grid max-w-3xl gap-3">
          {service.features.map((f) => (
            <li key={f} className="flex items-start gap-2 text-sm leading-7 text-[#263746]">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600" />
              {f}
            </li>
          ))}
        </ul>
      </section>

      {service.faultTable ? (
        <section className="shell pb-10">
          <h2 className="text-2xl font-extrabold text-navy-800">جدول الأعطال وطريقة تحديد السبب</h2>
          <div className="mt-4 overflow-x-auto rounded-2xl border border-zinc-200">
            <table className="w-full border-collapse text-right text-sm">
              <thead>
                <tr className="bg-navy-50">
                  {service.faultTable.head.map((h) => (
                    <th key={h} className="border-b border-zinc-200 px-4 py-3 font-bold text-navy-800">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {service.faultTable.rows.map((row, i) => (
                  <tr key={i} className="align-top">
                    {row.map((cell, j) => (
                      <td key={j} className="border-b border-zinc-100 px-4 py-3 leading-7 text-[#263746]">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}

      <section className="shell pb-10">
        <h2 className="text-2xl font-extrabold text-navy-800">خطوات الزيارة</h2>
        <ol className="mt-4 grid max-w-3xl gap-4">
          {service.process.map((step, i) => (
            <li key={step.title} className="card p-5">
              <div className="flex items-center gap-2 text-sm font-bold text-brand-600">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-50 text-xs font-extrabold">
                  {i + 1}
                </span>
                {step.title}
              </div>
              <p className="mt-2 text-sm leading-7 text-[#263746]">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="shell pb-12">
        <h2 className="text-2xl font-extrabold text-navy-800">أسئلة بتتكرر عن صيانة تكييف شارب</h2>
        <div className="mt-4 max-w-3xl divide-y divide-zinc-100 rounded-2xl border border-zinc-200 bg-white">
          {faqs.map((f) => (
            <details key={f.q} className="group px-5 py-4">
              <summary className="cursor-pointer select-none text-sm font-bold text-[#102B40]">
                {f.q}
              </summary>
              <p className="mt-2 text-sm leading-7 text-[#263746]">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="shell pb-14">
        <div className="rounded-2xl bg-navy-50 p-6">
          <h2 className="text-lg font-extrabold text-navy-800">
            شارب عندك في الزقازيق ومحتاج فحص؟
          </h2>
          <p className="mt-2 text-sm leading-7 text-navy-600">
            ابعت نوع الجهاز والعَرَض على واتساب، وهنحدد ميعاد الزيارة والتكلفة بتتحدد بعد الفحص.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={whatsappLink}
              className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-brand-700"
            >
              واتساب
            </a>
            <a
              href={`tel:${displayPhone}`}
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-5 py-3 text-sm font-bold text-navy-800"
            >
              {displayPhone}
            </a>
            <Link
              href="/services/ac-repair"
              className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-brand-600"
            >
              صيانة التكييف عموماً
            </Link>
            <Link
              href="/areas/zagazig"
              className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-brand-600"
            >
              كل الخدمات في الزقازيق
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
