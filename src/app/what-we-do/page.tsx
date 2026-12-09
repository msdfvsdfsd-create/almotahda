import Link from "next/link";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, webpageSchema } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { CtaBand } from "@/components/CtaBand";
import { FaqAccordion } from "@/components/FaqAccordion";
import {
  ArrowLeftIcon,
  CheckIcon,
  ServiceIcon,
  XIcon,
} from "@/components/icons";

export const metadata = pageMetadata({
  title: "اللي بنقدمه واللي مش من خدماتنا",
  description:
    "قائمة واضحة بخدمات المتحدة للصيانة: تكييف وتبريد، ثلاجات، غسالات، غسالات أطباق، وأفران. وبنقولك بصراحة إيه اللي مش بنعمله عشان ما تضيّعش وقتك.",
  path: "/what-we-do",
});

const notOffered = [
  "السباكة وأعمال الصرف الصحي للمنازل.",
  "الدهانات وأعمال التشطيبات والديكور.",
  "أعمال الكهرباء العامة والتوصيلات المنزلية.",
  "صيانة السيارات وأجهزة التكييف الخاصة بالسيارات.",
];

const faqs = [
  {
    q: "لو الخدمة اللي محتاجها مش في القائمة، أعمل إيه؟",
    a: "كلّمنا وقولنا اللي محتاجه. لو مش من شغلنا بنقولك من الأول، وبنوجّهك لنوع الفني المناسب بدل ما تحجز زيارة على الفاضي.",
  },
  {
    q: "بتعملوا صيانة أجهزة غير اللي مكتوبة؟",
    a: "القائمة اللي فوق هي نطاق شغلنا. أي جهاز خارجها بنقولك عليه بصراحة قبل الحجز.",
  },
  {
    q: "إيه الفرق بين تركيب وتأسيس التكييف؟",
    a: "التأسيس هو تمديد مواسير النحاس المدفونة والصرف قبل التشطيب، والتركيب هو تعليق الوحدة الداخلية والخارجية وتوصيلها. التأسيس بيحصل مرة واحدة، والتركيب ممكن يتكرر مع تغيير الجهاز.",
  },
];

export default function WhatWeDoPage() {
  const crumbs = [{ label: "اللي بنقدمه واللي مش بنقدمه", href: "/what-we-do" }];
  const pageSchema = webpageSchema({
    title: "اللي بنقدمه واللي مش من خدماتنا",
    description:
      "نطاق خدمات المتحدة للصيانة بالتفصيل، وما لا تشمله الخدمة.",
    path: "/what-we-do",
  });

  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <JsonLd data={pageSchema} />

      <PageHeader
        eyebrow="نطاق الخدمة"
        title="اللي بنقدمه واللي مش من خدماتنا"
        description="بنكتب ده بصراحة عشان ما تضيّعش مكالمة ولا زيارة: دي الخدمات اللي بنعملها فعلًا، ودي الحاجات اللي بتتصل عليها ومش من شغلنا."
        crumbs={crumbs}
      />

      <section className="py-12 sm:py-16">
        <div className="shell grid gap-10 lg:grid-cols-2">
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8">
            <h2 className="text-xl font-black text-[#102B40]">بنقدم إيه</h2>
            <ul className="mt-5 space-y-4">
              {services.map((service) => (
                <li key={service.slug} className="flex gap-3">
                  <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-teal-50 text-[#087F9B]">
                    <ServiceIcon name={service.icon} className="h-4 w-4" />
                  </span>
                  <div>
                    <Link
                      prefetch={false}
                      href={`/services/${service.slug}`}
                      className="text-sm font-black text-[#102B40] underline-offset-4 hover:text-[#087F9B] hover:underline"
                    >
                      {service.title}
                    </Link>
                    <p className="mt-1 text-sm leading-7 text-[#263746]">
                      {service.summary}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8">
              <h2 className="text-xl font-black text-[#102B40]">مش من خدماتنا</h2>
              <p className="mt-2 text-sm leading-7 text-zinc-600">
                الخدمات دي بنرفضها بصراحة لو اتطلبت مننا، وبنوجّه العميل لمكانها الصح:
              </p>
              <ul className="mt-4 space-y-2.5">
                {notOffered.map((item) => (
                  <li key={item} className="flex gap-2.5 text-[15px] leading-7 text-[#263746]">
                    <XIcon className="mt-1.5 h-4 w-4 shrink-0 text-rose-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-teal-100 bg-teal-50/60 p-6">
              <h2 className="text-base font-black text-[#102B40]">
                إزاي بتتعامل معانا
              </h2>
              <ul className="mt-4 space-y-2.5">
                {[
                  "بنفحص الجهاز ونحدد سبب العطل قبل أي كلام عن السعر.",
                  "بنقولك التكلفة التقديرية وقطع الغيار المطلوبة.",
                  "مفيش شغل بيبدأ قبل موافقتك.",
                  "بنختبر التشغيل قبل التسليم، وسياسة الضمان بتتوضح حسب نوع الشغل وقطعة الغيار.",
                ].map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm leading-7 text-[#263746]">
                    <CheckIcon className="mt-1.5 h-4 w-4 shrink-0 text-[#087F9B]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                prefetch={false}
                href="/contact"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#087F9B]"
              >
                احجز زيارة فنية
                <ArrowLeftIcon className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-14">
        <div className="shell max-w-3xl">
          <h2 className="text-xl font-black text-[#102B40] sm:text-2xl">
            أسئلة عن نطاق الخدمة
          </h2>
          <div className="mt-4">
            <FaqAccordion faqs={faqs} />
          </div>
          <p className="mt-6 text-sm leading-7 text-zinc-600">
            مقرنا في {site.address.display}، وبننسّق زيارات لباقي مراكز الشرقية.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
