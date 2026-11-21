import Link from "next/link";
import { sortedPosts } from "@/content/posts";
import { site, displayPhone } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, webpageSchema } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import {
  SparklesIcon,
  ArrowLeftIcon,
  ClockIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "@/components/icons";

export const metadata = pageMetadata({
  title: "مدونة نصائح الصيانة المنزلية | شركة المتحدة بالزقازيق",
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

      {/* Header */}
      <section className="bg-gradient-to-b from-navy-950 to-navy-900 text-white py-16 md:py-20 text-center">
        <div className="shell max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-500/15 border border-brand-500/30 text-brand-300 text-xs font-bold">
            <SparklesIcon className="h-4 w-4 text-brand-400" />
            <span>إرشادات ونصائح وقائية مجانية</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white">
            مدونة الصيانة والسلامة المنزلية
          </h1>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            مقالات عملية يكتبها فنيونا لمساعدتك في حماية منزلك وتجنب الأعطال المكلفة، مع شرح
            العلامات التي تتطلب تدخلاً فورياً من المتخصصين.
          </p>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-20 bg-zinc-50/70">
        <div className="shell">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sortedPosts.map((post) => (
              <article
                key={post.slug}
                className="card overflow-hidden flex flex-col justify-between hover:shadow-xl hover:border-brand-300 transition-all duration-300 bg-white group"
              >
                <div className="p-7 space-y-4">
                  <div className="flex items-center justify-between text-xs text-zinc-500">
                    <span className="px-3 py-1 rounded-full bg-brand-50 text-brand-700 font-bold">
                      {post.category}
                    </span>
                    <span className="flex items-center gap-1">
                      <ClockIcon className="h-3.5 w-3.5 text-zinc-400" />
                      {post.readingMinutes} دقائق قراءة
                    </span>
                  </div>

                  <h2 className="text-xl font-extrabold text-navy-950 group-hover:text-brand-600 transition-colors leading-snug">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>

                  <p className="text-sm text-zinc-600 leading-relaxed line-clamp-3">
                    {post.description}
                  </p>
                </div>

                <div className="p-7 pt-0 border-t border-zinc-100 flex items-center justify-between">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-600 group-hover:underline"
                  >
                    <span>قراءة المقال كاملاً</span>
                    <ArrowLeftIcon className="h-3.5 w-3.5" />
                  </Link>

                  <span className="text-[11px] text-zinc-400">
                    {new Date(post.date).toLocaleDateString("ar-EG", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </span>
                </div>
              </article>
            ))}
          </div>

          {/* Quick Consultation CTA */}
          <div className="mt-16 card p-8 bg-navy-950 text-white flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-right">
              <h3 className="text-xl font-extrabold text-white">
                هل تواجه مشكلة فنية في منزلك ولم تجد حلاً لها؟
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400">
                استشر فنيينا مباشرة بالهاتف أو الواتساب واحصل على تقييم فوري للعطل.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={`tel:${site.phoneHref}`}
                className="btn btn-primary text-xs font-bold py-3 px-5"
              >
                <PhoneIcon className="h-4 w-4" />
                <span>{displayPhone}</span>
              </a>
              <a
                href={`https://wa.me/${site.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-3 px-5 inline-flex items-center gap-2"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>محادثة واتساب</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
