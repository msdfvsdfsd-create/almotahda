import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, webpageSchema } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import { SparklesIcon } from "@/components/icons";
import { PostListing } from "@/components/blog/PostListing";

export const metadata = pageMetadata({
  title: "مدونة نصائح الصيانة المنزلية",
  description:
    "دليل شامل ومقالات متخصصة في الصيانة المنزلية: نصائح تنظيف التكييف، إجراءات السلامة الكهربائية، كشف تسربات المياه، وصيانة الأجهزة من خبراء المتحدة.",
  path: "/blog",
});

export default function BlogIndexPage() {
  const breadcrumbs = breadcrumbSchema([{ label: "المدونة", href: "/blog" }]);
  const pageSchema = webpageSchema({
    title: "مدونة الصيانة المنزلية | شركة المتحدة",
    description: "نصائح وإرشادات صيانة المنازل والمنشآت بالشرقية",
    path: "/blog",
  });

  return (
    <>
      <JsonLd data={breadcrumbs} />
      <JsonLd data={pageSchema} />

      <section className="bg-gradient-to-b from-[#102B40] to-navy-950 text-white py-16 md:py-20 text-center">
        <div className="shell max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-[#13B8B0] text-xs font-bold">
            <SparklesIcon className="h-4 w-4" />
            <span>إرشادات ونصائح وقائية متخصصة</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white">
            مدونة الصيانة والسلامة
          </h1>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            مقالات وإرشادات لمساعدتك في الحفاظ على كفاءة أجهزة التكييف والتبريد والأجهزة المنزلية، وتجنب الأعطال المفاجئة.
          </p>
        </div>
      </section>

      <PostListing page={1} />
    </>
  );
}
