import Link from "next/link";
import { publishedAreas } from "@/content/areas";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, webpageSchema } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { CtaBand } from "@/components/CtaBand";
import { MapPinIcon, ArrowLeftIcon } from "@/components/icons";

export const metadata = pageMetadata({
  title: "مناطق الخدمة في محافظة الشرقية",
  description:
    "الزقازيق وبلبيس ومنيا القمح وأبو حماد: بنقدم تركيب وصيانة التكييف والأجهزة المنزلية في مراكز الشرقية بالتنسيق المسبق للمواعيد.",
  path: "/areas",
});

export default function AreasPage() {
  const pageSchema = webpageSchema({
    title: "مناطق الخدمة في محافظة الشرقية",
    description:
      "مناطق تغطية خدمات المتحدة للصيانة في محافظة الشرقية: الزقازيق وبلبيس ومنيا القمح وأبو حماد.",
    path: "/areas",
  });

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ label: "مناطق الخدمة", href: "/areas" }])} />
      <JsonLd data={pageSchema} />

      <PageHeader
        eyebrow="مناطق الخدمة"
        title="بنشتغل فين في محافظة الشرقية؟"
        description="مقرنا في الزقازيق، وبننسّق زيارات لباقي مراكز الشرقية. اختار منطقتك وشوف الخدمات المتاحة وخطوات حجز الزيارة."
        crumbs={[{ label: "مناطق الخدمة", href: "/areas" }]}
      />

      <section className="py-14 sm:py-20">
        <div className="shell">
          <div className="grid gap-6 md:grid-cols-2">
            {publishedAreas.map((area) => (
              <Link
                prefetch={false}
                key={area.slug}
                href={`/areas/${area.slug}`}
                className="group rounded-2xl border border-zinc-200 bg-white p-6 transition-colors hover:border-[#087F9B]"
              >
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-teal-50 text-[#087F9B]">
                    <MapPinIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 className="text-lg font-black text-[#102B40]">
                      {area.nameFull}
                    </h2>
                    <p className="text-xs text-zinc-500">
                      {area.isBase
                        ? "مقر الشركة"
                        : `حوالي ${area.distanceKm} كم من ${site.address.addressLocality}`}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-7 text-[#263746]">
                  {area.coverageNote}
                </p>

                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#087F9B]">
                  تفاصيل الخدمة في {area.name}
                  <ArrowLeftIcon className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                </span>
              </Link>
            ))}
          </div>

          <p className="mt-10 text-sm leading-7 text-zinc-600">
            منطقتك مش في القائمة؟ كلّمنا وبنقولك بصراحة إذا كنا بنغطيها أو لأ،
            بدل ما تحجز وتستنى.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
